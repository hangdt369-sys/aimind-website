// Chữ giao diện của trang Nhật ký quan sát mô thức, hai ngôn ngữ. Các câu gợi ý nằm ở practices.ts và practices-en.ts.
// Bản tiếng Anh là đề xuất 24/12/2026, chờ Hanna duyệt câu chữ.
import type { NgonNgu } from "@/data/ngon-ngu";

const vi = {
  buoi: { morning: "Buổi Sáng", pattern: "Quan Sát Mô Thức", evening: "Buổi Tối" },
  nhan: "Công cụ thực hành miễn phí",
  title: "Nhật Ký Quan Sát Mô Thức",
  moThuc: "Mô thức:",
  ngayThu: (n: number) => `Ngày ${n} của bạn`,
  lanTruoc: (ngay: string) => `Lần trước bạn viết vào ngày ${ngay}.`,
  batDau: "Bắt đầu bằng một câu thôi cũng được.",
  anHuongDan: "Ẩn hướng dẫn",
  xemHuongDan: "📖 Xem hướng dẫn sử dụng",
  huongDan: "📖 Hướng dẫn sử dụng",
  buoc: [
    { icon: "⏰", title: "Dùng 3 lần mỗi ngày", desc: "Buổi sáng (trước khi bắt đầu ngày), giữa ngày (quan sát mô thức), buổi tối (nhìn lại)." },
    { icon: "✍️", title: "Viết thật — không cần hoàn hảo", desc: "Không ai đọc câu trả lời của bạn. Viết những gì thực sự xuất hiện trong đầu — không phán xét, không chỉnh sửa." },
    { icon: "🔁", title: "Làm mỗi ngày trong 21 ngày", desc: "Thay đổi không đến từ hiểu biết — mà từ quan sát lặp đi lặp lại. 21 ngày để nhận ra khuôn mẫu rõ hơn." },
    { icon: "📌", title: "Không bắt buộc phải làm đủ", desc: "Nếu chỉ làm được buổi sáng — ổn. Điều quan trọng là nhất quán, không phải hoàn hảo." },
    { icon: "💾", title: "Lưu lại câu trả lời của bạn", desc: "Câu trả lời tự lưu trên máy này, không gửi đi đâu. Nếu đổi điện thoại hoặc xóa dữ liệu trình duyệt thì nhật ký sẽ mất, nên bạn có thể chép những dòng quan trọng sang ghi chú riêng." },
  ],
  oViet: "Viết câu trả lời của bạn ở đây...",
  tuLuu: "Câu trả lời tự lưu trên máy này, không gửi đi đâu. Ngày mai quay lại, bạn sẽ thấy ngày tiếp theo.",
  docLai: (n: number) => `Đọc lại những ngày trước (${n})`,
  hoiXoa: "Xóa hết nhật ký trên máy này?",
  xoa: "Xóa",
  giuLai: "Giữ lại",
  nutXoa: "Xóa nhật ký trên máy này",
  nhacNho: "Nhắc nhở",
  timHieu: "Muốn tìm hiểu thêm về mô thức của mình?",
  nutCuoi: { chu: "Đọc thêm trong thư viện", href: "/thu-vien" },
  dangTai: "Đang tải...",
};

const en: typeof vi = {
  buoi: { morning: "Morning", pattern: "Midday", evening: "Evening" },
  nhan: "Free practice tool",
  title: "Pattern Observation Journal",
  moThuc: "Pattern:",
  ngayThu: (n) => `Your day ${n}`,
  lanTruoc: (ngay) => `You last wrote on ${ngay}.`,
  batDau: "Starting with just one sentence is fine.",
  anHuongDan: "Hide the guide",
  xemHuongDan: "📖 How to use it",
  huongDan: "📖 How to use it",
  buoc: [
    { icon: "⏰", title: "Use it 3 times a day", desc: "In the morning (before the day starts), at midday (observing your pattern) and in the evening (looking back)." },
    { icon: "✍️", title: "Write what is true. It doesn't have to be perfect", desc: "Nobody reads your answers. Write what really comes to mind, without judging or editing." },
    { icon: "🔁", title: "Do it every day for 21 days", desc: "Change doesn't come from knowing. It comes from observing again and again. 21 days helps you see the pattern more clearly." },
    { icon: "📌", title: "You don't have to do it all", desc: "If you only manage the morning, that's fine. What matters is being consistent, not perfect." },
    { icon: "💾", title: "Keep your answers", desc: "Your answers are saved on this device and are not sent anywhere. If you change phones or clear your browser data, the journal will be lost, so you may want to copy important lines into your own notes." },
  ],
  oViet: "Write your answer here...",
  tuLuu: "Your answers are saved on this device and are not sent anywhere. Come back tomorrow and you'll see the next day.",
  docLai: (n) => `Read earlier days (${n})`,
  hoiXoa: "Delete the whole journal on this device?",
  xoa: "Delete",
  giuLai: "Keep it",
  nutXoa: "Delete the journal on this device",
  nhacNho: "Reminder",
  timHieu: "Want to see your map again?",
  nutCuoi: { chu: "Open the Inner Map", href: "/en/explore/inner-map" },
  dangTai: "Loading...",
};

export const THUC_HANH: Record<NgonNgu, typeof vi> = { vi, en };
