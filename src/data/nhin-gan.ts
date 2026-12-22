// Khối "Nhìn gần hơn" ở phần đầu trang kết quả cả 6 bài (đề xuất 22/12, chờ chị Hằng duyệt).
// Đưa lên phần thấy ngay ba điều vốn đã có trong "Đọc thêm": điểm mạnh, điều có thể chưa để ý, hướng phát triển.
// Câu chữ của từng kết quả giữ nguyên bản đã có; ở đây chỉ có nhãn chung. Mọi chữ cho khách đặt ở đây để sau này dịch được.

export const NHIN_GAN = {
  tieuDe: "Nhìn gần hơn",
  manh: "Điểm mạnh bạn có thể dựa vào",
  chuaThay: "Điều có thể bạn chưa để ý",
  phatTrien: "Hướng bạn có thể phát triển",
  matTrai: "Mặt trái của điểm mạnh",
  hoi: "Những điều trên có đúng với bạn không?",
  chon: [
    { key: "dung", label: "Đúng" },
    { key: "chua_dung", label: "Chưa đúng" },
    { key: "khong_chac", label: "Không chắc" },
  ],
  camOn: "Cảm ơn bạn. Câu trả lời này giúp AIMIND viết kết quả sát hơn, và chỉ giữ trên máy của bạn.",
} as const;

/** Câu hẹn làm lại riêng cho bài đo điều ít đổi trong vài ngày (đề xuất 22/12). */
export const HEN_LAM_LAI = {
  M04: "Tính cách thường khá ổn định. Làm lại sau 30 ngày để xem bạn tự thấy mình có gì khác.",
  M05: "Điều mình coi trọng đổi theo giai đoạn sống. Làm lại sau 30 ngày để xem la bàn còn chỉ cùng hướng không.",
} as const;

/** Bản đồ nội tâm: khi hai xu hướng trở lên bằng điểm nhau (đề xuất 22/12). */
export const M01_NGANG_NHAU = {
  nhan: (n: number) => `${n === 2 ? "Hai" : n === 3 ? "Ba" : String(n)} xu hướng đang ngang nhau`,
  ghiChu: (ten: string, batDau: string) =>
    `${ten} đang ngang nhau trong câu trả lời của bạn, nên chưa có xu hướng nào nổi bật hơn. AIMIND gợi ý bắt đầu quan sát từ ${batDau}; bạn có thể đọc từng xu hướng ở phần Đọc thêm.`,
};
