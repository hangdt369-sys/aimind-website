// Khi nào popup "Chưa biết bắt đầu từ đâu?" được phép hiện.
// Ý chính: chỉ mời khi khách có vẻ đang lưỡng lự. Khách đang đọc, đang gõ hay đã tự tìm được đường thì để yên.

/** Khách đã ở trên web ít nhất chừng này rồi mới mời (Hằng chọn 10 giây, 25/12/2026). */
export const O_LAI_TOI_THIEU_MS = 10_000;
/** Và đã ngừng cuộn, bấm, gõ chừng này. Di chuột không tính, vì tay đặt trên chuột luôn nhúc nhích. */
export const NGUNG_THAO_TAC_MS = 4_000;
/** Khách bấm tắt thì nghỉ 7 ngày; khách đã mở chat thì nghỉ 30 ngày. */
export const NGHI_KHI_TAT_MS = 7 * 24 * 60 * 60 * 1000;
export const NGHI_KHI_DA_CHAT_MS = 30 * 24 * 60 * 60 * 1000;

/** Chỉ mời ở những trang để chọn đường đi. Trang bài viết thì khách dừng lại là đang đọc. */
const TRANG_MOI = new Set(["/", "/kham-pha", "/thu-vien", "/than", "/tam", "/tri", "/ve-chung-toi/su-menh", "/ve-chung-toi/phuong-phap"]);

export const laTrangMoi = (pathname: string): boolean => TRANG_MOI.has(pathname);

/** Đã vào một bài khám phá, một bài viết hay vũ trụ thì khách đã biết đường, lần ghé này không mời nữa. */
export const daBietDuong = (pathname: string): boolean =>
  /^\/(kham-pha|kien-thuc\/bai-viet|than\/cham-soc|blog|thuc-hanh|vu-tru)\/[^/]/.test(pathname) || pathname === "/thuc-hanh" || pathname === "/lien-he";

export type TinhTrang = { pathname: string; bayGio: number; vaoLuc: number; thaoTacCuoi: number; nghiToi: number; daMoi: boolean; dangBan: boolean };

export function nenMoi(t: TinhTrang): boolean {
  return (
    laTrangMoi(t.pathname) &&
    !t.daMoi &&
    !t.dangBan &&
    t.bayGio >= t.nghiToi &&
    t.bayGio - t.vaoLuc >= O_LAI_TOI_THIEU_MS &&
    t.bayGio - t.thaoTacCuoi >= NGUNG_THAO_TAC_MS
  );
}
