import type { NgonNgu } from "@/data/ngon-ngu";
import { ngayEn } from "@/lib/ngay";

// Lưu kết quả trên máy người dùng và giữ lại lần làm trước để so "lần trước và lần này".
// Không gửi đi đâu. Chị Hằng duyệt 14/12.

type CoNgay = { answeredAt?: unknown; [k: string]: unknown };

/** Lưu kết quả mới vào sessionStorage + localStorage; bản cũ (khác lần làm) chuyển sang key + "_truoc". */
export function luuKetQua(key: string, result: CoNgay): void {
  if (typeof window === "undefined") return;
  const raw = JSON.stringify(result);
  try {
    const old = localStorage.getItem(key);
    if (old) {
      const parsed = JSON.parse(old) as CoNgay;
      if (parsed && parsed.answeredAt !== result.answeredAt) localStorage.setItem(`${key}_truoc`, old);
    }
  } catch {}
  try {
    sessionStorage.setItem(key, raw);
  } catch {}
  try {
    localStorage.setItem(key, raw);
  } catch {}
}

/** Lần làm trước (nếu có) của bài này trên máy. */
export function docLanTruoc<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(`${key}_truoc`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

/** "14/12/2026" từ chuỗi ngày ISO; tiếng Anh: "14 Dec 2026". */
export function ngayNgan(iso: string, lang: NgonNgu = "vi"): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  if (lang === "en") return ngayEn(d.getFullYear(), d.getMonth() + 1, d.getDate());
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}
