import { createHmac, timingSafeEqual } from "node:crypto";
import type { NgonNgu } from "@/data/ngon-ngu";

// Lời nhắc làm lại Bản đồ nội tâm sau 30 ngày.
// Cách làm: khi người dùng đánh dấu ô nhắc, lưu email vào danh bạ Brevo (không vào danh sách bản tin nào)
// với thuộc tính AIMIND_NHAC_M01 = ngày hẹn theo giờ Việt Nam (YYYY-MM-DD). Mỗi sáng, cron của Vercel gọi
// /api/nhac-lam-lai: tìm các email có ngày hẹn là hôm nay (hoặc 2 ngày trước, phòng khi cron lỡ một hôm),
// đánh dấu "da-gui" rồi gửi một email nhắc. Không lưu tên, kết quả hay câu trả lời.
// Brevo chỉ hẹn giờ gửi được tối đa 72 giờ, nên không dùng scheduledAt cho việc này.
// Env: BREVO_API_KEY, CRON_SECRET (chỉ đặt ở dự án Vercel phục vụ aimind.com.vn; thiếu thì cron không chạy).

export const NHAC_ATTR = "AIMIND_NHAC_M01";
export const DA_GUI = "da-gui";
export const DA_TAT = "da-tat";
const BREVO = "https://api.brevo.com/v3";
const VN_OFFSET_MS = 7 * 3600_000;

/** Ngày theo giờ Việt Nam, dạng YYYY-MM-DD, cộng thêm `days` ngày. */
export function ngayVN(now: Date, days = 0): string {
  return new Date(now.getTime() + VN_OFFSET_MS + days * 86_400_000).toISOString().slice(0, 10);
}

/**
 * Giá trị lưu cho ngày hẹn: tiếng Việt là "YYYY-MM-DD" như trước, tiếng Anh thêm đuôi "-en"
 * để email nhắc gửi đúng ngôn ngữ người đó đã dùng.
 */
export function giaTriHen(ngay: string, lang: NgonNgu): string {
  return lang === "en" ? `${ngay}-en` : ngay;
}

/** Mã ký cho link tắt lời nhắc: chỉ ai có email nhắc mới tắt được lời nhắc của email đó. */
export function kyEmail(email: string, secret: string): string {
  return createHmac("sha256", secret).update(`nhac-m01:${email.trim().toLowerCase()}`).digest("base64url").slice(0, 32);
}

export function kiemChuKy(email: string, token: string, secret: string): boolean {
  const expected = Buffer.from(kyEmail(email, secret));
  const got = Buffer.from(String(token));
  return expected.length === got.length && timingSafeEqual(expected, got);
}

function headers(apiKey: string) {
  return { "api-key": apiKey, "content-type": "application/json", accept: "application/json" };
}

let attrReady = false;

/** Tạo thuộc tính văn bản AIMIND_NHAC_M01 trong Brevo nếu chưa có (lỗi "đã có" thì bỏ qua). */
async function damBaoThuocTinh(apiKey: string): Promise<void> {
  if (attrReady) return;
  const res = await fetch(`${BREVO}/contacts/attributes/normal/${NHAC_ATTR}`, {
    method: "POST",
    headers: headers(apiKey),
    body: JSON.stringify({ type: "text" }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  if (res.ok || res.status === 400) attrReady = true;
}

/** Lưu (hoặc cập nhật) ngày hẹn cho một email. Không thêm vào danh sách nào. */
export async function henNhac(apiKey: string, email: string, ngay: string): Promise<void> {
  await damBaoThuocTinh(apiKey);
  const res = await fetch(`${BREVO}/contacts`, {
    method: "POST",
    headers: headers(apiKey),
    body: JSON.stringify({ email: email.trim().toLowerCase(), attributes: { [NHAC_ATTR]: ngay }, updateEnabled: true }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Brevo contacts ${res.status}`);
}

/** Đổi giá trị ngày hẹn (dùng để đánh dấu đã gửi hoặc đã tắt). */
export async function datTrangThai(apiKey: string, email: string, value: string): Promise<boolean> {
  const res = await fetch(`${BREVO}/contacts/${encodeURIComponent(email.trim().toLowerCase())}`, {
    method: "PUT",
    headers: headers(apiKey),
    body: JSON.stringify({ attributes: { [NHAC_ATTR]: value } }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });
  return res.ok || res.status === 204;
}

/** Các email có ngày hẹn đúng `ngay`. */
export async function emailDenHen(apiKey: string, ngay: string): Promise<string[]> {
  const out: string[] = [];
  const limit = 500;
  for (let offset = 0; offset < 20_000; offset += limit) {
    const q = new URLSearchParams({ limit: String(limit), offset: String(offset), filter: `equals(${NHAC_ATTR},"${ngay}")` });
    const res = await fetch(`${BREVO}/contacts?${q}`, { headers: headers(apiKey), signal: AbortSignal.timeout(15_000), cache: "no-store" });
    if (!res.ok) throw new Error(`Brevo get contacts ${res.status}`);
    const data = (await res.json()) as { contacts?: { email?: string; attributes?: Record<string, unknown> }[] };
    const page = data.contacts ?? [];
    for (const c of page) {
      // Kiểm lại giá trị phòng khi bộ lọc của Brevo khớp lỏng hơn mong đợi.
      if (c.email && c.attributes?.[NHAC_ATTR] === ngay) out.push(c.email);
    }
    if (page.length < limit) break;
  }
  return out;
}
