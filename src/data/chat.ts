// Chữ và các câu trả lời soạn sẵn của khung chat với AIMIND. Muốn thêm câu hỏi thì thêm một mục vào CAU_HOI.
// Khung chat không dùng AI: câu soạn sẵn hiện ngay, còn lời nhắn được gửi email tới AIMIND để người thật trả lời.

export type CauHoiChat = { hoi: string; dap: string; lienKet?: { href: string; ten: string } };

export const CAU_HOI: CauHoiChat[] = [
  {
    hoi: "AIMIND là gì?",
    dap: "AIMIND là nơi giúp bạn hiểu mình hơn, qua ba phần Thân, Tâm và Trí: bài khám phá, bài viết và những thực hành nhỏ.",
    lienKet: { href: "/ve-chung-toi/su-menh", ten: "Đọc về AIMIND" },
  },
  {
    hoi: "Nên bắt đầu từ đâu?",
    dap: "Bạn thử Bản đồ nội tâm nhé. Bài miễn phí, 12 câu, khoảng 5 phút. Kết quả là gợi ý để tự quan sát, không phải chẩn đoán.",
    lienKet: { href: "/kham-pha/ban-do-noi-tam", ten: "Mở Bản đồ nội tâm" },
  },
  {
    hoi: "Sản phẩm đã bán chưa?",
    dap: "AIMIND đang chọn mẫu cho bốn món: gua sha, con lăn massage, bàn chải khô và lược massage da đầu. Bạn xem trước từng món, thích món nào thì để lại lời nhắn.",
    lienKet: { href: "/than/cua-hang", ten: "Xem cửa hàng" },
  },
  {
    hoi: "Đặt hàng thế nào?",
    dap: "Bạn bấm Đặt hàng ở trang sản phẩm và để lại liên hệ. AIMIND gửi ảnh thật, giá và phí giao trước. Bạn đồng ý rồi mới thành đơn, lúc này chưa phải trả tiền.",
    lienKet: { href: "/than/cua-hang", ten: "Chọn sản phẩm" },
  },
  {
    hoi: "Da nhạy cảm có dùng được không?",
    dap: "Mỗi món có phần Lưu ý an toàn riêng. Nếu bạn đang mang thai, có bệnh ngoài da, bệnh về máu, tiểu đường hoặc dùng thuốc chống đông, hãy hỏi bác sĩ trước.",
    lienKet: { href: "/than/cua-hang", ten: "Xem lưu ý từng món" },
  },
  {
    hoi: "Chưa nhận được email kết quả?",
    dap: "Thư đôi khi nằm trong mục Quảng cáo hoặc Thư rác. Nếu vẫn không thấy, bạn nhắn cho AIMIND ở ô bên dưới nhé.",
  },
];

export const CHU_CHAT = {
  nut: "Chat với AIMIND",
  nutNgan: "Chat",
  tieuDe: "Chat với AIMIND",
  phuDe: "Lời nhắn của bạn có người thật đọc.",
  chao: "Chào bạn. Bạn muốn hỏi điều gì? Chọn một câu bên dưới, hoặc nhắn cho AIMIND.",
  chaoDat: (ten: string) =>
    `Bạn quan tâm ${ten}. AIMIND đang chọn mẫu nên chưa thu tiền. Bạn để lại liên hệ, khi có mẫu AIMIND gửi ảnh thật và giá để bạn quyết định.`,
  xemThem: "Xem câu hỏi khác",
  oNhan: "Lời nhắn",
  oNhanDat: "Số lượng, điều bạn muốn hỏi (không bắt buộc)",
  goiYNhan: "Viết cho AIMIND…",
  oTen: "Tên (không bắt buộc)",
  oLienHe: "Email hoặc số điện thoại",
  dongY: "Tôi đồng ý để AIMIND dùng thông tin này để trả lời tôi.",
  baoMat: "Chính sách bảo mật",
  gui: "Gửi cho AIMIND",
  guiDat: "Gửi yêu cầu đặt hàng",
  dangGui: "Đang gửi…",
  xong: "AIMIND đã nhận lời nhắn và sẽ trả lời qua liên hệ bạn để lại. Cảm ơn bạn.",
  chamSoc: "Nếu bạn đang thấy không an toàn, hãy gọi 115 hoặc tìm ngay một người thân ở gần. Bạn không cần đi qua chuyện này một mình.",
  khanCap: "Đây không phải kênh khẩn cấp. Khi nguy hiểm, hãy gọi 115.",
  dong: "Đóng khung chat",
  loi: {
    nhan: "Bạn viết giúp AIMIND một lời nhắn nhé.",
    lienHe: "Email hoặc số điện thoại chưa đúng, bạn xem lại giúp AIMIND.",
    dongY: "Bạn đánh dấu ô đồng ý để AIMIND được trả lời bạn.",
    nhieu: "Bạn gửi hơi nhiều, vui lòng thử lại sau ít phút.",
    chung: "Chưa gửi được. Bạn thử lại, hoặc viết tới aimind.hcm@gmail.com.",
  },
};
