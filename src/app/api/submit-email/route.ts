import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getReplyTo, isEmailConfigured, sendEmail } from "@/lib/email";
import {
  ARCHETYPE_LABELS,
  createCustomerEmail,
  KEY_ORDER,
  MAX_PER_KEY,
  QUESTION_COUNT,
  tieuDeEmailM01,
  type CountResult,
} from "@/lib/m01-email";
import type { NgonNgu } from "@/data/ngon-ngu";
import { clientIp, isRateLimited, isSameOrigin } from "@/lib/rate-limit";
import { isConsistentSummary, type ResultStatus } from "@/lib/utils";
import { M01_NGAY_LAM_LAI } from "@/data/nhac-lam-lai";
import { giaTriHen, henNhac, ngayVN } from "@/lib/nhac-lam-lai";

// Chống lợi dụng trang để gửi email hàng loạt tới người lạ.
const IP_LIMIT = 5; // tối đa 5 lần gửi…
const IP_WINDOW_MS = 10 * 60 * 1000; // …trong 10 phút cho mỗi địa chỉ IP
const EMAIL_LIMIT = 3; // tối đa 3 thư…
const EMAIL_WINDOW_MS = 24 * 60 * 60 * 1000; // …mỗi ngày cho mỗi địa chỉ email

// ─── API: Gửi email kết quả ──────────────────────────────────────────────────
// Gửi qua Brevo (BREVO_API_KEY, từ hello@aimind.com.vn); Gmail SMTP
// (GMAIL_USER / GMAIL_PASS) làm dự phòng. Xem src/lib/email.ts.

function parseCountResult(body: { counts?: unknown; top?: unknown; status?: unknown }, archetypeKey: string): CountResult | null {
  const { counts, top, status } = body;
  if (
    !Array.isArray(counts) ||
    counts.length !== KEY_ORDER.length ||
    !counts.every((n) => Number.isInteger(n) && n >= 0 && n <= MAX_PER_KEY) ||
    counts.reduce((sum: number, n: number) => sum + n, 0) !== QUESTION_COUNT
  ) {
    return null;
  }
  if (
    !Array.isArray(top) ||
    top.length < 1 ||
    !top.every((k) => typeof k === "string" && (KEY_ORDER as readonly string[]).includes(k)) ||
    new Set(top).size !== top.length ||
    top[0] !== archetypeKey
  ) {
    return null;
  }
  const scores = Object.fromEntries(KEY_ORDER.map((k, i) => [k, counts[i] as number])) as Record<string, number>;
  if (!isConsistentSummary(scores, { status, top })) return null;
  return { counts: counts as number[], top: top as string[], status: status as ResultStatus };
}

const noStoreHeaders = { "Cache-Control": "no-store" };
const MAX_REQUEST_BYTES = 10_000;

function createHannaEmail(
  email: string,
  phone: string,
  archetypeKey: string,
  archetypeName: string,
  timestamp: string
): string {
  const a = ARCHETYPE_LABELS[archetypeKey];
  // archetypeName ở đây do máy chủ ghép từ tên đã biết, không lấy chữ khách gửi lên.
  const name = archetypeName || a?.name || archetypeKey;
  return `
<div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px">
  <div style="background:#192B43;border-radius:12px;padding:24px;color:white;margin-bottom:24px">
    <p style="color:#D8C59A;font-size:12px;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.1em">AIMIND — Khách mới</p>
    <h2 style="margin:0;font-size:20px">Mô thức: ${name}</h2>
    <p style="color:#94A3B8;font-size:13px;margin:8px 0 0">${timestamp}</p>
  </div>

  <table style="width:100%;border-collapse:collapse;margin-bottom:24px">
    <tr><td style="padding:12px;border:1px solid #E7E2D6;background:#FAF9F6;font-weight:600;width:120px">Email</td><td style="padding:12px;border:1px solid #E7E2D6">${email}</td></tr>
    <tr><td style="padding:12px;border:1px solid #E7E2D6;background:#FAF9F6;font-weight:600">Điện thoại</td><td style="padding:12px;border:1px solid #E7E2D6">${phone || "Chưa cung cấp"}</td></tr>
    <tr><td style="padding:12px;border:1px solid #E7E2D6;background:#FAF9F6;font-weight:600">Mô thức</td><td style="padding:12px;border:1px solid #E7E2D6"><strong>${name}</strong> (${archetypeKey})</td></tr>
  </table>

  <div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:8px;padding:16px;margin-bottom:16px">
    <p style="margin:0;font-size:14px;color:#166534">✅ Chỉ liên hệ để hỗ trợ nội dung khách đã yêu cầu. Không gửi nội dung tiếp thị nếu chưa có sự đồng ý riêng.</p>
  </div>

  <p style="color:#94A3B8;font-size:12px;text-align:center">AIMIND · aimind.hcm@gmail.com</p>
</div>`;
}

