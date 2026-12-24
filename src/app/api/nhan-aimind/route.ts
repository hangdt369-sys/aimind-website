import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SAN_PHAM } from "@/data/cua-hang";
import { kiemNoiDung } from "@/lib/den-chung";
import { getReplyTo, isEmailConfigured, sendEmail } from "@/lib/email";
import { NHAN_TOI_DA, kiemLoiNhan, type LoiNhan } from "@/lib/nhan-aimind";
import { clientIp, isRateLimited, isSameOrigin } from "@/lib/rate-limit";

// Khung chat và nút Đặt hàng: chuyển lời nhắn thành email tới AIMIND. Không lưu lời nhắn trên máy chủ.

const IP_LIMIT = 5;
const IP_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUEST_BYTES = 10_000;
const noStore = { "Cache-Control": "no-store" };

const loi = (ma: string, status: number) => NextResponse.json({ loi: ma }, { status, headers: noStore });
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function thu(tin: LoiNhan, tenSanPham: string | undefined, chamSoc: boolean): string {
  const hang = (ten: string, giaTri: string) =>
    `<tr><td style="padding:10px;border:1px solid #E7E2D6;background:#FAF9F6;font-weight:600;width:120px">${ten}</td><td style="padding:10px;border:1px solid #E7E2D6">${esc(giaTri)}</td></tr>`;
  return `<div style="font-family:Arial,sans-serif;color:#192B43;max-width:560px">
${chamSoc ? `<p style="padding:12px;background:#FDECEC;font-weight:700">Lời nhắn có dấu hiệu người viết đang gặp nguy hiểm. Hãy đọc và liên hệ sớm.</p>` : ""}
<table style="width:100%;border-collapse:collapse">
${tenSanPham ? hang("Sản phẩm", tenSanPham) : ""}${hang("Tên", tin.ten || "Không ghi")}${hang(tin.laEmail ? "Email" : "Điện thoại", tin.lienHe)}
</table>
<p style="white-space:pre-wrap;line-height:1.6;padding:12px 16px;border-left:3px solid #B99A61;background:#FAF9F6">${esc(tin.nhan || "Không kèm lời nhắn")}</p>
<p style="font-size:13px;color:#6b7280">${tin.laEmail ? "Bấm Trả lời để viết thẳng cho khách. " : ""}Khách chỉ đồng ý cho AIMIND dùng thông tin này để trả lời, không dùng để gửi tiếp thị.</p></div>`;
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request.headers, request.nextUrl.host)) return loi("chung", 403);
  if (isRateLimited(`nhan-aimind:${clientIp(request.headers)}`, IP_LIMIT, IP_WINDOW_MS)) return loi("nhieu", 429);
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return loi("chung", 415);

  let body: unknown;
  try {
    const chu = await request.text();
    if (chu.length > MAX_REQUEST_BYTES) return loi("chung", 413);
    body = JSON.parse(chu);
  } catch {
    return loi("chung", 400);
  }

  const kq = kiemLoiNhan(body, SAN_PHAM.map((s) => s.slug));
  if (!kq.ok) return loi(kq.loi, 400);
  const { tin } = kq;

  const kiem = kiemNoiDung(tin.nhan, { min: 0, max: NHAN_TOI_DA, tuDo: true });
  const chamSoc = !kiem.ok && kiem.loi === "cham-soc";

  if (!isEmailConfigured()) {
    console.warn("Khung chat: chưa cấu hình dịch vụ gửi email");
    return NextResponse.json({ loi: "chung", chamSoc }, { status: 503, headers: noStore });
  }

  const tenSanPham = SAN_PHAM.find((s) => s.slug === tin.sanPham)?.ten;
  const viec = tenSanPham ? `Yêu cầu đặt hàng: ${tenSanPham}` : "Lời nhắn từ khung chat";
  try {
    await sendEmail({
      fromName: "AIMIND",
      to: getReplyTo(),
      replyTo: tin.laEmail ? tin.lienHe : undefined,
      subject: `[AIMIND] ${chamSoc ? "CẦN XEM SỚM. " : ""}${viec}`,
      html: thu(tin, tenSanPham, chamSoc),
      tag: tenSanPham ? "dat-hang" : "khung-chat",
    });
  } catch {
    console.error("Khung chat: gửi email không thành công");
    return NextResponse.json({ loi: "chung", chamSoc }, { status: 502, headers: noStore });
  }
  return NextResponse.json({ ok: true, chamSoc }, { headers: noStore });
}
