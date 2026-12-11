import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getReplyTo, isEmailConfigured, sendEmail } from "@/lib/email";
import { createModuleEmail, createPostcardEmail, esc } from "@/lib/module-emails";
import { M02_POSTCARD_EMAIL, M02_SEND_AT_20H, postcardSendAt } from "@/data/modules/m02-postcard";
import { buildModel } from "@/lib/kham-pha/models";

// ─── API: gửi kết quả các bài khám phá (khuôn giống bài 20 câu) ─────────────
// Nhận mã câu trả lời, tự tính lại kết quả ở máy chủ (không tin tên kết quả từ trình duyệt).
// M02–M06 dùng chung, xem src/lib/kham-pha/models.ts.

const noStoreHeaders = { "Cache-Control": "no-store" };
const MAX_REQUEST_BYTES = 4_000;

export async function POST(request: NextRequest) {
  try {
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
    // Thời tiết cảm xúc gửi bưu thiếp Đảo Tâm, hẹn 20:00; các bài khác giữ email kết quả.
    const built = model ? createModuleEmail(model, appUrl) : null;
    // Thời tiết cảm xúc: thư kết quả gửi ngay, bưu thiếp Đảo Tâm là thư thứ hai hẹn 20:00.
    // Chỉ hẹn khi có Brevo (Gmail dự phòng không hẹn giờ được, sẽ bỏ bưu thiếp thay vì gửi ngay).
    const postcard = model?.moduleId === "M02" && M02_SEND_AT_20H && process.env.BREVO_API_KEY?.trim()
      ? createPostcardEmail(model, appUrl, M02_POSTCARD_EMAIL) : null;
    const sendAt = postcard ? postcardSendAt() : null;
    if (!built) {
      return NextResponse.json({ error: "Thông tin không hợp lệ" }, { status: 400, headers: noStoreHeaders });
    }
    if (!isEmailConfigured()) {
      return NextResponse.json({ error: "Email service unavailable" }, { status: 503, headers: noStoreHeaders });
    }
    const replyTo = getReplyTo();
    const provider = await sendEmail({
      fromName: "Hanna Dang — AIMIND", to: email, replyTo,
      subject: built.subject, html: built.html, tag: model!.emailTag,
    });
    let postcardScheduled = false;
    if (postcard && sendAt && provider === "brevo") {
      try {
        await sendEmail({
          fromName: "AIMIND", to: email, replyTo, subject: postcard.subject, html: postcard.html,
          tag: "buu-thiep-dao-tam", scheduledAt: sendAt.at.toISOString(), noFallback: true,
        });
        postcardScheduled = true;
      } catch {
        console.error("Postcard scheduling failed");
      }
    }
    // Thông báo nội bộ, giống bài 20 câu. Lỗi ở đây không làm hỏng thư của người dùng.
    try {
      const time = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
      await sendEmail({
        fromName: "AIMIND Website", to: replyTo,
        subject: `[AIMIND] ${model!.testName}: ${built.name} — ${email}`,
        html: `<div style="font-family:sans-serif;padding:16px"><p><strong>Bài:</strong> ${esc(model!.testName)} (${model!.moduleId})</p><p><strong>Kết quả:</strong> ${esc(built.name)}</p><p><strong>Email:</strong> ${esc(email)}</p><p style="color:#64748B">${esc(time)}</p></div>`,
        tag: "thong-bao-noi-bo",
      });
    } catch {
      console.error("Internal notification email failed");
    }
    console.info(`${model!.moduleId} result email sent via ${provider}`);
    return NextResponse.json(
      { success: true, ...(postcardScheduled && sendAt ? { postcard: true, tonight: sendAt.tonight } : {}) },
      { headers: noStoreHeaders },
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Thông tin không hợp lệ" }, { status: 400, headers: noStoreHeaders });
    }
    console.error("Module result email send failed");
    return NextResponse.json({ error: "Lỗi gửi email" }, { status: 500, headers: noStoreHeaders });
  }
}
