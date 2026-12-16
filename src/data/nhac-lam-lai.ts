// Lời nhắc làm lại Bản đồ nội tâm sau 30 ngày (chị Hằng duyệt 14/12/2026: "30 ngày làm lại và có email nhắc lịch").
// Mọi chữ khách đọc đặt ở đây để sau này dịch được. Chữ email nhắc và nhãn ô đánh dấu: NHÁP của Claude, chờ chị Hằng duyệt.

/** Số ngày hẹn làm lại Bản đồ nội tâm (M01). Hai bài đo "7 ngày gần đây" (M02, M03) vẫn hẹn 7 ngày. */
export const M01_NGAY_LAM_LAI = 30;

export const NHAC_LAM_LAI_TEXT = {
  /** Ô đánh dấu trong popup email. Mặc định không đánh dấu: người dùng phải tự chọn. */
  oDanhDau: "Nhắc mình làm lại sau 30 ngày (một email duy nhất)",
  oDanhDauGhiChu: "Không đánh dấu thì AIMIND không lưu email của bạn sau khi gửi kết quả.",
  /** Dòng trong email kết quả khi người dùng đã chọn nhận lời nhắc. */
  daHen: "Bạn đã chọn nhận lời nhắc: AIMIND sẽ gửi một email vào ngày này.",
  /** Email nhắc. */
  tieuDe: "30 ngày rồi, mời bạn ghé lại Bản đồ nội tâm",
  xemTruoc: "Một tháng trôi qua. Mình thử nhìn lại xem điều gì đã đổi khác nhé.",
  chao: "Chào bạn,",
  than: [
    "Đúng 30 ngày trước, bạn đã làm Bản đồ nội tâm và nhờ AIMIND nhắc hôm nay.",
    "Một tháng đủ dài để vài điều nhỏ đổi khác: một thói quen mới, một cuộc trò chuyện, hay đơn giản là bạn để ý đến mình nhiều hơn. Làm lại 12 câu (khoảng 5 phút) để xem bản đồ của bạn bây giờ trông thế nào.",
    "Nếu bạn làm lại trên cùng trình duyệt lần trước, trang kết quả sẽ đặt lần trước và lần này cạnh nhau.",
  ],
  nut: "Làm lại Bản đồ nội tâm →",
  ghiChu: "Kết quả mới không phải điểm số để so hơn thua. Nó chỉ là một lần nhìn lại.",
  chiMotLan: "Đây là email nhắc duy nhất bạn đã yêu cầu. AIMIND không gửi thêm và đã xóa ngày hẹn này.",
  /** Trang tắt lời nhắc. */
  huy: {
    tieuDe: "Tắt lời nhắc làm lại",
    hoi: "Bạn muốn AIMIND không gửi email nhắc làm lại Bản đồ nội tâm nữa?",
    nut: "Tắt lời nhắc",
    xong: "Đã tắt. AIMIND sẽ không gửi email nhắc này nữa.",
    loi: "Link này không còn hợp lệ. Nếu cần hỗ trợ, bạn trả lời email nhắc hoặc viết cho aimind.hcm@gmail.com.",
    veTrangChu: "Về trang chủ AIMIND",
  },
  linkHuy: "Không muốn nhận lời nhắc này? Tắt lời nhắc",
};
