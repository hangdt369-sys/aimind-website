import type { NextRequest } from "next/server";
import {
  BIET_DANH,
  CHAT_AN,
  CHAT_DAI_TOI_DA,
  CHAT_GIU,
  CHAT_HET_HAN_MS,
  CHAT_KHOA,
  bamIp,
  cauHinh,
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

export async function GET(request: NextRequest) {
  const cfg = cauHinh();
  if (!cfg || !cfg.tuDo || !duocVao(cfg, request.headers)) return json({ bat: false, tin: [] });
  try {
    const [raws, an] = await redis(cfg, [["LRANGE", CHAT_KHOA, 0, 79], ["SMEMBERS", CHAT_AN]]);
    const daAn = new Set(Array.isArray(an) ? (an as string[]) : []);
    const moc = Date.now() - CHAT_HET_HAN_MS;
    const tin = (Array.isArray(raws) ? raws : [])
      .map(docTin)
      .filter((m): m is TinChat => !!m && m.t > moc && !daAn.has(m.id))
      .reverse()
      .map((m) => ({ id: m.id, t: m.t, ten: BIET_DANH[m.a] || BIET_DANH[0], text: m.text }));
    return json({ bat: true, tin, bietDanh: BIET_DANH });
  } catch {
    return json({ bat: false, tin: [] });
  }
}

export async function POST(request: NextRequest) {
  const cfg = cauHinh();
  if (!cfg || !cfg.tuDo || !duocVao(cfg, request.headers)) return json({ loi: "tat" }, 503);
  const body = (await request.json().catch(() => null)) as { loai?: unknown; text?: unknown; a?: unknown; id?: unknown } | null;
  if (!body) return json({ loi: "sai" }, 400);
  const ip = bamIp(ipCua(request.headers), cfg.secret);
  try {
    if (body.loai === "bao-cao") {
      if (typeof body.id !== "string" || !/^[A-Za-z0-9_-]{12}$/.test(body.id)) return json({ loi: "sai" }, 400);
      if (await vuotGioiHan(cfg, `cbc:${ip}`, 20, 24 * 60 * 60)) return json({ loi: "nhieu" }, 429);
      await redis(cfg, [["SADD", CHAT_AN, body.id], ["EXPIRE", CHAT_AN, 8 * 24 * 60 * 60]]);
      return json({ ok: true });
    }
    if (!loaiHopLe(body.a, BIET_DANH.length)) return json({ loi: "sai" }, 400);
    const kiem = kiemNoiDung(body.text, { min: 2, max: CHAT_DAI_TOI_DA, tuDo: true });
    if (!kiem.ok) return json({ loi: kiem.loi }, 422);
    if (await vuotGioiHan(cfg, `chat4s:${ip}`, 1, 4)) return json({ loi: "nhanh" }, 429);
    if (await vuotGioiHan(cfg, `chatgio:${ip}`, 60, 60 * 60)) return json({ loi: "nhieu" }, 429);
    const tin: TinChat = { id: taoId(), t: Date.now(), a: body.a, text: kiem.text };
    await redis(cfg, [["LPUSH", CHAT_KHOA, JSON.stringify(tin)], ["LTRIM", CHAT_KHOA, 0, CHAT_GIU - 1]]);
    return json({ id: tin.id, t: tin.t });
  } catch {
    return json({ loi: "loi" }, 502);
  }
}
