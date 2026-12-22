import type { NextRequest } from "next/server";
import { isSameOrigin } from "@/lib/rate-limit";
import {
  BIET_DANH,
  CAM_XUC_SO_LOAI,
  CHAT_CAM_XUC,
  CHAT_AN,
  CHAT_DAI_TOI_DA,
  CHAT_GIU,
  CHAT_HET_HAN_MS,
  CHAT_KHOA,
  bamIp,
  cauHinh,
  dauCongKhai,
  docTin,
  duocVao,
  ipCua,
  kiemNoiDung,
  loaiHopLe,
  redis,
  taoId,
  vuotGioiHan,
  type TinChat,
} from "@/lib/den-chung";

// Phòng chat chung của Khoảng trời chung (bản thử nghiệm, Hằng chọn 20/12/2026: mở cho mọi người, không duyệt).
// Chỉ chạy khi DEN_CHUNG_CHE_DO=tu-do. Tin hiện ngay. Giữ 3 chốt tự động:
// tin có từ ngữ khủng hoảng không hiện công khai, chặn số điện thoại/email/link, ai cũng báo cáo được (tin ẩn ngay).
// Không lưu tên hay IP cùng tin; biệt danh chọn từ danh sách có sẵn. Tin cũ hơn 7 ngày không hiện, chỉ giữ 200 tin gần nhất.

export const dynamic = "force-dynamic";

const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { "cache-control": "no-store" } });
/** GET công khai: cho CDN giữ vài giây (xem dauCongKhai). */
const jsonCongKhai = (data: unknown, cfg: ReturnType<typeof cauHinh>) => Response.json(data, { headers: dauCongKhai(cfg) });

export async function GET(request: NextRequest) {
  const cfg = cauHinh();
  if (!cfg || !cfg.tuDo || !duocVao(cfg, request.headers)) return jsonCongKhai({ bat: false, tin: [] }, cfg);
  try {
    const [raws, an, cxRaw] = await redis(cfg, [["LRANGE", CHAT_KHOA, 0, 79], ["SMEMBERS", CHAT_AN], ["HGETALL", CHAT_CAM_XUC]]);
    // Upstash trả HGETALL dạng mảng [trường, giá trị, ...]; gom thành { idTin: [số lượt từng loại] }.
    const cx: Record<string, number[]> = {};
    const arr = Array.isArray(cxRaw) ? (cxRaw as string[]) : cxRaw && typeof cxRaw === "object" ? Object.entries(cxRaw as Record<string, string>).flat() : [];
    for (let i = 0; i + 1 < arr.length; i += 2) {
      const [mid, k] = String(arr[i]).split(":");
      const n = Number(arr[i + 1]) || 0;
      const ki = Number(k);
      if (!mid || !(ki >= 0 && ki < CAM_XUC_SO_LOAI) || n <= 0) continue;
      (cx[mid] ||= [0, 0, 0, 0])[ki] = n;
    }
    const daAn = new Set(Array.isArray(an) ? (an as string[]) : []);
    const moc = Date.now() - CHAT_HET_HAN_MS;
    const tin = (Array.isArray(raws) ? raws : [])
      .map(docTin)
      .filter((m): m is TinChat => !!m && m.t > moc && !daAn.has(m.id))
      .reverse()
      .map((m) => ({
        id: m.id,
        t: m.t,
        ten: BIET_DANH[m.a] || BIET_DANH[0],
        text: m.text,
        tl: m.tl && !daAn.has(m.tl.id) ? { id: m.tl.id, ten: BIET_DANH[m.tl.a] || BIET_DANH[0], text: m.tl.text } : undefined,
        cx: cx[m.id],
      }));
    return jsonCongKhai({ bat: true, tin, bietDanh: BIET_DANH }, cfg);
  } catch {
    return jsonCongKhai({ bat: false, tin: [] }, cfg);
  }
}

