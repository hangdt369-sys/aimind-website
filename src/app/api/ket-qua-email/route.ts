import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getReplyTo, isEmailConfigured, sendEmail } from "@/lib/email";
import { clientIp, isRateLimited, isSameOrigin } from "@/lib/rate-limit";
import { createM02ResultEmail, createPostcardEmail, esc } from "@/lib/m02-emails";
import { computeOutcome, decodeResponses, pickTold } from "@/data/modules/m02";
import { M02_PROFILES } from "@/data/modules/m02-profiles";
import { M02_POSTCARD_EMAIL, M02_SEND_AT_20H, postcardSendAt } from "@/data/modules/m02-postcard";

// ─── API: gửi kết quả Thời tiết cảm xúc (M02) ──────────────────────────────
// Nhận mã câu trả lời, tự tính lại kết quả ở máy chủ (không tin tên kết quả từ trình duyệt).
// Thư kết quả gửi ngay; bưu thiếp Đảo Tâm là thư thứ hai, hẹn 20:00 giờ Việt Nam (quyết định 11/12).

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
    if (isRateLimited(`ip:${clientIp(request.headers)}`, IP_LIMIT, IP_WINDOW_MS)) {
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
    const responses = body.module === "M02" ? decodeResponses(body.code) : null;
    const outcome = responses ? computeOutcome(responses) : null;
    const profile = outcome?.profile ? M02_PROFILES[outcome.profile] : null;
    if (!validEmail || !responses || !outcome || !profile) {
      return NextResponse.json({ error: "Thông tin không hợp lệ" }, { status: 400, headers: noStoreHeaders });
    }
    if (isRateLimited(`email:${email.toLowerCase()}`, EMAIL_LIMIT, EMAIL_WINDOW_MS)) {
      return NextResponse.json(
        { error: "Email này đã nhận đủ thư hôm nay, vui lòng thử lại vào ngày mai." },
        { status: 429, headers: noStoreHeaders },
      );
    }
    if (!isEmailConfigured()) {
      return NextResponse.json({ error: "Email service unavailable" }, { status: 503, headers: noStoreHeaders });
    }

    const configured = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "");
    const appUrl = configured || request.nextUrl.origin;
    const code = body.code as string;
    const told = pickTold(responses).map((t) => t.text);
    const built = createM02ResultEmail(profile, outcome, told, code, appUrl);
    const replyTo = getReplyTo();
    const provider = await sendEmail({
      fromName: "AIMIND", to: email, replyTo, subject: built.subject, html: built.html, tag: "ket-qua-thoi-tiet-cam-xuc",
    });

    // Bưu thiếp chỉ hẹn được qua Brevo; không có Brevo thì bỏ bưu thiếp thay vì gửi ngay.
    let postcardScheduled = false;
    const sendAt = postcardSendAt();
    if (M02_SEND_AT_20H && provider === "brevo") {
      try {
        const postcard = createPostcardEmail(profile, appUrl, M02_POSTCARD_EMAIL);
        await sendEmail({
          fromName: "AIMIND", to: email, replyTo, subject: postcard.subject, html: postcard.html,
          tag: "buu-thiep-dao-tam", scheduledAt: sendAt.at.toISOString(), noFallback: true,
        });
        postcardScheduled = true;
      } catch {
        console.error("Postcard scheduling failed");
      }
    }

    // Thông báo nội bộ. Lỗi ở đây không làm hỏng thư của người dùng.
    try {
      const time = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
      await sendEmail({
        fromName: "AIMIND Website", to: replyTo,
        subject: `[AIMIND] Thời tiết cảm xúc: ${profile.name} — ${email}`,
        html: `<div style="font-family:sans-serif;padding:16px"><p><strong>Bài:</strong> Thời tiết cảm xúc (M02)</p><p><strong>Kết quả:</strong> ${esc(profile.name)}</p><p><strong>Email:</strong> ${esc(email)}</p><p style="color:#64748B">${esc(time)}</p></div>`,
        tag: "thong-bao-noi-bo",
      });
    } catch {
      console.error("Internal notification email failed");
    }
    console.info(`M02 result email sent via ${provider}`);
    return NextResponse.json(
      { success: true, ...(postcardScheduled ? { postcard: true, tonight: sendAt.tonight } : {}) },
      { headers: noStoreHeaders },
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Thông tin không hợp lệ" }, { status: 400, headers: noStoreHeaders });
    }
    console.error("M02 result email send failed");
    return NextResponse.json({ error: "Lỗi gửi email" }, { status: 500, headers: noStoreHeaders });
  }
}
