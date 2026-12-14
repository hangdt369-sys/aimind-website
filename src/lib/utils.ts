// ─── Utilities ──────────────────────────────────────────────────────────────

/**
 * Merge class names — simple version without clsx dependency
 * Filters out falsy values and joins with space
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Cách gọi tên xu hướng (bản 12 câu, chị Hằng duyệt 14/12/2026):
 * - "mot": xu hướng cao nhất hơn xu hướng thứ hai từ 2 điểm trở lên → gọi tên một xu hướng.
 * - "song-song": hai xu hướng cao nhất cách nhau 0–1 điểm → "Hai xu hướng đang song song".
 * - "nhieu": từ ba xu hướng trở lên cách xu hướng cao nhất không quá 1 điểm.
 * Khi hòa điểm, thứ tự giữa các xu hướng bằng điểm được xếp ngẫu nhiên một lần
 * lúc làm xong bài (rồi lưu lại), không theo thứ tự viết trong code.
 */
export type ResultStatus = "mot" | "song-song" | "nhieu";

export interface ResultSummary<K extends string = string> {
  status: ResultStatus;
  /** Các xu hướng được gọi tên, cao trước thấp sau. */
  top: K[];
}

/** Gom các xu hướng sát nhau với xu hướng cao nhất (cách không quá 1 điểm). */
export function summarizeScores<K extends string>(
  scores: Record<K, number>,
  random: () => number = Math.random
): ResultSummary<K> {
  // Trộn trước rồi mới xếp theo điểm, để hòa điểm không theo thứ tự trong code.
  const keys = Object.keys(scores) as K[];
  for (let i = keys.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [keys[i], keys[j]] = [keys[j], keys[i]];
  }
  const sorted = keys.sort((a, b) => scores[b] - scores[a]);
  const best = scores[sorted[0]];
  const close = sorted.filter((k) => scores[k] >= best - 1);

  if (close.length === 1) return { status: "mot", top: [sorted[0]] };
  if (close.length === 2) return { status: "song-song", top: close };
  return { status: "nhieu", top: close };
}

/** Kiểm lại một kết quả đã lưu: nhóm được gọi tên phải khớp với điểm. */
export function isConsistentSummary<K extends string>(
  scores: Record<K, number>,
  summary: { status?: unknown; top?: unknown }
): boolean {
  if (!Array.isArray(summary.top)) return false;
  const expected = summarizeScores(scores);
  const top = summary.top as K[];
  if (summary.status !== expected.status || top.length !== expected.top.length) return false;
  if (!top.every((k) => expected.top.includes(k))) return false;
  return top.every((k, i) => i === 0 || scores[top[i - 1]] >= scores[k]);
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Generate a simple ID for test sessions (client-side)
 */
export function generateSessionId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Lưu kết quả trên máy người dùng (chị Hằng duyệt 14/12): sessionStorage cho tab đang mở
 * và localStorage để mở tab mới hay quay lại hôm sau vẫn nhận ra. Không gửi đi đâu.
 */
export function storeTestResult(result: object): void {
  if (typeof window === "undefined") return;
  const raw = JSON.stringify(result);
  try {
    sessionStorage.setItem("aimind_test_result", raw);
  } catch {}
  try {
    localStorage.setItem("aimind_test_result", raw);
  } catch {}
}

/**
 * Retrieve test result from sessionStorage
 */
export function getStoredTestResult<T>(): T | null {
  if (typeof window === "undefined") return null;
  try {
    let raw: string | null = null;
    try {
      raw = sessionStorage.getItem("aimind_test_result");
    } catch {}
    if (!raw) raw = localStorage.getItem("aimind_test_result");
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
