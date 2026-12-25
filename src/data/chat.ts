// Chữ và các câu trả lời soạn sẵn của khung chat với AIMIND. Muốn thêm câu hỏi thì thêm một mục vào CAU_HOI.
// Khung chat không dùng AI: câu soạn sẵn hiện ngay, còn lời nhắn được gửi email tới AIMIND để người thật trả lời.
//
// Cách làm học từ: Nielsen Norman Group (chào rồi hỏi giúp gì, nói trước thời gian chờ, không bắt khách gõ lại,
// gửi bản xác nhận), Zappos (người thật, không ép mua), Intercom (ghi thời gian trả lời ngay đầu khung),
// Ritz-Carlton (gọi tên khách khi chào tạm biệt), Baymard (không tự bật lên làm phiền).

export type LuaChon = { href: string; chu: string; phu: string };

export type CauHoiChat = {
  id: string;
  hoi: string;
  dap: string;
  /** "chung": hiện ở mọi trang. "mua": hiện ở trang Thân và Cửa hàng. */
  nhom: "chung" | "mua";
  lienKet?: { href: string; ten: string };
  /** Nhiều nút để khách tự chọn đường đi. */
  luaChon?: LuaChon[];
  /** Các câu gợi ý ngay sau câu trả lời này. */
  tiep?: string[];
  /** Khách tự gõ mà khớp thì trả lời luôn. So với chữ thường, không dấu. */
  nhanRa?: RegExp;
};

/** Lời hứa về thời gian trả lời. Đổi ở đây thì mọi chỗ trong khung chat và email đổi theo. */
export const THOI_GIAN_TRA_LOI = "trong 24 giờ";

