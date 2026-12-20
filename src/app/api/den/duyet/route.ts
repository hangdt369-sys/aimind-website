import type { NextRequest } from "next/server";
import { KHOA_BAY, cauHinh, ghiDen, idHopLe, kiemKyDuyet, layDen, redis } from "@/lib/den-chung";
import { TEN_LOAI_DEN } from "@/lib/den-chung-email";

// Trang duyệt đèn cho người duyệt (link trong email).
// GET chỉ hiện đèn và hai nút; POST mới đổi trạng thái, để trình quét link trong hộp thư không tự duyệt.

export const dynamic = "force-dynamic";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function trang(noiDung: string, status = 200): Response {
  const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Duyệt đèn · AIMIND</title></head>
<body style="margin:0;background:#FAF9F6;font-family:'Be Vietnam Pro',Arial,sans-serif;color:#192B43">
<main style="max-width:480px;margin:12vh auto 0;padding:0 20px">
<h1 style="font-size:20px;margin:0 0 14px">Duyệt đèn</h1>${noiDung}</main></body></html>`;
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
}

const NUT = "border:0;border-radius:999px;padding:11px 22px;font-size:15px;font-weight:700;cursor:pointer;margin:0 8px 8px 0";
const TRANG_THAI = { cho: "Đang chờ duyệt", bay: "Đang bay trên bầu trời chung", khong: "Đã không cho bay" } as const;

function hopLe(id: string | null, t: string | null, secret: string): id is string {
  return Boolean(id && t && idHopLe(id) && kiemKyDuyet(id, t, secret));
}

export async function GET(request: NextRequest) {
  const cfg = cauHinh();
  const id = request.nextUrl.searchParams.get("id");
  const t = request.nextUrl.searchParams.get("t");
  if (!cfg) return trang(`<p>Bầu trời chung đang tắt.</p>`, 503);
  if (!hopLe(id, t, cfg.secret)) return trang(`<p>Link không đúng hoặc đã hỏng.</p>`, 400);
  const { den } = await layDen(cfg, id).catch(() => ({ den: null }));
  if (!den) return trang(`<p>Đèn này không còn (người thả đã xóa hoặc đã hết hạn 30 ngày).</p>`, 404);
  return trang(`<p style="font-size:13px;color:#6b7280;margin:0 0 6px">${esc(TEN_LOAI_DEN[den.type] || "")} · ${esc(TRANG_THAI[den.st])}</p>
<blockquote style="margin:0 0 18px;padding:12px 16px;border-left:3px solid #B99A61;background:#fff;font-size:16px;line-height:1.6">${esc(den.text)}</blockquote>
<form method="post"><input type="hidden" name="id" value="${esc(id)}"><input type="hidden" name="t" value="${esc(t as string)}">
<button name="hd" value="bay" type="submit" style="${NUT};background:#192B43;color:#fff">Cho bay</button>
<button name="hd" value="khong" type="submit" style="${NUT};background:#fff;color:#192B43;border:1px solid #192B43">Không cho bay</button></form>
<p style="font-size:13px;line-height:1.6;color:#6b7280">Cho bay khi đèn không có tên thật, cách liên lạc, thông tin của người khác, lời xúc phạm, quảng cáo hay dấu hiệu người viết đang gặp nguy hiểm. Không cho bay thì đèn vẫn ở riêng với người viết.</p>`);
}

export async function POST(request: NextRequest) {
  const cfg = cauHinh();
  if (!cfg) return trang(`<p>Bầu trời chung đang tắt.</p>`, 503);
  const form = await request.formData().catch(() => null);
  const id = form?.get("id");
  const t = form?.get("t");
  const hd = form?.get("hd");
  const idS = typeof id === "string" ? id : null;
  if (!hopLe(idS, typeof t === "string" ? t : null, cfg.secret) || (hd !== "bay" && hd !== "khong")) {
    return trang(`<p>Link không đúng hoặc đã hỏng.</p>`, 400);
  }
  try {
    const { den, ttl } = await layDen(cfg, idS);
    if (!den) return trang(`<p>Đèn này không còn (người thả đã xóa hoặc đã hết hạn).</p>`, 404);
    den.st = hd;
    await ghiDen(cfg, den, ttl);
    if (hd === "bay") await redis(cfg, [["ZADD", KHOA_BAY, den.t, den.id]]);
    else await redis(cfg, [["ZREM", KHOA_BAY, den.id]]);
    return trang(`<p style="font-size:15px;line-height:1.7">${hd === "bay" ? "Đã cho đèn bay. Mọi người sẽ thấy đèn trong vài phút." : "Đã không cho bay. Đèn vẫn ở riêng với người viết."}</p>`);
  } catch {
    return trang(`<p>Chưa lưu được. Chị thử lại sau ít phút.</p>`, 502);
  }
}
