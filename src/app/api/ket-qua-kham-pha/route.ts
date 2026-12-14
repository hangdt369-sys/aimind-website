import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getReplyTo, isEmailConfigured, sendEmail } from "@/lib/email";
import { clientIp, isRateLimited, isSameOrigin } from "@/lib/rate-limit";
import { createModuleEmail, esc } from "@/lib/module-emails";
import { buildModel } from "@/lib/kham-pha/models";

// ─── API: gửi kết quả 4 bài khám phá (Nhịp cơ thể, Chân dung tính cách, La bàn giá trị, Lăng kính tư duy) ───
// Nhận mã câu trả lời, tự tính lại kết quả ở máy chủ (không tin tên kết quả từ trình duyệt).
// Thời tiết cảm xúc (M02) có route riêng /api/ket-qua-email.

const noStoreHeaders = { "Cache-Control": "no-store" };
const MAX_REQUEST_BYTES = 4_000;
const IP_LIMIT = 5;
const IP_WINDOW_MS = 10 * 60 * 1000;
const EMAIL_LIMIT = 3;
const EMAIL_WINDOW_MS = 24 * 60 * 60 * 1000;

export async function POST(request: NextRequest) {
  try {
    if (!isSameOrigin(request.headers, request.nextUrl.host)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: noStoreHeaders });
    }
    if (isRateLimited(`kp-ip:${clientIp(request.headers)}`, IP_LIMIT, IP_WINDOW_MS)) {
      return NextResponse.json(
        { error: "Bạn gửi hơi nhiều, vui lòng thử lại sau ít phút." },
        { status: 429, headers: { ...noStoreHeaders, "Retry-After": "600" } },
      );
    }
    if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
      return NextResponse.json({ error: "Unsupported media type" }, { status: 415, headers: noStoreHeaders });
    }
    const len = Number(request.headers.get("content-length") ?? "0");
    if (Number.isFinite(len) && len > MAX_REQUEST_BYTES) {
      return NextResponse.json({ error: "Request too large" }, { status: 413, headers: noStoreHeaders });
    }
    const body = (await request.json()) as { email?: unknown; module?: unknown; code?: unknown };
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const validEmail = email.length <= 254 && /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email);
    if (!validEmail || typeof body.code !== "string" || body.code.length > 40) {
      return NextResponse.json({ error: "Thông tin không hợp lệ" }, { status: 400, headers: noStoreHeaders });
    }
    const configured = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "");
    const appUrl = configured || request.nextUrl.origin;
    const model = buildModel(body.module, body.code);
    const built = model ? createModuleEmail(model, appUrl) : null;
    if (!model || !built) {
      return NextResponse.json({ error: "Thông tin không hợp lệ" }, { status: 400, headers: noStoreHeaders });
    }
    if (isRateLimited(`kp-email:${email.toLowerCase()}`, EMAIL_LIMIT, EMAIL_WINDOW_MS)) {
      return NextResponse.json(
        { error: "Email này đã nhận đủ thư hôm nay, vui lòng thử lại vào ngày mai." },
        { status: 429, headers: noStoreHeaders },
      );
    }
    if (!isEmailConfigured()) {
      return NextResponse.json({ error: "Email service unavailable" }, { status: 503, headers: noStoreHeaders });
    }
    const replyTo = getReplyTo();
    const provider = await sendEmail({
      fromName: "Hanna Dang — AIMIND", to: email, replyTo,
      subject: built.subject, html: built.html, tag: model.emailTag,
    });
    // Thông báo nội bộ. Lỗi ở đây không làm hỏng thư của người dùng.
    try {
      const time = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
      await sendEmail({
        fromName: "AIMIND Website", to: replyTo,
        subject: `[AIMIND] ${model.testName}: ${built.name} — ${email}`,
        html: `<div style="font-family:sans-serif;padding:16px"><p><strong>Bài:</strong> ${esc(model.testName)} (${model.moduleId})</p><p><strong>Kết quả:</strong> ${esc(built.name)}</p><p><strong>Email:</strong> ${esc(email)}</p><p style="color:#64748B">${esc(time)}</p></div>`,
        tag: "thong-bao-noi-bo",
      });
    } catch {
      console.error("Internal notification email failed");
    }
    console.info(`${model.moduleId} result email sent via ${provider}`);
    return NextResponse.json({ success: true }, { headers: noStoreHeaders });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Thông tin không hợp lệ" }, { status: 400, headers: noStoreHeaders });
    }
    console.error("Module result email send failed");
    return NextResponse.json({ error: "Lỗi gửi email" }, { status: 500, headers: noStoreHeaders });
  }
}
