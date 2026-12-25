// Lời nhắn từ khung chat và yêu cầu đặt hàng. Trang web không lưu lại, chỉ chuyển thành email tới AIMIND.
// Hỏi chuyện chỉ cần email, số điện thoại tùy khách (Hằng, 25/12/2026). Đặt hàng thì cần cả hai, thêm họ tên và địa chỉ.

export type LoiNhan = {
  ten: string;
  dienThoai: string;
  email: string;
  diaChi: string;
  nhan: string;
  sanPham: string | null;
  soLuong: number;
};
export type LoiNhap = "nhan" | "ten" | "dienThoai" | "email" | "diaChi" | "dongY";

export const NHAN_TOI_DA = 1000;
export const SO_LUONG_TOI_DA = 20;

const EMAIL = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export function laEmailHopLe(s: string): boolean {
  return s.length <= 254 && EMAIL.test(s);
}

/** Số Việt Nam 10 số (0… hoặc +84…), hoặc số nước ngoài viết đủ dấu +. */
export function laDienThoaiHopLe(s: string): boolean {
  const so = s.replace(/[\s.\-()]/g, "");
  return /^(0|84)\d{9}$/.test(so) || /^\+[1-9]\d{8,14}$/.test(so);
}

/** Kiểm lời nhắn, dùng chung cho trình duyệt và máy chủ. `sanPhamHopLe` là danh sách slug đang có. Trả về mọi ô còn sai. */
export function kiemLoiNhan(raw: unknown, sanPhamHopLe: readonly string[]): { ok: true; tin: LoiNhan } | { ok: false; loi: LoiNhap[] } {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const chu = (k: string) => (typeof o[k] === "string" ? (o[k] as string).normalize("NFC").trim() : "");
  const motDong = (k: string, max: number) => chu(k).replace(/\s+/g, " ").slice(0, max);
  const sanPham = sanPhamHopLe.includes(chu("sanPham")) ? chu("sanPham") : null;
  const soLuong = Math.min(Math.max(Math.trunc(Number(o.soLuong)) || 1, 1), SO_LUONG_TOI_DA);
  const tin: LoiNhan = {
    ten: motDong("ten", 80),
    dienThoai: chu("dienThoai"),
    email: chu("email"),
    diaChi: motDong("diaChi", 300),
    nhan: chu("nhan").slice(0, NHAN_TOI_DA),
    sanPham,
    soLuong,
  };
  const loi: LoiNhap[] = [];
  if (!sanPham && !tin.nhan) loi.push("nhan");
  if (sanPham && !tin.ten) loi.push("ten");
  if ((sanPham || tin.dienThoai) && !laDienThoaiHopLe(tin.dienThoai)) loi.push("dienThoai");
  if (!laEmailHopLe(tin.email)) loi.push("email");
  if (sanPham && !tin.diaChi) loi.push("diaChi");
  if (o.dongY !== true) loi.push("dongY");
  return loi.length ? { ok: false, loi } : { ok: true, tin };
}
