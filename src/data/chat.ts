// Chữ và các câu trả lời soạn sẵn của khung chat với AIMIND. Muốn thêm câu hỏi thì thêm một mục vào CAU_HOI.
// Khung chat không dùng AI: câu soạn sẵn hiện ngay, còn lời nhắn được gửi email tới AIMIND để người thật trả lời.
//
// Cách làm học từ: Nielsen Norman Group (chào rồi hỏi giúp gì, nói trước thời gian chờ, không bắt khách gõ lại,
// gửi bản xác nhận), Zappos (người thật, không ép mua), Intercom (ghi thời gian trả lời ngay đầu khung),
// Ritz-Carlton (gọi tên khách khi chào tạm biệt), Baymard (không tự bật lên làm phiền).

export type CauHoiChat = { hoi: string; dap: string; lienKet?: { href: string; ten: string } };

/** Lời hứa về thời gian trả lời. Đổi ở đây thì mọi chỗ trong khung chat và email đổi theo. */
export const THOI_GIAN_TRA_LOI = "trong 24 giờ";

export const CAU_HOI: CauHoiChat[] = [
  {
    hoi: "Tôi nên chọn món nào?",
    dap: "Quai hàm hay căng thì hợp gua sha. Mới bắt đầu, muốn món dễ dùng thì chọn con lăn. Muốn da mịn, người ấm lên trước khi tắm thì bàn chải khô. Muốn thư giãn trước khi ngủ thì lược massage da đầu. Bạn kể thêm nhu cầu, AIMIND gợi ý kỹ hơn.",
    lienKet: { href: "/than/cua-hang", ten: "Xem bốn sản phẩm" },
  },
  {
    hoi: "Đặt hàng thế nào?",
    dap: "Bạn mở trang sản phẩm và bấm Đặt hàng. AIMIND liên hệ để xác nhận mẫu, giá và phí giao. Bạn đồng ý rồi mới thanh toán.",
    lienKet: { href: "/than/cua-hang", ten: "Chọn sản phẩm" },
  },
  {
    hoi: "Phí giao và bao lâu nhận được?",
    dap: "Tùy địa chỉ của bạn. AIMIND báo phí giao và ngày nhận dự kiến khi xác nhận đơn, trước khi bạn thanh toán.",
  },
  {
    hoi: "Hàng lỗi thì đổi thế nào?",
    dap: "Hàng lỗi, vỡ hoặc giao nhầm, bạn nhắn AIMIND kèm số điện thoại đã đặt. AIMIND kiểm tra và đổi cho bạn.",
  },
  {
    hoi: "Da nhạy cảm có dùng được không?",
    dap: "Da nhạy cảm nên bắt đầu thật nhẹ, thử trên một vùng nhỏ trước. Với bàn chải khô, bạn dùng khăn mềm sẽ êm hơn. Nếu đang mang thai hoặc điều trị bệnh, bạn hỏi bác sĩ một câu trước nhé.",
    lienKet: { href: "/than/cua-hang", ten: "Xem lưu ý từng món" },
  },
  {
    hoi: "Bản đồ nội tâm là gì?",
    dap: "Là bài khám phá miễn phí, 12 câu, khoảng 5 phút. Kết quả gợi ý những xu hướng của bạn để tự quan sát, không phải chẩn đoán.",
    lienKet: { href: "/kham-pha/ban-do-noi-tam", ten: "Làm bài" },
  },
  {
    hoi: "Chưa nhận được email kết quả?",
    dap: "Thư đôi khi nằm trong mục Quảng cáo hoặc Thư rác. Nếu vẫn không thấy, bạn nhắn AIMIND ngay ở đây nhé.",
  },
];

export const CHU_CHAT = {
  nut: "Chat với AIMIND",
  nutNgan: "Chat",
  tieuDe: "AIMIND",
  phuDe: `Người thật trả lời, thường ${THOI_GIAN_TRA_LOI}`,
  chao: "Xin chào! AIMIND có thể giúp gì cho bạn hôm nay?",
  chaoDat: (ten: string) => `Cảm ơn bạn đã chọn ${ten}. Bạn điền giúp thông tin nhận hàng nhé.`,
  xinLienHe: "Cảm ơn bạn, AIMIND nhận được câu hỏi rồi. Bạn để lại số điện thoại và email để AIMIND trả lời, kể cả khi bạn đã đóng trang này.",
  goiYNhan: "Nhập tin nhắn…",
  guiTin: "Gửi tin nhắn",
  form: {
    soLuong: "Số lượng",
    ten: "Họ và tên",
    dienThoai: "Số điện thoại",
    email: "Email",
    diaChi: "Địa chỉ nhận hàng",
    diaChiHoi: "Địa chỉ",
    goiYDiaChi: "Số nhà, đường, phường, tỉnh",
    ghiChu: "Ghi chú",
    tuyChon: "không bắt buộc",
    dongY: "Tôi đồng ý để AIMIND dùng thông tin này để liên hệ và phục vụ yêu cầu của tôi.",
    baoMat: "Chính sách bảo mật",
    gui: "Gửi cho AIMIND",
    guiDat: "Đặt hàng",
    dangGui: "Đang gửi…",
    camKet: `AIMIND liên hệ ${THOI_GIAN_TRA_LOI}. Thông tin của bạn được giữ riêng tư.`,
    camKetDat: `AIMIND liên hệ xác nhận ${THOI_GIAN_TRA_LOI}. Bạn chưa phải thanh toán bây giờ.`,
    boDat: "Tôi muốn hỏi trước",
  },
  xong: (ten: string, dienThoai: string) =>
    `Cảm ơn ${ten || "bạn"}. AIMIND sẽ liên hệ qua số ${dienThoai} hoặc email ${THOI_GIAN_TRA_LOI}.`,
  xongDat: (ten: string, dienThoai: string) =>
    `Cảm ơn ${ten || "bạn"}, AIMIND đã nhận yêu cầu đặt hàng. AIMIND sẽ gọi số ${dienThoai} ${THOI_GIAN_TRA_LOI} để xác nhận mẫu, giá và phí giao.`,
  daGuiEmail: "Bạn cũng vừa nhận một email xác nhận.",
  conGi: "Cần thêm gì, bạn cứ nhắn tiếp ở đây nhé.",
  nhanTiep: `AIMIND nhận được rồi, sẽ trả lời bạn cùng lúc ${THOI_GIAN_TRA_LOI}.`,
  // Chỉ hiện khi lời nhắn có dấu hiệu người viết đang gặp nguy hiểm.
  chamSoc: "Nếu bạn đang thấy không an toàn, hãy gọi 115 hoặc tìm ngay một người thân ở gần. Bạn không cần đi qua chuyện này một mình.",
  dong: "Đóng khung chat",
  loi: {
    nhan: "Bạn viết giúp AIMIND một lời nhắn nhé.",
    ten: "Bạn cho AIMIND xin tên người nhận.",
    dienThoai: "Số điện thoại gồm 10 số, ví dụ 0901 234 567.",
    email: "Email chưa đúng, ví dụ ten@gmail.com.",
    diaChi: "Bạn cho AIMIND xin địa chỉ nhận hàng.",
    dongY: "Bạn đánh dấu ô này để AIMIND được liên hệ với bạn.",
    nhieu: "Bạn gửi hơi nhiều, vui lòng thử lại sau ít phút.",
    chung: "Chưa gửi được. Bạn thử lại, hoặc viết tới aimind.hcm@gmail.com.",
  },
};

export type MaLoi = keyof typeof CHU_CHAT.loi;
