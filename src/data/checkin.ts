// Chữ của ô "Cảm xúc hôm nay", hai ngôn ngữ. Bản tiếng Anh là đề xuất 24/12/2026, chờ Hanna duyệt.
// Trình duyệt luôn lưu nhãn tiếng Việt (EMOTIONS, LEVELS) làm mã, nên đổi ngôn ngữ vẫn đọc được ghi nhận cũ.
import type { NgonNgu } from "@/data/ngon-ngu";

export const EMOTIONS = ["Bình yên", "Vui", "Buồn", "Lo", "Tức giận", "Mơ hồ", "Khác"];
export const LEVELS = ["Nhẹ", "Vừa", "Mạnh"];

const NHAN_EN: Record<string, string> = {
  "Bình yên": "Calm", Vui: "Happy", Buồn: "Sad", Lo: "Worried", "Tức giận": "Angry", "Mơ hồ": "Unclear", Khác: "Other",
  Nhẹ: "Light", Vừa: "Medium", Mạnh: "Strong",
};

export function nhanCheckin(ma: string, lang: NgonNgu): string {
  return lang === "en" ? NHAN_EN[ma] ?? ma : ma;
}

export const CHECKIN = {
  vi: {
    gio: "vi-VN",
    eyebrow: "15–30 giây · không phải bài test",
    title: "Cảm xúc hôm nay",
    lead: "Dừng một chút để ghi nhận bạn đang thấy thế nào. Bạn tự chọn, không ai chấm điểm, và không cần làm bài nào trước.",
    daGhi: "Đã ghi nhận lúc",
    camOn: "Cảm ơn bạn đã dừng lại một chút.",
    xoa: "Xóa ghi nhận",
    ghiLai: "Ghi nhận lại",
    mo: "Ghi nhận cảm xúc hôm nay",
    hoiCamXuc: "Bạn đang thấy gì? (chọn một hoặc nhiều)",
    hoiMucDo: "Mức độ (không bắt buộc)",
    ghiChu: "Ghi chú (không bắt buộc)",
    luu: "Ghi nhận",
    boQua: "Bỏ qua",
    riengTu: "Chỉ giữ tạm trong trình duyệt của bạn ở phiên này, không gửi đi đâu và không dùng để suy ra điểm hay kết quả bài nào.",
  },
  en: {
    gio: "en-GB",
    eyebrow: "15–30 seconds · not a test",
    title: "How you feel today",
    lead: "Pause for a moment and note how you are feeling. You choose, nobody scores it, and there is nothing to do first.",
    daGhi: "Noted at",
    camOn: "Thank you for pausing a moment.",
    xoa: "Clear this note",
    ghiLai: "Note it again",
    mo: "Note how I feel today",
    hoiCamXuc: "What are you feeling? (choose one or more)",
    hoiMucDo: "How strong? (optional)",
    ghiChu: "Note (optional)",
    luu: "Save",
    boQua: "Skip",
    riengTu: "Kept only in your browser for this session. It is not sent anywhere or used to work out any score or result.",
  },
};
