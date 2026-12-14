import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getReplyTo, sendEmail } from "@/lib/email";
import { emailNhacM01 } from "@/lib/email-nhac";
import { NHAC_LAM_LAI_TEXT as T } from "@/data/nhac-lam-lai";
import { DA_GUI, datTrangThai, emailDenHen, kyEmail, ngayVN } from "@/lib/nhac-lam-lai";

// Cron mỗi sáng (vercel.json): gửi email nhắc làm lại Bản đồ nội tâm cho người đã hẹn hôm nay.
// Xét cả 2 ngày trước để không bỏ sót nếu cron lỡ một hôm. Mỗi email được đánh dấu "da-gui"
// TRƯỚC khi gửi, nên chạy lại cũng không gửi trùng.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET?.trim();
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!apiKey) return NextResponse.json({ error: "BREVO_API_KEY missing" }, { status: 503 });

  const appUrl = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "") || request.nextUrl.origin;
  const now = new Date();
  let sent = 0;
  let failed = 0;
  for (const back of [0, -1, -2]) {
    const ngay = ngayVN(now, back);
    const emails = await emailDenHen(apiKey, ngay);
    for (const email of emails) {
      if (!(await datTrangThai(apiKey, email, DA_GUI))) {
        failed++;
        continue;
      }
      const linkHuy = `${appUrl}/api/nhac-lam-lai/huy?e=${encodeURIComponent(email)}&t=${kyEmail(email, secret)}`;
      try {
        await sendEmail({
          fromName: "AIMIND",
          to: email,
          replyTo: getReplyTo(),
          subject: T.tieuDe,
          html: emailNhacM01(appUrl, linkHuy),
          tag: "nhac-lam-lai-m01",
        });
        sent++;
      } catch {
        failed++;
      }
    }
  }
  // Chỉ ghi số lượng, không ghi địa chỉ email vào log.
  console.info(`Nhắc làm lại M01: gửi ${sent}, lỗi ${failed}`);
  return NextResponse.json({ sent, failed }, { headers: { "Cache-Control": "no-store" } });
}
