import type { NextRequest } from "next/server";
import { guiEmailDuyet } from "@/lib/den-chung-email";
import {
  DEN_HET_HAN_GIAY,
  DEN_SO_LOAI,
  KHOA_BAY,
  KHOA_DEN,
  bam,
  bamIp,
  cauHinh,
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

/** Danh sách đèn đang bay (đã duyệt). Trả bat:false khi bầu trời chung đang tắt. */
export async function GET() {
  const cfg = cauHinh();
  if (!cfg) return json({ bat: false, den: [] });
  try {
    const [ids] = await redis(cfg, [["ZREVRANGE", KHOA_BAY, 0, 59]]);
    const ds = Array.isArray(ids) ? (ids as string[]) : [];
    if (!ds.length) return json({ bat: true, den: [] });
    const [raws] = await redis(cfg, [["MGET", ...ds.map(KHOA_DEN)]]);
    const out: { id: string; type: number; text: string; t: number }[] = [];
    const het: string[] = [];
    (raws as unknown[]).forEach((raw, i) => {
      const d = docDen(raw);
      if (d && d.st === "bay") out.push({ id: d.id, type: d.type, text: d.text, t: d.t });
      else het.push(ds[i]);
    });
    if (het.length) await redis(cfg, [["ZREM", KHOA_BAY, ...het]]).catch(() => {});
    return json({ bat: true, den: out });
  } catch {
    return json({ bat: false, den: [] });
  }
}

/** Thả một chiếc đèn lên bầu trời chung. Đèn chờ duyệt, chưa ai thấy. */
export async function POST(request: NextRequest) {
  const cfg = cauHinh();
  if (!cfg) return json({ loi: "tat" }, 503);
  const body = (await request.json().catch(() => null)) as { type?: unknown; text?: unknown; dongY?: unknown } | null;
  if (!body || body.dongY !== true || !loaiHopLe(body.type, DEN_SO_LOAI)) return json({ loi: "sai" }, 400);
  const kiem = kiemNoiDung(body.text);
  // Đèn có tín hiệu khủng hoảng: không lưu, không gửi ai, trình duyệt hiện lời chăm sóc.
  if (!kiem.ok) return json({ loi: kiem.loi }, 422);

  try {
    const ip = bamIp(ipCua(request.headers), cfg.secret);
    if (await vuotGioiHan(cfg, `tha:${ip}`, 3, 24 * 60 * 60)) return json({ loi: "nhieu" }, 429);

    const id = taoId();
    const khoa = taoKhoa();
    const den: DenLuu = { id, type: body.type, text: kiem.text, t: Date.now(), st: "cho", kh: bam(khoa), sig: [] };
    await redis(cfg, [["SET", KHOA_DEN(id), JSON.stringify(den), "EX", DEN_HET_HAN_GIAY]]);
    await guiEmailDuyet(cfg.nguoiDuyet, den, kyDuyet(id, cfg.secret), null).catch(() => {});
    return json({ id, khoa });
  } catch {
    return json({ loi: "loi" }, 502);
  }
}

/** Người thả tự xóa đèn của mình (bằng khóa chỉ máy họ giữ). */
export async function DELETE(request: NextRequest) {
  const cfg = cauHinh();
  if (!cfg) return json({ loi: "tat" }, 503);
  const body = (await request.json().catch(() => null)) as { id?: unknown; khoa?: unknown } | null;
  if (!body || !idHopLe(body.id) || !khoaHopLe(body.khoa)) return json({ loi: "sai" }, 400);
  try {
    const { den } = await layDen(cfg, body.id);
    if (!den) return json({ ok: true });
    if (!dungKhoa(den, body.khoa)) return json({ loi: "sai" }, 403);
    await redis(cfg, [["DEL", KHOA_DEN(den.id)], ["ZREM", KHOA_BAY, den.id]]);
    return json({ ok: true });
  } catch {
    return json({ loi: "loi" }, 502);
  }
}