export async function POST(request: NextRequest) {
  try {
    if (!isSameOrigin(request.headers, request.nextUrl.host)) {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403, headers: noStoreHeaders },
      );
    }

    if (isRateLimited(`ip:${clientIp(request.headers)}`, IP_LIMIT, IP_WINDOW_MS)) {
      return NextResponse.json(
        { error: "Bạn gửi hơi nhiều, vui lòng thử lại sau ít phút." },
        { status: 429, headers: { ...noStoreHeaders, "Retry-After": "600" } },
      );
    }

    if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
      return NextResponse.json(
        { error: "Unsupported media type" },
        { status: 415, headers: noStoreHeaders },
      );
    }

    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
      return NextResponse.json(
        { error: "Request too large" },
        { status: 413, headers: noStoreHeaders },
      );
    }

    const body = await request.json() as {
      email: string;
      phone?: string;
      archetypeKey: string;
      archetypeName?: string;
      secondaryKey?: string;
      counts?: unknown;
      top?: unknown;
      status?: unknown;
      /** Người dùng tự đánh dấu ô "Nhắc mình làm lại sau 30 ngày". */
      nhacLai?: unknown;
      /** Ngôn ngữ trang người dùng đang đọc: "en" hoặc mặc định tiếng Việt. */
      ngonNgu?: unknown;
    };
    const lang: NgonNgu = body.ngonNgu === "en" ? "en" : "vi";

    const { email, phone, archetypeKey, archetypeName = "" } = body;
    // Bản 12 câu gửi kèm số lần chọn; kết quả cũ 20 câu không có số (link chỉ mang tên xu hướng).
    const countResult = parseCountResult(body, archetypeKey);
    const secondaryKey =
      typeof body.secondaryKey === "string" &&
      Object.prototype.hasOwnProperty.call(ARCHETYPE_LABELS, body.secondaryKey)
        ? body.secondaryKey
        : "";

    const normalizedEmail = typeof email === "string" ? email.trim() : "";
    const normalizedPhone = typeof phone === "string" ? phone.trim() : "";
    const hasKnownArchetype = Object.prototype.hasOwnProperty.call(
      ARCHETYPE_LABELS,
      archetypeKey,
    );
    const validEmail =
      normalizedEmail.length <= 254 &&
      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(normalizedEmail);
    const validPhone =
      !normalizedPhone || /^[0-9 +\-]{9,12}$/.test(normalizedPhone);

    if (!validEmail || !validPhone || !hasKnownArchetype) {
      return NextResponse.json(
        { error: "Thông tin không hợp lệ" },
        { status: 400, headers: noStoreHeaders },
      );
    }

    if (isRateLimited(`email:${normalizedEmail.toLowerCase()}`, EMAIL_LIMIT, EMAIL_WINDOW_MS)) {
      return NextResponse.json(
        { error: "Email này đã nhận đủ thư hôm nay, vui lòng thử lại vào ngày mai." },
        { status: 429, headers: noStoreHeaders },
      );
    }

    if (!isEmailConfigured()) {
      console.warn("BREVO_API_KEY hoặc GMAIL_USER / GMAIL_PASS chưa được cấu hình trong Vercel");
      return NextResponse.json(
        { error: "Email service unavailable" },
        { status: 503, headers: noStoreHeaders },
      );
    }

    const timestamp = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
    const configuredAppUrl = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "");
    const appUrl = configuredAppUrl || request.nextUrl.origin;

    const replyTo = getReplyTo();

    // 0. Hẹn email nhắc làm lại sau 30 ngày, chỉ khi người dùng tự đánh dấu ô.
    // Lỗi ở bước này không chặn thư kết quả; khi đó thư không ghi ngày hẹn.
    let ngayHen: string | null = null;
    const brevoKey = process.env.BREVO_API_KEY?.trim();
    if (body.nhacLai === true && brevoKey && process.env.CRON_SECRET?.trim()) {
      const ngay = ngayVN(new Date(), M01_NGAY_LAM_LAI);
      try {
        await henNhac(brevoKey, normalizedEmail, giaTriHen(ngay, lang));
        ngayHen = ngay;
      } catch {
        console.error("Reminder scheduling failed");
      }
    }

    // 1. Email kết quả cho khách (gửi trước, vì đây là thư người dùng đang chờ)
    const provider = await sendEmail({
      fromName: "AIMIND",
      to: normalizedEmail,
      replyTo,
      subject: tieuDeEmailM01(archetypeKey, lang),
      html: createCustomerEmail(archetypeKey, archetypeName, appUrl, secondaryKey, countResult, ngayHen, lang),
      tag: "ket-qua-ban-do",
    });

    // 2. Thông báo cho Hanna (lỗi ở bước này không làm hỏng thư của khách)
    try {
      await sendEmail({
        fromName: "AIMIND",
        to: replyTo,
        subject: `[AIMIND] Khách mới: ${ARCHETYPE_LABELS[archetypeKey].name} — ${normalizedEmail}`,
        html: createHannaEmail(normalizedEmail, normalizedPhone, archetypeKey, `${ARCHETYPE_LABELS[archetypeKey].name}${lang === "en" ? " (bản tiếng Anh)" : ""}`, timestamp),
        tag: "thong-bao-noi-bo",
      });
    } catch {
      console.error("Internal notification email failed");
    }

    console.info(`Result email sent via ${provider}`);
    return NextResponse.json({ success: true, ngayHen }, { headers: noStoreHeaders });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Thông tin không hợp lệ" },
        { status: 400, headers: noStoreHeaders },
      );
    }

    console.error("Email send failed");
    return NextResponse.json(
      { error: "Lỗi gửi email" },
      { status: 500, headers: noStoreHeaders },
    );
  }
}