// Viết cho người lần đầu ghé trang, chưa biết gì về AIMIND: nói rõ đó là cái gì rồi mới gọi tên.
export const CAU_HOI: CauHoiChat[] = [
  {
    id: "bat-dau",
    nhom: "chung",
    hoi: "Tôi mới vào, nên bắt đầu từ đâu?",
    dap: "Bạn chọn câu gần với mình nhất lúc này nhé. Mỗi câu dẫn tới một bài test tâm lý ngắn, miễn phí.",
    luaChon: [
      { href: "/kham-pha/thoi-tiet-cam-xuc", chu: "Cảm xúc dạo này lên xuống", phu: "Thời tiết cảm xúc, khoảng 3 phút" },
      { href: "/kham-pha/nhip-co-the", chu: "Ngủ rồi mà vẫn thấy mệt", phu: "Nhịp cơ thể, khoảng 3–5 phút" },
      { href: "/kham-pha/ban-do-noi-tam", chu: "Hay phản ứng theo một kiểu với người thân", phu: "Bản đồ nội tâm, khoảng 5 phút" },
      { href: "/kham-pha/chan-dung-tinh-cach", chu: "Tò mò không biết tính mình thế nào", phu: "Chân dung tính cách, khoảng 4–6 phút" },
      { href: "/thu-vien", chu: "Tôi chỉ muốn đọc trước", phu: "Thư viện bài viết" },
    ],
    tiep: ["mien-phi", "ai-doc"],
    nhanRa: /bat dau (tu dau|the nao|ra sao)|(khong|chua) biet bat dau|moi vao (web|trang|day)|nen lam bai nao truoc/,
  },
  {
    id: "la-gi",
    nhom: "chung",
    hoi: "AIMIND là gì?",
    dap: "AIMIND là trang web giúp bạn hiểu mình hơn. Ở đây có bài test tâm lý miễn phí, bài viết dễ đọc và góc chăm sóc cơ thể tại nhà.",
    lienKet: { href: "/kham-pha", ten: "Xem các bài test" },
    tiep: ["bat-dau", "vu-tru"],
    nhanRa: /aimind la (gi|ai|trang gi)|(web|trang) (web )?nay (la gi|lam gi|de lam gi)|day la (trang|web) gi/,
  },
  {
    id: "mien-phi",
    nhom: "chung",
    hoi: "Làm test có mất tiền không?",
    dap: "Không, các bài test đều miễn phí và không cần tạo tài khoản. Bạn xem kết quả ngay trên trang. Muốn giữ lại thì nhập email để AIMIND gửi cho bạn.",
    lienKet: { href: "/kham-pha", ten: "Chọn một bài test" },
    tiep: ["ai-doc", "chinh-xac"],
    nhanRa: /(test|bai|web|trang|aimind).*(mien phi|mat tien|mat phi|ton tien|ton phi|tra phi)|^(co )?(mien phi|mat tien|mat phi|ton tien|ton phi)/,
  },
  {
    id: "email",
    nhom: "chung",
    hoi: "Tôi chưa nhận được email kết quả test",
    dap: "Bạn gõ chữ AIMIND vào ô tìm kiếm của hộp thư, rồi xem cả mục Quảng cáo và Thư rác. Nếu vẫn chưa thấy, bạn nhắn cho AIMIND ở ô bên dưới, AIMIND kiểm tra giúp bạn.",
    tiep: ["ai-tra-loi", "ai-doc"],
    nhanRa: /((chua|khong|chang) (nhan|thay)|chua co) .*(email|mail|thu ket qua)/,
  },
  {
    id: "chinh-xac",
    nhom: "chung",
    hoi: "Kết quả test có chính xác không?",
    dap: "Bài test giúp bạn quan sát mình, dựa trên câu trả lời của bạn hôm nay. Bạn thấy đúng chỗ nào thì giữ lại chỗ đó. Kết quả để tham khảo, không thay cho chẩn đoán của bác sĩ.",
    tiep: ["lam-lai", "ai-doc"],
    nhanRa: /(test|bai|ket qua).*(chinh xac|dang tin|tin duoc)/,
  },
  {
    id: "ai-doc",
    nhom: "chung",
    hoi: "Có ai đọc câu trả lời của tôi không?",
    dap: "Không ai ở AIMIND đọc từng câu trả lời của bạn. Nếu bạn xin gửi kết quả qua email, AIMIND nhận một thông báo có email của bạn, tên bài, tên kết quả và số điện thoại nếu bạn có ghi. Bạn muốn xóa thông báo đó thì nhắn cho AIMIND.",
    lienKet: { href: "/chinh-sach-bao-mat", ten: "Chính sách bảo mật" },
    tiep: ["bat-dau", "chinh-xac"],
    nhanRa: /ai (doc|xem|thay|biet) (duoc )?(cau tra loi|ket qua)|(thong tin|ket qua|cau tra loi|test|bai).*(bao mat|rieng tu)|^(co )?bao mat/,
  },
  {
    id: "lam-tiep",
    nhom: "chung",
    hoi: "Làm xong rồi, nên làm bài nào tiếp?",
    dap: "Bạn chọn điều mình đang muốn biết thêm nhé.",
    luaChon: [
      { href: "/kham-pha/thoi-tiet-cam-xuc", chu: "Tuần này lòng mình ra sao", phu: "Thời tiết cảm xúc, khoảng 3 phút" },
      { href: "/kham-pha/chan-dung-tinh-cach", chu: "Tính mình thế nào", phu: "Chân dung tính cách, khoảng 4–6 phút" },
      { href: "/kham-pha", chu: "Xem cả sáu bài", phu: "Các bài khám phá" },
    ],
    tiep: ["lam-lai", "chinh-xac"],
    nhanRa: /lam (bai|test) (nao|gi) (tiep|nua)|lam tiep (bai|test) (nao|gi)/,
  },
  {
    id: "lam-lai",
    nhom: "chung",
    hoi: "Tôi làm lại bài test được không?",
    dap: "Được, bạn làm lại lúc nào cũng được. Với “Bản Đồ Nội Tâm”, cách nhau khoảng 30 ngày sẽ dễ thấy điều đã đổi.",
    lienKet: { href: "/kham-pha", ten: "Chọn một bài test" },
    tiep: ["lam-tiep", "chinh-xac"],
    nhanRa: /lam lai (bai|test)|(bai|test).*lam lai/,
  },
  {
    id: "met",
    nhom: "chung",
    hoi: "Dạo này tôi hay mệt, nên đọc gì?",
    dap: "Cảm ơn bạn đã kể. Bạn thử bài “Nhịp Cơ Thể”, 12 câu về giấc nghỉ và sức lực trong tuần qua. Nếu mệt kéo dài, bạn nên gặp bác sĩ. Muốn kể thêm, bạn nhắn ở ô bên dưới nhé.",
    lienKet: { href: "/kham-pha/nhip-co-the", ten: "Làm Nhịp cơ thể" },
    tiep: ["ai-tra-loi", "ai-doc"],
  },
  {
    id: "vu-tru",
    nhom: "chung",
    hoi: "“Du hành vũ trụ” là gì?",
    dap: "Là một bầu trời sao 3D để bạn dạo chơi ngay trên web. Bạn có thể viết một điều trong lòng rồi thả thành chiếc đèn. Đèn mặc định chỉ mình bạn thấy.",
    lienKet: { href: "/vu-tru", ten: "Vào xem" },
    tiep: ["bat-dau", "mien-phi"],
    nhanRa: /vu tru (nay )?la gi|du hanh vu tru|tha den/,
  },
  {
    id: "ai-tra-loi",
    nhom: "chung",
    hoi: "Ai trả lời tin nhắn của tôi?",
    dap: "Câu thường gặp thì khung chat trả lời ngay bằng câu soạn sẵn. Câu cần trao đổi riêng thì người của AIMIND đọc và trả lời bạn qua email. AIMIND không chẩn đoán hay thay cho bác sĩ, chuyên viên tâm lý.",
    tiep: ["bat-dau", "ai-doc"],
    nhanRa: /nguoi that|chatbot|robot|\bbot\b|ai (dang )?(tra loi|nhan tin|chat)/,
  },
  {
    id: "chon-mon",
    nhom: "mua",
    hoi: "Tôi nên chọn món nào?",
    dap: "Quai hàm hay căng thì chọn gua sha, miếng dẹt cạnh trơn để vuốt mặt. Thích món dễ dùng thì chọn con lăn. Muốn người ấm lên trước khi tắm thì chọn bàn chải khô. Muốn thư giãn trước khi ngủ thì chọn lược massage da đầu.",
    lienKet: { href: "/than/cua-hang", ten: "Xem bốn sản phẩm" },
  },
  {
    id: "dat-hang",
    nhom: "mua",
    hoi: "Đặt hàng thế nào?",
    dap: "Bạn mở trang sản phẩm, bấm Đặt hàng rồi điền thông tin nhận hàng. AIMIND liên hệ báo mẫu, giá và phí giao. Bạn đồng ý rồi mới thanh toán.",
    lienKet: { href: "/than/cua-hang", ten: "Chọn sản phẩm" },
  },
  {
    id: "phi-giao",
    nhom: "mua",
    hoi: "Phí giao bao nhiêu, mấy ngày nhận được?",
    dap: "Tùy nơi bạn ở. AIMIND báo phí giao và ngày nhận dự kiến khi xác nhận đơn, trước khi bạn thanh toán.",
  },
  {
    id: "hang-loi",
    nhom: "mua",
    hoi: "Hàng lỗi có được đổi không?",
    dap: "Có. Nếu hàng lỗi, vỡ hoặc giao nhầm, bạn nhắn AIMIND kèm số điện thoại đã đặt. AIMIND kiểm tra và đổi cho bạn.",
  },
  {
    id: "da-nhay-cam",
    nhom: "mua",
    hoi: "Da nhạy cảm có dùng được không?",
    dap: "Bạn nên bắt đầu thật nhẹ, thử trên một vùng nhỏ trước. Với bàn chải khô, bạn thay bằng khăn mềm sẽ êm hơn. Nếu đang mang thai hoặc điều trị bệnh, bạn hỏi bác sĩ một câu trước nhé.",
    lienKet: { href: "/than/cua-hang", ten: "Xem lưu ý từng món" },
  },
  {
    id: "hoi-khac",
    nhom: "chung",
    hoi: "Tôi muốn hỏi chuyện khác",
    dap: "Bạn cứ viết vào ô bên dưới, bằng lời của bạn. Câu nào cần người của AIMIND trả lời thì AIMIND mới xin email để gửi câu trả lời cho bạn.",
    tiep: ["email", "ai-tra-loi", "met"],
  },
];

