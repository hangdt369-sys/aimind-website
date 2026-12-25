// Chữ và các câu trả lời soạn sẵn của khung chat với AIMIND. Muốn thêm câu hỏi thì thêm một mục vào CAU_HOI.
// Khung chat không dùng AI: câu soạn sẵn hiện ngay, còn lời nhắn được gửi email tới AIMIND để người thật trả lời.
//
// Cách làm học từ: Nielsen Norman Group (chào rồi hỏi giúp gì, nói trước thời gian chờ, không bắt khách gõ lại,
// gửi bản xác nhận), Zappos (người thật, không ép mua), Intercom (ghi thời gian trả lời ngay đầu khung),
// Ritz-Carlton (gọi tên khách khi chào tạm biệt), Baymard (không tự bật lên làm phiền).

export type CauHoiChat = {
  hoi: string;
  dap: string;
  /** "chung": hiện ở mọi trang. "mua": hiện ở trang Thân và Cửa hàng. */
  nhom: "chung" | "mua";
  lienKet?: { href: string; ten: string };
};

/** Lời hứa về thời gian trả lời. Đổi ở đây thì mọi chỗ trong khung chat và email đổi theo. */
export const THOI_GIAN_TRA_LOI = "trong 24 giờ";

// Viết cho người lần đầu ghé trang, chưa biết gì về AIMIND: nói rõ đó là cái gì rồi mới gọi tên.
export const CAU_HOI: CauHoiChat[] = [
  {
    nhom: "chung",
    hoi: "AIMIND là gì?",
    dap: "AIMIND là trang web giúp bạn hiểu mình hơn. Ở đây có bài test tâm lý miễn phí, bài viết dễ đọc và góc chăm sóc cơ thể tại nhà.",
    lienKet: { href: "/kham-pha", ten: "Xem các bài test" },
  },
  {
    nhom: "chung",
    hoi: "Tôi mới vào, nên bắt đầu từ đâu?",
    dap: "Bạn thử bài test tâm lý tên “Bản Đồ Nội Tâm” nhé. Chỉ 12 câu, khoảng 5 phút. Làm xong, bạn thấy rõ hơn mình hay ứng xử thế nào trong tình cảm, công việc và khi phải quyết định.",
    lienKet: { href: "/kham-pha/ban-do-noi-tam", ten: "Làm bài test" },
  },
  {
    nhom: "chung",
    hoi: "Làm test có mất tiền không?",
    dap: "Không, các bài test đều miễn phí và không cần tạo tài khoản. Bạn xem kết quả ngay trên trang. Muốn giữ lại thì nhập email để AIMIND gửi cho bạn.",
    lienKet: { href: "/kham-pha", ten: "Chọn một bài test" },
  },
  {
    nhom: "chung",
    hoi: "Tôi chưa nhận được email kết quả test",
    dap: "Bạn xem thử mục Quảng cáo và Thư rác, thư hay nằm ở đó. Nếu vẫn chưa thấy, bạn nhắn cho AIMIND ngay ở ô bên dưới, AIMIND kiểm tra giúp bạn.",
  },
  {
    nhom: "mua",
    hoi: "Tôi nên chọn món nào?",
    dap: "Quai hàm hay căng thì chọn gua sha, miếng dẹt cạnh trơn để vuốt mặt. Thích món dễ dùng thì chọn con lăn. Muốn người ấm lên trước khi tắm thì chọn bàn chải khô. Muốn thư giãn trước khi ngủ thì chọn lược massage da đầu.",
    lienKet: { href: "/than/cua-hang", ten: "Xem bốn sản phẩm" },
  },
  {
    nhom: "mua",
    hoi: "Đặt hàng thế nào?",
    dap: "Bạn mở trang sản phẩm, bấm Đặt hàng rồi điền thông tin nhận hàng. AIMIND liên hệ báo mẫu, giá và phí giao. Bạn đồng ý rồi mới thanh toán.",
    lienKet: { href: "/than/cua-hang", ten: "Chọn sản phẩm" },
  },
  {
    nhom: "mua",
    hoi: "Phí giao bao nhiêu, mấy ngày nhận được?",
    dap: "Tùy nơi bạn ở. AIMIND báo phí giao và ngày nhận dự kiến khi xác nhận đơn, trước khi bạn thanh toán.",
  },
  {
    nhom: "mua",
    hoi: "Hàng lỗi có được đổi không?",
    dap: "Có. Nếu hàng lỗi, vỡ hoặc giao nhầm, bạn nhắn AIMIND kèm số điện thoại đã đặt. AIMIND kiểm tra và đổi cho bạn.",
  },
  {
    nhom: "mua",
    hoi: "Da nhạy cảm có dùng được không?",
    dap: "Bạn nên bắt đầu thật nhẹ, thử trên một vùng nhỏ trước. Với bàn chải khô, bạn thay bằng khăn mềm sẽ êm hơn. Nếu đang mang thai hoặc điều trị bệnh, bạn hỏi bác sĩ một câu trước nhé.",
    lienKet: { href: "/than/cua-hang", ten: "Xem lưu ý từng món" },
  },
  {
    nhom: "chung",
    hoi: "Tôi muốn hỏi chuyện khác",
    dap: `Bạn cứ viết vào ô bên dưới, bằng lời của bạn. Người của AIMIND đọc và trả lời ${THOI_GIAN_TRA_LOI}.`,
  },
];

/** Câu được trả lời sẵn khi khách bấm popup mời chat. */
export const CAU_BAT_DAU: CauHoiChat = CAU_HOI[1];

/** Cửa hàng chưa mở (Hằng, 24/12/2026) nên chưa hiện câu hỏi mua hàng ở đâu cả. Đổi thành true khi cửa hàng lên web. */
export const MO_CUA_HANG: boolean = false;

/** Ở trang Thân và Cửa hàng chỉ hiện câu hỏi mua hàng, chỗ khác chỉ hiện câu hỏi chung. "Hỏi chuyện khác" luôn đứng cuối. */
export function cauHoiCho(pathname: string): CauHoiChat[] {
  const nhom = MO_CUA_HANG && /^\/than(\/|$)/.test(pathname) ? "mua" : "chung";
  return CAU_HOI.filter((c, i) => c.nhom === nhom || i === CAU_HOI.length - 1);
}

export const CHU_CHAT = {
  nut: "Chat với AIMIND",
  nutNgan: "Chat",
  tieuDe: "AIMIND",
  phuDe: `Người thật trả lời, thường ${THOI_GIAN_TRA_LOI}`,
  // Popup nhỏ có bạn Minh vẫy tay, hiện khi khách ở lại một lát mà chưa đi tiếp.
  loiMoi: {
    nhan: "Lời mời chat",
    hoi: "Chưa biết bắt đầu từ đâu?",
    moi: "Chat với tụi mình để được hỗ trợ nhé.",
    nut: "Chat với tụi mình",
    tat: "Đóng lời mời",
  },
  chao: "Xin chào! Rất vui vì bạn ghé AIMIND. Bạn cần giúp gì, cứ chọn một câu bên dưới hoặc nhắn cho AIMIND nhé.",
  chaoDat: (ten: string) => `Cảm ơn bạn đã chọn ${ten}. Bạn điền giúp thông tin nhận hàng nhé.`,
  xinLienHe: "Cảm ơn bạn. Bạn điền số điện thoại và email rồi bấm “Gửi cho AIMIND”, AIMIND sẽ trả lời kể cả khi bạn đã đóng trang này.",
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
