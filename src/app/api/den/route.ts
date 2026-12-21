import type { NextRequest } from "next/server";
import { isSameOrigin } from "@/lib/rate-limit";
import { guiEmailDuyet } from "@/lib/den-chung-email";
import {
  DEN_HET_HAN_GIAY,
  DEN_SO_LOAI,
  KHOA_BAY,
  KHOA_DEN,
  KHOA_DEN_BAO,
  KHOA_DEN_SO,
  bam,
  bamIp,
  cauHinh,
  dauCongKhai,
  duocVao,
  docDen,
  dungKhoa,
  idHopLe,
  ipCua,
  khoaHopLe,
  kiemNoiDung,
  kyDuyet,
  layDen,
  loaiHopLe,
  redis,
  taoId,
  taoKhoa,
  vuotGioiHan,
  type DenLuu,
} from "@/lib/den-chung";

export const dynamic = "force-dynamic";

const json = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { "cache-control": "no-store" } });
/** GET công khai: cho CDN giữ vài giây (xem dauCongKhai). */
const jsonCongKhai = (data: unknown, cfg: ReturnType<typeof cauHinh>) => Response.json(data, { headers: dauCongKhai(cfg) });

/** Danh sách đèn đang bay (đã duyệt). Trả bat:false khi bầu trời chung đang tắt. */
export async function GET(request: NextRequest) {
  const cfg = cauHinh();
  if (!cfg || !duocVao(cfg, request.headers)) return jsonCongKhai({ bat: false, den: [] }, cfg);
  const cheDo = { bat: true, tuDo: cfg.tuDo };
  try {
    const [ids] = await redis(cfg, [["ZREVRANGE", KHOA_BAY, 0, 59]]);
    const ds = Array.isArray(ids) ? (ids as string[]) : [];
    if (!ds.length) return jsonCongKhai({ ...cheDo, den: [] }, cfg);
    const [raws] = await redis(cfg, [["MGET", ...ds.map(KHOA_DEN)]]);
    const out: { id: string; type: number; text: string; t: number }[] = [];
    const het: string[] = [];
    (raws as unknown[]).forEach((raw, i) => {
      const d = docDen(raw);
      if (d && d.st === "bay") out.push({ id: d.id, type: d.type, text: d.text, t: d.t });
      else het.push(ds[i]);
    });
    if (het.length) await redis(cfg, [["ZREM", KHOA_BAY, ...het]]).catch(() => {});
    return jsonCongKhai({ ...cheDo, den: out }, cfg);
  } catch {
    return jsonCongKhai({ bat: false, den: [] }, cfg);
  }
}

/** Thả một chiếc đèn lên bầu trời chung. Đèn chờ duyệt, chưa ai thấy. */
export async function POST(request: NextRequest) {
  // Chỉ nhận yêu cầu gửi từ chính trang web (trình duyệt luôn gửi Origin với fetch POST/DELETE).
  if (!isSameOrigin(request.headers, request.nextUrl.host)) return Response.json({ loi: "nguon" }, { status: 403, headers: { "cache-control": "no-store" } });
  const cfg = cauHinh();
  if (!cfg || !duocVao(cfg, request.headers)) return json({ loi: "tat" }, 503);
  const body = (await request.json().catch(() => null)) as { type?: unknown; text?: unknown; dongY?: unknown } | null;
  if (!body || body.dongY !== true || !loaiHopLe(body.type, DEN_SO_LOAI)) return json({ loi: "sai" }, 400);
  const kiem = kiemNoiDung(body.text, { tuDo: cfg.tuDo });
  // Đèn có tín hiệu khủng hoảng: không lưu, không gửi ai, trình duyệt hiện lời chăm sóc.
  if (!kiem.ok) return json({ loi: kiem.loi }, 422);

  try {
    const ip = bamIp(ipCua(request.headers), cfg.secret);
    if (await vuotGioiHan(cfg, `tha:${ip}`, cfg.tuDo ? 20 : 3, 24 * 60 * 60)) return json({ loi: "nhieu" }, 429);

    const id = taoId();
    const khoa = taoKhoa();
    // Chế độ tự do (thử nghiệm): đèn bay ngay, không chờ duyệt.
    const den: DenLuu = { id, type: body.type, text: kiem.text, t: Date.now(), st: cfg.tuDo ? "bay" : "cho", kh: bam(khoa), sig: [] };
    await redis(cfg, [["SET", KHOA_DEN(id), JSON.stringify(den), "EX", DEN_HET_HAN_GIAY]]);
    if (cfg.tuDo) await redis(cfg, [["ZADD", KHOA_BAY, den.t, id]]);
    else await guiEmailDuyet(cfg.nguoiDuyet, den, kyDuyet(id, cfg.secret), null).catch(() => {});
    return json({ id, khoa, st: den.st });
  } catch {
    return json({ loi: "loi" }, 502);
  }
}

/** Người thả tự xóa đèn của mình (bằng khóa chỉ máy họ giữ). */
export async function DELETE(request: NextRequest) {
  // Chỉ nhận yêu cầu gửi từ chính trang web (trình duyệt luôn gửi Origin với fetch POST/DELETE).
  if (!isSameOrigin(request.headers, request.nextUrl.host)) return Response.json({ loi: "nguon" }, { status: 403, headers: { "cache-control": "no-store" } });
  const cfg = cauHinh();
  if (!cfg || !duocVao(cfg, request.headers)) return json({ loi: "tat" }, 503);
  const body = (await request.json().catch(() => null)) as { id?: unknown; khoa?: unknown } | null;
  if (!body || !idHopLe(body.id) || !khoaHopLe(body.khoa)) return json({ loi: "sai" }, 400);
  try {
    const { den } = await layDen(cfg, body.id);
    if (!den) return json({ ok: true });
    if (!dungKhoa(den, body.khoa)) return json({ loi: "sai" }, 403);
    await redis(cfg, [["DEL", KHOA_DEN(den.id), KHOA_DEN_SO(den.id), KHOA_DEN_BAO(den.id)], ["ZREM", KHOA_BAY, den.id]]);
    return json({ ok: true });
  } catch {
    return json({ loi: "loi" }, 502);
  }
}
