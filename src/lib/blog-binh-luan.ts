// Bình luận và cảm xúc dưới bài Blog của Hanna.
// Dùng chung kho Upstash và công tắc với Khoảng trời chung (DEN_CHUNG_BAT=1, DEN_CHUNG_CHE_DO=tu-do):
// tắt công tắc đó thì bài vẫn đọc được, chỉ ẩn khung bình luận.
// Bình luận hiện ngay (giống phòng chat thử nghiệm Hằng chọn 20/12/2026) và giữ 3 chốt tự động:
// có từ ngữ khủng hoảng thì không đăng công khai, chặn số điện thoại/email/link, ai cũng báo cáo được (ẩn ngay).
// Không lưu email hay IP cùng bình luận.

export const BL_DAI_TOI_DA = 1000;
export const BL_TEN_TOI_DA = 30;
export const BL_GIU = 500;

export const CAM_XUC_BAI = ["Thấy mình trong đó", "Thương", "Bật cười", "Muốn nghĩ thêm"] as const;

export const KHOA_BL = (slug: string) => `blog:bl:${slug}`;
export const KHOA_BL_AN = (slug: string) => `blog:an:${slug}`;
export const KHOA_BL_CX = (slug: string) => `blog:cx:${slug}`;

export type BinhLuan = { id: string; t: number; ten: string; text: string; tl?: string };

export const slugHopLe = (s: unknown): s is string => typeof s === "string" && /^[a-z0-9-]{1,80}$/.test(s);

export function docBinhLuan(raw: unknown): BinhLuan | null {
  if (typeof raw !== "string") return null;
  try {
    const b = JSON.parse(raw) as BinhLuan;
    return b && typeof b.id === "string" && typeof b.text === "string" && typeof b.ten === "string" ? b : null;
  } catch {
    return null;
  }
}

/** Tên hiển thị: bỏ khoảng trắng thừa, rỗng thì là "Một bạn đọc". */
export function tenHienThi(raw: unknown): string {
  const s = typeof raw === "string" ? raw.normalize("NFC").replace(/\s+/g, " ").trim().slice(0, BL_TEN_TOI_DA) : "";
  return s || "Một bạn đọc";
}

/** Upstash trả HGETALL dạng mảng [trường, giá trị, ...] hoặc object; đổi thành mảng số lượt theo loại. */
export function demCamXuc(raw: unknown): number[] {
  const out = CAM_XUC_BAI.map(() => 0);
  const arr = Array.isArray(raw) ? (raw as string[]) : raw && typeof raw === "object" ? Object.entries(raw as Record<string, string>).flat() : [];
  for (let i = 0; i + 1 < arr.length; i += 2) {
    const k = Number(arr[i]);
    const n = Number(arr[i + 1]) || 0;
    if (k >= 0 && k < out.length && n > 0) out[k] = n;
  }
  return out;
}