const theoId = new Map(CAU_HOI.map((c) => [c.id, c]));

/** Câu được trả lời sẵn khi khách bấm popup mời chat. */
export const CAU_BAT_DAU = theoId.get("bat-dau") as CauHoiChat;

/** Cửa hàng chưa mở (Hằng, 24/12/2026) nên chưa hiện câu hỏi mua hàng ở đâu cả. Đổi thành true khi cửa hàng lên web. */
export const MO_CUA_HANG: boolean = false;

/** Mở khung chat chỉ thấy bốn câu, nhiều hơn thì khách lại phân vân. */
const MO_DAU = ["bat-dau", "la-gi", "mien-phi", "hoi-khac"];

/** Câu hỏi gợi sẵn: lúc mới mở là bốn câu đầu (trang Thân khi có cửa hàng là các câu mua hàng), sau mỗi câu trả lời là vài câu liên quan. */
export function cauGoiY(pathname: string, vuaTraLoi: string | null, daHoi: ReadonlySet<string>): CauHoiChat[] {
  const chuaHoi = (ids: string[]) => ids.filter((id) => !daHoi.has(id)).map((id) => theoId.get(id)).filter((c) => c !== undefined);
  const mua = MO_CUA_HANG && /^\/than(\/|$)/.test(pathname);
  const moDau = mua ? [...CAU_HOI.filter((c) => c.nhom === "mua").map((c) => c.id), "hoi-khac"] : MO_DAU;
  const tiep = vuaTraLoi ? chuaHoi(theoId.get(vuaTraLoi)?.tiep ?? []) : [];
  if (!tiep.length) return chuaHoi(moDau);
  return vuaTraLoi === "hoi-khac" ? tiep : [...tiep, ...chuaHoi(["hoi-khac"])];
}

