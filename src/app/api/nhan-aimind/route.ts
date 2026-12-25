import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { THOI_GIAN_TRA_LOI } from "@/data/chat";
import { kiemNoiDung } from "@/lib/den-chung";
import { getReplyTo, isEmailConfigured, sendEmail } from "@/lib/email";
import { NHAN_TOI_DA, kiemLoiNhan, type LoiNhan } from "@/lib/nhan-aimind";
import { clientIp, isRateLimited, isSameOrigin } from "@/lib/rate-limit";

// Khung chat và nút Đặt hàng: chuyển lời nhắn thành email tới AIMIND. Không lưu lời nhắn trên máy chủ.

/** Cửa hàng chưa mở nên chưa nhận đơn: lời gửi kèm mã sản phẩm được xem như lời nhắn thường. */
const SAN_PHAM: { slug: string; ten: string }[] = [];

const IP_LIMIT = 5;
const IP_WINDOW_MS = 10 * 60 * 1000;
const XAC_NHAN_MOI_NGAY = 3;
const MAX_REQUEST_BYTES = 10_000;
const noStore = { "Cache-Control": "no-store" };

const loi = (ma: string, status: number) => NextResponse.json({ loi: ma }, { status, headers: noStore });
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function thuNoiBo(tin: LoiNhan, tenSanPham: string | undefined, chamSoc: boolean): string {
  const hang = (ten: string, giaTri: string) =>
    `<tr><td style="padding:10px;border:1px solid #E7E2D6;background:#FAF9F6;font-weight:600;width:120px">${ten}</td><td style="padding:10px;border:1px solid #E7E2D6">${esc(giaTri)}</td></tr>`;
  return `<div style="font-family:Arial,sans-serif;color:#192B43;max-width:560px">
${chamSoc ? `<p style="padding:12px;background:#FDECEC;font-weight:700">Lời nhắn có dấu hiệu người viết đang gặp nguy hiểm. Hãy đọc và liên hệ sớm.</p>` : ""}
<table style="width:100%;border-collapse:collapse">
${tenSanPham ? hang("Sản phẩm", tenSanPham) + hang("Số lượng", String(tin.soLuong)) : ""}${hang("Họ tên", tin.ten || "Không ghi")}${hang("Điện thoại", tin.dienThoai || "Không ghi")}${hang("Email", tin.email)}${tenSanPham ? hang("Địa chỉ", tin.diaChi) : ""}
</table>
<p style="white-space:pre-wrap;line-height:1.6;padding:12px 16px;border-left:3px solid #B99A61;background:#FAF9F6">${esc(tin.nhan || "Không kèm lời nhắn")}</p>
<p style="font-size:13px;color:#6b7280">Đã hẹn khách trả lời ${THOI_GIAN_TRA_LOI}. Bấm Trả lời để viết thẳng cho khách. Khách chỉ đồng ý cho AIMIND liên hệ về yêu cầu này, không dùng để gửi tiếp thị.</p></div>`;
}

/** Thư xác nhận cho khách. Không chép lại chữ khách gõ, để không ai mượn được AIMIND gửi nội dung tới người khác. */
function thuXacNhan(tenSanPham: string | undefined, soLuong: number): string {
  return `<div style="background:#FAF9F6;padding:24px 0"><div style="font-family:'Be Vietnam Pro',Arial,sans-serif;color:#192B43;max-width:520px;margin:0 auto;padding:0 20px;font-size:16px;line-height:1.7">
<p>Chào bạn,</p>
<p>${tenSanPham ? `AIMIND đã nhận yêu cầu đặt hàng của bạn: <b>${esc(tenSanPham)}</b>, số lượng ${soLuong}. AIMIND sẽ liên hệ ${THOI_GIAN_TRA_LOI} để xác nhận mẫu, giá và phí giao. Bạn chưa phải thanh toán bây giờ.` : `AIMIND đã nhận lời nhắn của bạn và sẽ trả lời ${THOI_GIAN_TRA_LOI}.`}</p>
<p>Cần bổ sung điều gì, bạn chỉ việc trả lời thư này.</p>
<p>Cảm ơn bạn,<br>AIMIND</p>
<p style="font-size:13px;color:#475569">Nếu bạn không gửi yêu cầu này, hãy bỏ qua thư. AIMIND không thêm bạn vào danh sách nhận tin.</p></div></div>`;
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
  if (!kq.ok) return loi(kq.loi[0], 400);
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
      replyTo: tin.email,
      subject: `[AIMIND] ${chamSoc ? "CẦN XEM SỚM. " : ""}${viec}`,
      html: thuNoiBo(tin, tenSanPham, chamSoc),
      tag: tenSanPham ? "dat-hang" : "khung-chat",
    });
  } catch {
    console.error("Khung chat: gửi email không thành công");
    return NextResponse.json({ loi: "chung", chamSoc }, { status: 502, headers: noStore });
  }

  // Thư xác nhận chỉ gửi một lần cho mỗi việc, tối đa vài thư mỗi ngày cho một địa chỉ. Lỗi ở đây không làm hỏng lời nhắn.
  let xacNhan = false;
  if (!chamSoc && !isRateLimited(`xac-nhan:${tin.email.toLowerCase()}`, XAC_NHAN_MOI_NGAY, 24 * 60 * 60 * 1000)) {
    try {
      await sendEmail({
        fromName: "AIMIND",
        to: tin.email,
        replyTo: getReplyTo(),
        subject: tenSanPham ? `AIMIND đã nhận yêu cầu đặt hàng: ${tenSanPham}` : "AIMIND đã nhận lời nhắn của bạn",
        html: thuXacNhan(tenSanPham, tin.soLuong),
        tag: "xac-nhan-khung-chat",
      });
      xacNhan = true;
    } catch {
      console.error("Khung chat: gửi thư xác nhận không thành công");
    }
  }
  return NextResponse.json({ ok: true, chamSoc, xacNhan }, { headers: noStore });
}
