import type { NextRequest } from "next/server";
import { NHAC_LAM_LAI_TEXT } from "@/data/nhac-lam-lai";
import { DA_TAT, datTrangThai, kiemChuKy } from "@/lib/nhac-lam-lai";

// Tắt lời nhắc làm lại. GET chỉ hiện trang có nút; POST mới tắt thật,
// để trình quét link trong hộp thư không tự tắt thay người dùng.
const T = NHAC_LAM_LAI_TEXT.huy;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function trang(noiDung: string, status = 200): Response {
  const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(T.tieuDe)} · AIMIND</title></head>
<body style="margin:0;background:#FAF9F6;font-family:'Be Vietnam Pro',Arial,sans-serif;color:#192B43">
<main style="max-width:440px;margin:15vh auto 0;padding:0 20px;text-align:center">
<h1 style="font-size:20px;margin:0 0 14px">${esc(T.tieuDe)}</h1>${noiDung}
<p style="margin:28px 0 0"><a href="/" style="color:#B99A61;font-size:14px">${esc(T.veTrangChu)}</a></p></main></body></html>`;
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}

function hopLe(email: string | null, token: string | null): email is string {
  const secret = process.env.CRON_SECRET?.trim();
  return Boolean(secret && email && token && email.length <= 254 && kiemChuKy(email, token, secret));
}

export async function GET(request: NextRequest) {
  const e = request.nextUrl.searchParams.get("e");
  const t = request.nextUrl.searchParams.get("t");
  if (!hopLe(e, t)) return trang(`<p style="font-size:15px;line-height:1.7">${esc(T.loi)}</p>`, 400);
  return trang(`<p style="font-size:15px;line-height:1.7;margin:0 0 18px">${esc(T.hoi)}</p>
<form method="post"><input type="hidden" name="e" value="${esc(e)}"><input type="hidden" name="t" value="${esc(t as string)}">
<button type="submit" style="background:#192B43;color:white;border:0;border-radius:999px;padding:11px 24px;font-size:15px;font-weight:700;cursor:pointer">${esc(T.nut)}</button></form>`);
}

export async function POST(request: NextRequest) {
  const form = await request.formData().catch(() => null);
  const e = form?.get("e");
  const t = form?.get("t");
  const email = typeof e === "string" ? e : null;
  const token = typeof t === "string" ? t : null;
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!hopLe(email, token) || !apiKey) return trang(`<p style="font-size:15px;line-height:1.7">${esc(T.loi)}</p>`, 400);
  const ok = await datTrangThai(apiKey, email, DA_TAT);
  return trang(`<p style="font-size:15px;line-height:1.7">${esc(ok ? T.xong : T.loi)}</p>`, ok ? 200 : 502);
}
