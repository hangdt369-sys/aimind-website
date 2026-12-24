// Lời nhắn từ khung chat và yêu cầu đặt hàng. Trang web không lưu lại, chỉ chuyển thành email tới AIMIND.

export type LoiNhan = { ten: string; lienHe: string; laEmail: boolean; nhan: string; sanPham: string | null };
export type LoiNhap = "nhan" | "lienHe" | "dongY";

export const NHAN_TOI_DA = 1000;

const EMAIL = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export function laEmailHopLe(s: string): boolean {
  return s.length <= 254 && EMAIL.test(s);
}

export function laDienThoaiHopLe(s: string): boolean {
  const so = s.replace(/[\s.\-()]/g, "");
  return /^\+?\d{9,12}$/.test(so);
}

/** Kiểm lời nhắn, dùng chung cho trình duyệt và máy chủ. `sanPhamHopLe` là danh sách slug đang có. */
export function kiemLoiNhan(raw: unknown, sanPhamHopLe: readonly string[]): { ok: true; tin: LoiNhan } | { ok: false; loi: LoiNhap } {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const chu = (k: string) => (typeof o[k] === "string" ? (o[k] as string).normalize("NFC").trim() : "");
  const sanPham = sanPhamHopLe.includes(chu("sanPham")) ? chu("sanPham") : null;
  const nhan = chu("nhan").slice(0, NHAN_TOI_DA);
  const lienHe = chu("lienHe");
  if (!nhan && !sanPham) return { ok: false, loi: "nhan" };
  const laEmail = laEmailHopLe(lienHe);
  if (!laEmail && !laDienThoaiHopLe(lienHe)) return { ok: false, loi: "lienHe" };
  if (o.dongY !== true) return { ok: false, loi: "dongY" };
  // Tên đi vào tiêu đề email nên bỏ xuống dòng.
  return { ok: true, tin: { ten: chu("ten").replace(/\s+/g, " ").slice(0, 80), lienHe, laEmail, nhan, sanPham } };
}