/** "Có mất phí không?" thành "co mat phi khong". */
const boDau = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/đ/g, "d").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

/** Câu khách tự gõ dài hơn chừng này thường là chuyện riêng, để người trả lời. */
const CAU_NGAN = 80;

/** Khách tự gõ một câu thường gặp thì trả lời ngay, không xin email. Không chắc thì trả về null để người của AIMIND đọc. */
export function traLoiNgay(text: string): CauHoiChat | null {
  if (text.length > CAU_NGAN) return null;
  const chu = boDau(text);
  return CAU_HOI.find((c) => (c.nhom === "chung" || MO_CUA_HANG) && (boDau(c.hoi) === chu || c.nhanRa?.test(chu))) ?? null;
}

/** Khách chỉ chào hoặc cảm ơn thì chào lại, không xin email. */
export function chaoLai(text: string): string | null {
  const chu = boDau(text);
  if (/^((xin )?chao( (ban|em|anh|chi|shop|ad|admin|aimind|moi nguoi))*|hi|hello|alo|helo|hey)( (ban|shop|ad|admin|aimind))?$/.test(chu)) return CHU_CHAT.chaoLai;
  if (/^((ok|oke|okie|da|vang|minh|em) )*(cam on|thank|thanks|tks)( (ban|nhieu|nha|nhe|aimind|you|em|anh|chi|a))*$|^(ok|oke|okie|da|vang)$/.test(chu)) return CHU_CHAT.camOnLai;
  return null;
}

export const CHU_CHAT = {
  nut: "Chat với AIMIND",
  nutNgan: "Chat",
  tieuDe: "AIMIND",
  phuDe: `Người thật trả lời ${THOI_GIAN_TRA_LOI}`,
  // Popup nhỏ có bạn Minh vẫy tay, hiện khi khách ở lại một lát mà chưa đi tiếp.
  loiMoi: {
    nhan: "Lời mời chat",
    hoi: "Chưa biết bắt đầu từ đâu?",
    moi: "Chat với tụi mình để được hỗ trợ nhé.",
    nut: "Chat với tụi mình",
    tat: "Đóng lời mời",
  },
  chao: "Chào bạn, tụi mình là AIMIND, trang web giúp bạn hiểu mình hơn. Bạn chọn một câu bên dưới, hoặc cứ nhắn cho tụi mình nhé.",
  chaoLai: "Chào bạn! Bạn đang muốn hỏi gì, cứ nhắn cho tụi mình nhé.",
  camOnLai: "Cảm ơn bạn. Cần thêm gì, bạn cứ nhắn nhé.",
  chaoDat: (ten: string) => `Cảm ơn bạn đã chọn ${ten}. Bạn điền giúp thông tin nhận hàng nhé.`,
  xinLienHe: `Cảm ơn bạn đã nhắn. Câu này để người của AIMIND trả lời bạn nhé. Bạn để lại email, AIMIND gửi câu trả lời ${THOI_GIAN_TRA_LOI}.`,
  // Sau câu trả lời soạn sẵn cho câu khách tự gõ: khách vẫn gặp được người thật.
  hoiNguoi: "Chưa đúng ý, tôi muốn người trả lời",
  deSau: "Để sau",
  goiYNhan: "Nhập tin nhắn…",
  guiTin: "Gửi tin nhắn",
  form: {
    soLuong: "Số lượng",
    ten: "Họ và tên",
    dienThoai: "Số điện thoại",
    email: "Email",
    diaChi: "Địa chỉ nhận hàng",
    goiYDiaChi: "Số nhà, đường, phường, tỉnh",
    ghiChu: "Ghi chú",
    tuyChon: "không bắt buộc",
    dongY: "Tôi đồng ý để AIMIND dùng thông tin này để liên hệ và phục vụ yêu cầu của tôi.",
    baoMat: "Chính sách bảo mật",
    gui: "Gửi cho AIMIND",
    guiDat: "Đặt hàng",
    dangGui: "Đang gửi…",
    camKet: "AIMIND chỉ dùng email này để trả lời bạn.",
    camKetDat: `AIMIND liên hệ xác nhận ${THOI_GIAN_TRA_LOI}. Bạn chưa phải thanh toán bây giờ.`,
    boDat: "Tôi muốn hỏi trước",
  },
  xong: (ten: string) => `Cảm ơn ${ten || "bạn"}. AIMIND sẽ trả lời bạn qua email ${THOI_GIAN_TRA_LOI}.`,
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
