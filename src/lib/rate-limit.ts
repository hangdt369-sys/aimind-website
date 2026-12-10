// Giới hạn số lần gọi API theo khoá (IP, email…), lưu trong bộ nhớ của máy chủ.
// Đây là lớp chặn "cố gắng hết sức": Vercel có thể chạy nhiều bản máy chủ song song
// và khởi động lại bất cứ lúc nào, nên con số chỉ đúng trong từng bản. Đủ để chặn
// một người bấm liên tục hoặc một script đơn giản; muốn chặn chắc hơn cần kho dùng chung.

type Bucket = { hits: number[] };

const buckets = new Map<string, Bucket>();
const MAX_KEYS = 5000;

export function isRateLimited(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const bucket = buckets.get(key) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);
  if (bucket.hits.length >= limit) {
    buckets.set(key, bucket);
    return true;
  }
  bucket.hits.push(now);
  buckets.set(key, bucket);
  if (buckets.size > MAX_KEYS) {
    // Bỏ khoá cũ nhất để bộ nhớ không phình mãi.
    const oldest = buckets.keys().next().value;
    if (oldest !== undefined) buckets.delete(oldest);
  }
  return false;
}

export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip")?.trim() || "unknown";
}

// Chỉ nhận yêu cầu gửi từ chính trang web (trình duyệt luôn gửi Origin với fetch POST).
export function isSameOrigin(headers: Headers, requestHost: string): boolean {
  const origin = headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === requestHost;
  } catch {
    return false;
  }
}
