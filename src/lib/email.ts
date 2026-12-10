import nodemailer from "nodemailer";

// ─── Gửi email: Brevo API trước, Gmail SMTP làm dự phòng ─────────────────────
// Env trên Vercel:
//   BREVO_API_KEY      = khóa API Brevo (tên khóa: aimind-website)
//   EMAIL_FROM         = (tùy chọn) địa chỉ gửi, mặc định hello@aimind.com.vn
//   EMAIL_REPLY_TO     = (tùy chọn) địa chỉ nhận trả lời, mặc định aimind.hcm@gmail.com
//   GMAIL_USER / GMAIL_PASS = dự phòng khi chưa có Brevo hoặc Brevo lỗi

export type OutgoingEmail = {
  to: string;
  subject: string;
  html: string;
  fromName: string;
  replyTo?: string;
  tag?: string;
};

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";
const DEFAULT_FROM = "hello@aimind.com.vn";
const DEFAULT_REPLY_TO = "aimind.hcm@gmail.com";

export function htmlToText(html: string): string {
  return html
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, "$2: $1")
    .replace(/<li[^>]*>/gi, "- ")
    .replace(/<(br|\/p|\/div|\/h[1-6]|\/li|\/tr)[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n\n")
    .trim();
}

export function getReplyTo(): string {
  return process.env.EMAIL_REPLY_TO?.trim() || DEFAULT_REPLY_TO;
}

export function isEmailConfigured(): boolean {
  return Boolean(
    process.env.BREVO_API_KEY?.trim() ||
      (process.env.GMAIL_USER && process.env.GMAIL_PASS),
  );
}

async function sendWithBrevo(apiKey: string, mail: OutgoingEmail): Promise<void> {
  const from = process.env.EMAIL_FROM?.trim() || DEFAULT_FROM;
  const replyTo = mail.replyTo || getReplyTo();
  const response = await fetch(BREVO_ENDPOINT, {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: mail.fromName, email: from },
      to: [{ email: mail.to }],
      replyTo: { email: replyTo },
      subject: mail.subject,
      htmlContent: mail.html,
      textContent: htmlToText(mail.html),
      ...(mail.tag ? { tags: [mail.tag] } : {}),
    }),
    signal: AbortSignal.timeout(15_000),
    cache: "no-store",
  });

  if (!response.ok) {
    // Không ghi nội dung thư hay địa chỉ người nhận vào log.
    const detail = await response.text().catch(() => "");
    throw new Error(`Brevo ${response.status}: ${detail.slice(0, 200)}`);
  }
}

let gmailTransport: nodemailer.Transporter | null = null;

async function sendWithGmail(mail: OutgoingEmail): Promise<void> {
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_PASS;
  if (!gmailUser || !gmailPass) throw new Error("Gmail not configured");

  if (!gmailTransport) {
    gmailTransport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: gmailPass.replace(/\s/g, "") },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
  }

  await gmailTransport.sendMail({
    from: `"${mail.fromName}" <${gmailUser}>`,
    to: mail.to,
    replyTo: mail.replyTo || gmailUser,
    subject: mail.subject,
    html: mail.html,
    text: htmlToText(mail.html),
  });
}

/** Gửi qua Brevo nếu có BREVO_API_KEY; nếu Brevo lỗi hoặc chưa cấu hình thì dùng Gmail. */
export async function sendEmail(mail: OutgoingEmail): Promise<"brevo" | "gmail"> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (apiKey) {
    try {
      await sendWithBrevo(apiKey, mail);
      return "brevo";
    } catch (error) {
      console.error("Brevo send failed, falling back to Gmail:", (error as Error).message);
      if (!(process.env.GMAIL_USER && process.env.GMAIL_PASS)) throw error;
    }
  }
  await sendWithGmail(mail);
  return "gmail";
}

// ─── Danh sách nhận thư (Pha 2) ──────────────────────────────────────────────
// Env: BREVO_LIST_ID = số ID của danh sách "AIMIND - Thư chào mừng" trong Brevo.
// Chỉ lưu địa chỉ email vào danh sách, không lưu mô thức, điểm hay số điện thoại.

export async function addContactToList(email: string): Promise<boolean> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const listId = Number(process.env.BREVO_LIST_ID);
  if (!apiKey || !Number.isInteger(listId) || listId <= 0) {
    console.warn("BREVO_API_KEY / BREVO_LIST_ID chưa được cấu hình, bỏ qua bước thêm vào danh sách");
    return false;
  }

  const response = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({ email, listIds: [listId], updateEnabled: true }),
    signal: AbortSignal.timeout(15_000),
    cache: "no-store",
  });

  // 201: tạo mới; 204: đã có liên hệ, cập nhật thêm danh sách.
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    console.error(`Brevo contact add failed ${response.status}: ${detail.slice(0, 200)}`);
    return false;
  }
  return true;
}