export async function POST(request: NextRequest) {
  // Chỉ nhận yêu cầu gửi từ chính trang web (trình duyệt luôn gửi Origin với fetch POST/DELETE).
  if (!isSameOrigin(request.headers, request.nextUrl.host)) return Response.json({ loi: "nguon" }, { status: 403, headers: { "cache-control": "no-store" } });
  const cfg = cauHinh();
  if (!cfg || !cfg.tuDo || !duocVao(cfg, request.headers)) return json({ loi: "tat" }, 503);
  const body = (await request.json().catch(() => null)) as { loai?: unknown; text?: unknown; a?: unknown; id?: unknown; k?: unknown; tl?: unknown } | null;
  if (!body) return json({ loi: "sai" }, 400);
  const ip = bamIp(ipCua(request.headers), cfg.secret);
  try {
    if (body.loai === "bao-cao") {
      if (typeof body.id !== "string" || !/^[A-Za-z0-9_-]{12}$/.test(body.id)) return json({ loi: "sai" }, 400);
      if (await vuotGioiHan(cfg, `cbc:${ip}`, 20, 24 * 60 * 60)) return json({ loi: "nhieu" }, 429);
      await redis(cfg, [["SADD", CHAT_AN, body.id], ["EXPIRE", CHAT_AN, 8 * 24 * 60 * 60]]);
      return json({ ok: true });
    }
    if (body.loai === "cam-xuc") {
      if (typeof body.id !== "string" || !/^[A-Za-z0-9_-]{12}$/.test(body.id) || !loaiHopLe(body.k, CAM_XUC_SO_LOAI)) return json({ loi: "sai" }, 400);
      if (await vuotGioiHan(cfg, `ccx:${ip}`, 120, 60 * 60)) return json({ loi: "nhieu" }, 429);
      // Mỗi người (theo IP đã băm) chỉ tính một lần cho mỗi loại cảm xúc của một tin.
      const [moi] = await redis(cfg, [["SET", `cxd:${ip}:${body.id}:${body.k}`, "1", "NX", "EX", 8 * 24 * 60 * 60]]);
      if (moi === "OK") await redis(cfg, [["HINCRBY", CHAT_CAM_XUC, `${body.id}:${body.k}`, 1], ["EXPIRE", CHAT_CAM_XUC, 8 * 24 * 60 * 60]]);
      return json({ ok: true });
    }
    if (!loaiHopLe(body.a, BIET_DANH.length)) return json({ loi: "sai" }, 400);
    const kiem = kiemNoiDung(body.text, { min: 2, max: CHAT_DAI_TOI_DA, tuDo: true });
    if (!kiem.ok) return json({ loi: kiem.loi }, 422);
    if (await vuotGioiHan(cfg, `chat4s:${ip}`, 1, 4)) return json({ loi: "nhanh" }, 429);
    if (await vuotGioiHan(cfg, `chatgio:${ip}`, 60, 60 * 60)) return json({ loi: "nhieu" }, 429);
    const tin: TinChat = { id: taoId(), t: Date.now(), a: body.a, text: kiem.text };
    if (typeof body.tl === "string" && /^[A-Za-z0-9_-]{12}$/.test(body.tl)) {
      const [ganDay] = await redis(cfg, [["LRANGE", CHAT_KHOA, 0, CHAT_GIU - 1]]);
      const goc = (Array.isArray(ganDay) ? ganDay : []).map(docTin).find((m) => m && m.id === body.tl);
      if (goc) tin.tl = { id: goc.id, a: goc.a, text: goc.text.slice(0, 80) };
    }
    await redis(cfg, [["LPUSH", CHAT_KHOA, JSON.stringify(tin)], ["LTRIM", CHAT_KHOA, 0, CHAT_GIU - 1]]);
    return json({ id: tin.id, t: tin.t, tl: tin.tl ? { id: tin.tl.id, ten: BIET_DANH[tin.tl.a] || BIET_DANH[0], text: tin.tl.text } : undefined });
  } catch {
    return json({ loi: "loi" }, 502);
  }
}
