/* Chữ cho phần thả đèn và gợi ý nhẹ trong vũ trụ (Hằng duyệt F1–F6, 11/12/2026).
   Để ở file dữ liệu cho dễ sửa và dịch sau này. */

/* F4: kênh liên hệ hiện tại là email. Cộng đồng (nhóm Facebook/Zalo) mở sau. */
export const EMAIL_AIMIND = "aimind.hcm@gmail.com";

export const DEN_CHU = {
  /* F2: sau khi thả xong */
  sauKhiTha: "Điều bạn vừa viết đã được nói ra. Đèn sẽ ở đây, quanh tiểu hành tinh của bạn, mỗi lần bạn quay lại.",
  ngoiLai: "Ngồi lại với đèn một lúc",
  docThem: "Nếu bạn muốn đọc thêm",
  xoa: "Xóa đèn này",
  /* F3: một dòng gọn thay cho các đoạn "sắp mở" */
  chiMinhBan: "Đèn chỉ mình bạn thấy và được lưu trong trình duyệt này. Chia sẻ ẩn danh với mọi người sẽ mở khi có người kiểm duyệt.",
  camOnPhanHoi: "Cảm ơn bạn đã dừng lại với chiếc đèn này.",
  /* F4: lời nhắc an toàn */
  anToan: "Đừng ghi số điện thoại, email, đường dẫn hay tên thật. Nếu bạn đang nghĩ đến việc làm hại bản thân, hãy gọi 115 hoặc nhờ một người bạn tin tưởng ở bên bạn ngay bây giờ. Bạn cũng có thể viết cho AIMIND qua email " + EMAIL_AIMIND + ".",
  emailCau: "Bạn cũng có thể viết cho AIMIND qua email " + EMAIL_AIMIND + ".",
  /* F1: nhãn thời gian cho đèn đã lưu */
  thaNgay: "thả ngày ",
};

/* F2: một bài viết hợp với từng loại đèn (thứ tự giống TYPES trong scene.js) */
export const BAI_THEO_LOAI_DEN: { slug: string; ten: string }[] = [
  { slug: "thiet-lap-muc-tieu-bang-khoa-hoc-nao", ten: "Thiết lập mục tiêu: điều nghiên cứu nói về kế hoạch 'nếu-thì'" }, // Nguyện ước
  { slug: "cam-xuc-bi-kim-nen-di-dau", ten: "Kìm nén cảm xúc: nghiên cứu nói gì và bạn có thể thử gì" }, // Tâm sự
  { slug: "hanh-phuc-that-su-den-tu-dau", ten: "Hạnh phúc đến từ đâu? Điều nghiên cứu nói về quan hệ và dự đoán sai" }, // Biết ơn
  { slug: "tai-sao-ban-khong-the-noi-khong", ten: "Vì sao khó nói không dù thật lòng muốn?" }, // Điều muốn buông bỏ
  { slug: "biet-minh-va-hieu-minh", ten: "Biết mình và hiểu mình khác nhau thế nào?" }, // Câu hỏi về cuộc sống
];

/* F5: một gợi ý nhẹ duy nhất khi khách đứng yên lúc tự do khám phá */
export const GOI_Y_DUNG_YEN = {
  giay: 30,
  loi: "Muốn đi một vòng Hệ Mặt Trời không? Chạm vào đây, khoảng 2 phút.",
};

/* F6: điểm dừng Trái Đất trong chuyến đầu */
export const CHUYEN_DAU_LUI = "Lùi ra xa từ đây →";

/* Chuyến đầu (Hằng duyệt kế hoạch điều chỉnh 14/12/2026):
   - nút ở lời chào đổi tên để không trùng với "Đi một vòng Hệ Mặt Trời";
   - cuối chuyến không tự vào Tinh hà nữa, khách tự chọn. */
export const CHUYEN_DAU_CHU = {
  nutLoiChao: "Chuyến đầu tiên ",
  ketTuDo: "Tự khám phá",
  ketTinhHa: "Du hành Tinh hà",
};

/* Bầu trời đèn chung, Bước 1 (Hằng chọn 20/12/2026): đèn thật, duyệt trước, chỉ 3 tín hiệu.
   Chỉ hiện khi máy chủ báo đã bật (DEN_CHUNG_BAT). Khi tắt, vũ trụ dùng các câu ở DEN_CHU như cũ. */
export const DEN_CHUNG_CHU = {
  /* khung thả đèn */
  chonChung: "Thả lên bầu trời chung (ẩn danh)",
  chonChungGiai: "Người duyệt của AIMIND xem qua rồi đèn mới bay cho mọi người đọc. Không kèm tên hay email. Đèn tự bay đi sau 30 ngày, bạn xóa được bất cứ lúc nào. Tích ô là bạn đồng ý cho AIMIND lưu lời đèn này, kể cả khi đèn nói về sức khỏe tinh thần của bạn.",
  ghiChuRieng: "Không tích thì đèn chỉ mình bạn thấy và được lưu trong trình duyệt này.",
  /* sau khi gửi */
  daGui: "Đèn đã được gửi. Người duyệt sẽ xem qua trước khi đèn bay cho mọi người thấy.",
  guiLoi: "Chưa gửi được đèn lên bầu trời chung. Đèn vẫn ở riêng với bạn trên máy này.",
  nhieuQua: "Hôm nay bạn đã thả 3 đèn lên bầu trời chung. Đèn này vẫn ở riêng với bạn trên máy này.",
  loiNoiDung: {
    "lien-he": "Hãy bỏ số điện thoại, email, đường dẫn hay tài khoản mạng xã hội để giữ ẩn danh.",
    "tu-ngu": "Đèn có từ ngữ có thể làm người đọc tổn thương. Bạn viết lại nhẹ hơn một chút nhé.",
  } as Record<string, string>,
  chamSoc: "Mình nghe thấy bạn đang rất nặng lòng. Đèn này sẽ chỉ ở riêng với bạn, không lên bầu trời chung. Nếu bạn đang nghĩ đến việc làm hại bản thân, hãy gọi 115 hoặc nhắn một người bạn tin tưởng ngay bây giờ.",
  /* đèn của mình */
  trangThaiCho: "Đèn của bạn · đang chờ AIMIND xem qua",
  trangThaiBay: "Đèn của bạn · đang bay trên bầu trời chung",
  choGiai: "Đèn chưa hiện với ai. Khi người duyệt xem xong, đèn sẽ bay cho mọi người thấy.",
  khongBay: "AIMIND chưa cho chiếc đèn này lên bầu trời chung. Đèn vẫn ở riêng với bạn trên máy này.",
  chuaCoTinHieu: "Chưa có tín hiệu. Bạn sẽ chỉ biết rằng có ai đó đã dừng lại, không biết là ai.",
  coTinHieu: "Có người đã dừng lại với đèn của bạn:",
  veRieng: "Chuyển về riêng tư",
  daVeRieng: "Đèn đã rời bầu trời chung và chỉ còn trên máy này.",
  xoaChung: "Đã xóa đèn khỏi máy này và khỏi bầu trời chung.",
  goLoi: "Chưa gỡ được đèn khỏi bầu trời chung. Bạn thử lại sau ít phút nhé.",
  nhanMine: { cho: "Chờ duyệt", bay: "Trên bầu trời chung" } as Record<string, string>,
  /* đèn của người khác */
  nguoiAnDanh: "Một người ẩn danh · thả ngày ",
  daGuiTinHieu: "Đã gửi. Người thả đèn chỉ biết có ai đó đã dừng lại, không biết là bạn.",
  daBaoCao: "Đã ẩn đèn này với bạn và gửi cho người duyệt xem lại. Cảm ơn bạn đã giúp giữ nơi này an toàn.",
  /* mục Hướng dẫn (thay đoạn "sẽ mở sau" khi bầu trời chung đã bật) */
  huongDanMoDau: "Mỗi người ở một tiểu hành tinh riêng, và quanh đó là bầu trời chung của mọi người. Bạn có thể thả một chiếc đèn mang điều mình muốn nói, giữ riêng trên máy này hoặc thả lên bầu trời chung. Đèn ghi \"Một người ẩn danh\" là đèn thật của người khác, đã qua người duyệt.",
  huongDanQuyen: [
    ["Cách hồi đáp:", "ba tín hiệu “Tôi đã lắng nghe”, “Tôi cũng từng như thế”, “Gửi bạn một chút ấm áp”. Chưa có lời nhắn hay trò chuyện."],
    ["Người thả đèn:", "biết loại tín hiệu đèn đã nhận, không biết ai gửi và không có số đếm."],
    ["Quyền của bạn:", "giữ riêng tư hoặc thả lên bầu trời chung, chuyển về riêng tư, xóa đèn và báo cáo đèn bất kỳ."],
    ["An toàn:", "mọi đèn chung đều qua người duyệt trước khi hiện. Đèn có dấu hiệu người viết đang gặp nguy hiểm không lên bầu trời chung. Khoảng trời chung không thay cho hỗ trợ chuyên môn."],
  ] as [string, string][],
  /* bản thử nghiệm tự do (Hằng chọn 20/12/2026: mở cho mọi người, chưa duyệt) */
  tuDo: {
    chonChungGiai: "Đèn bay ngay cho mọi người cùng đọc. Không kèm tên hay email. Đèn tự bay đi sau 30 ngày, bạn xóa được bất cứ lúc nào. Tích ô là bạn đồng ý cho AIMIND lưu lời đèn này, kể cả khi đèn nói về sức khỏe tinh thần của bạn.",
    daGui: "Đèn đã bay lên bầu trời chung. Mọi người có thể đọc và gửi tín hiệu cho bạn.",
    huongDanMoDau: "Mỗi người ở một tiểu hành tinh riêng, và quanh đó là bầu trời chung của mọi người. Bạn có thể thả một chiếc đèn giữ riêng trên máy này, hoặc thả lên bầu trời chung. Đèn ghi \"Một người ẩn danh\" là đèn thật của người khác. Đây là bản thử nghiệm: đèn và tin nhắn hiện ngay, chưa có người duyệt.",
    huongDanQuyen: [
      ["Cách hồi đáp:", "ba tín hiệu “Tôi đã lắng nghe”, “Tôi cũng từng như thế”, “Gửi bạn một chút ấm áp”, và góc trò chuyện chung."],
      ["Người thả đèn:", "thấy có bao nhiêu người đã đọc đèn và bao nhiêu người gửi mỗi tín hiệu, trong mục “Hôm nay của bạn”. Không biết đó là ai. Người khác không thấy các con số này."],
      ["Giữ liên lạc:", "trong tin nhắn riêng, khi cả hai cùng bấm “Giữ liên lạc”, cuộc trò chuyện được giữ lại sau khi đèn bay đi. Một người bỏ là cuộc trò chuyện trở về hạn của đèn."],
      ["Quyền của bạn:", "giữ riêng tư hoặc thả lên bầu trời chung, chuyển về riêng tư, xóa đèn, báo cáo đèn hay tin nhắn bất kỳ. Đèn và tin bị báo cáo được ẩn ngay."],
      ["An toàn:", "đèn và tin có dấu hiệu người viết đang gặp nguy hiểm không hiện công khai. Đừng chia sẻ số điện thoại, địa chỉ hay tên thật. Khoảng trời chung không thay cho hỗ trợ chuyên môn."],
    ] as [string, string][],
  },
  /* góc trò chuyện chung (chỉ ở bản thử nghiệm tự do) */
  chat: {
    nut: "Trò chuyện chung",
    tieuDe: "Góc trò chuyện chung",
    banLa: "Ẩn danh · bạn là ",
    ghiChu: "Bản thử nghiệm: tin nhắn hiện ngay, chưa có người duyệt. Hãy nói chuyện nhẹ nhàng, giữ ẩn danh, đừng chia sẻ thông tin cá nhân. Thấy tin làm tổn thương thì bấm Báo cáo, tin sẽ ẩn ngay.",
    trong: "Chưa có ai nói gì. Bạn có thể là người đầu tiên.",
    goi: "Nói một lời nhẹ nhàng (tối đa 140 ký tự)",
    gui: "Gửi",
    baoCao: "Báo cáo",
    daAn: "Đã ẩn tin nhắn này. Cảm ơn bạn đã giúp giữ nơi này an toàn.",
    loi: {
      ngan: "Hãy viết thêm một chút.",
      "lien-he": "Hãy bỏ số điện thoại, email, đường dẫn hay tài khoản mạng xã hội để giữ ẩn danh.",
      nhanh: "Bạn chờ vài giây rồi gửi tiếp nhé.",
      nhieu: "Bạn đã gửi nhiều tin trong giờ này. Nghỉ một chút rồi quay lại nhé.",
      loi: "Chưa gửi được. Bạn thử lại sau ít phút nhé.",
    } as Record<string, string>,
    traLoi: "Trả lời",
    dangTraLoi: "Đang trả lời ",
    boTraLoi: "Bỏ trả lời",
    coNguoiTraLoi: "{ten} vừa trả lời bạn trong phòng chung · Bấm để xem",
    camXuc: ["❤️", "😊", "👍", "🤗"],
    camXucTen: ["Thương", "Vui", "Đồng ý", "Ôm một cái"],
    themCamXuc: "Thả cảm xúc",
    /** Hiện số lượt cảm xúc dưới tin (Hằng chọn "Hiện cả số lượt" 21/12/2026). */
    hienSo: true,
    chamSoc: "Mình nghe thấy điều này rất nặng. Tin này không hiện công khai. Nếu bạn đang nghĩ đến việc làm hại bản thân, hãy gọi 115 hoặc nhắn một người bạn tin tưởng ngay bây giờ.",
  },
  /* trò chuyện riêng theo đèn (Hằng yêu cầu 21/12/2026) */
  rieng: {
    tabChung: "Phòng chung",
    tab: "Tin nhắn riêng",
    nhanNut: "Nhắn riêng cho người thả đèn",
    nhanGiai: "Chỉ bạn và người thả đèn đọc được. Cả hai đều ẩn danh.",
    xemNut: "Xem tin nhắn riêng",
    chuaCo: "Chưa có ai nhắn riêng cho đèn này. Khi có, nút trò chuyện sẽ sáng lên và hiện số tin mới.",
    ghiChu: "Tin nhắn riêng giữa người thả đèn và người nhận đèn. Chỉ hai người đọc được, cả hai đều ẩn danh. Cuộc trò chuyện tự xóa khi đèn hết hạn (tối đa 30 ngày), trừ khi cả hai cùng chọn Giữ liên lạc.",
    trong: "Chưa có tin nhắn riêng nào. Mở một chiếc đèn của mọi người rồi bấm \"Nhắn riêng cho người thả đèn\" để bắt đầu.",
    choDenCuaBan: "{ten} nhắn cho đèn của bạn",
    banNhan: "Bạn nhắn cho {ten}",
    nguoiThaThuong: "người thả đèn",
    voi: "Trò chuyện riêng với {ten}",
    tinMoi: " tin mới",
    quayLai: "← Tất cả tin nhắn riêng",
    ban: "Bạn",
    nguoiTha: "Người thả đèn",
    nhacKhach: "Hãy lắng nghe nhẹ nhàng, đừng khuyên răn hay hỏi thông tin cá nhân. Người thả đèn có thể chọn không trả lời.",
    nhacChu: "Bạn không cần trả lời nếu không muốn. Thấy khó chịu thì bấm Chặn, người kia sẽ không nhắn được nữa.",
    goi: "Viết tin nhắn riêng (tối đa 300 ký tự)",
    chan: "Chặn người này",
    baoCao: "Báo cáo và dừng trò chuyện",
    daChan: "Cuộc trò chuyện này đã dừng.",
    daChanToast: "Đã dừng cuộc trò chuyện. Cảm ơn bạn đã giúp giữ nơi này an toàn.",
    coTin: "Bạn có tin nhắn riêng mới · Bấm để xem",
    het: "Chiếc đèn này không còn trên bầu trời nữa nên không nhắn được.",
    denMoi: "Một chiếc đèn mới vừa bay lên bầu trời chung · Bấm để xem",
    /* giữ liên lạc (Hằng duyệt 21/12/2026) */
    giuNut: "🤝 Giữ liên lạc",
    giuGiai: "Khi cả hai cùng bấm, cuộc trò chuyện được giữ lại sau khi đèn bay đi, thêm 180 ngày tính từ tin cuối. Một người bỏ là dừng giữ. Vẫn ẩn danh như cũ.",
    giuCho: "Bạn muốn giữ liên lạc. Đang chờ {ten} đồng ý.",
    giuMoi: "{ten} muốn giữ liên lạc với bạn.",
    giuDongY: "🤝 Đồng ý giữ liên lạc",
    giuCa2: "🤝 Hai bạn đang giữ liên lạc. Cuộc trò chuyện vẫn còn khi đèn bay đi.",
    giuBo: "Thôi giữ liên lạc",
    giuNhan: "🤝",
    giuMoiNhan: "muốn giữ liên lạc",
    denDaBay: "Đèn đã bay đi · hai bạn vẫn giữ liên lạc",
    tomTatDen: "🏮 Đèn của bạn",
  },
  /* Hôm nay của bạn: trung tâm thông báo (Hằng duyệt 21/12/2026, Bước 1). Con số chỉ người thả đèn thấy. */
  homNay: {
    tab: "Hôm nay",
    tieuDe: "Hôm nay của bạn",
    ghiChu: "Chỉ mình bạn thấy những con số này. Bạn biết có người đã dừng lại, không biết là ai.",
    denCuaBan: "Đèn của bạn trên bầu trời chung",
    daDoc: "{n} người đã đọc",
    tinRieng: "Tin nhắn riêng: {n}",
    tinRiengMoi: " ({n} mới)",
    xemDen: "Xem đèn",
    hoatDong: "Mới đây",
    chuaCoDen: "Bạn chưa có đèn nào trên bầu trời chung. Khi bạn thả một chiếc đèn lên bầu trời chung, số người đọc và tín hiệu sẽ hiện ở đây.",
    chuaCoGi: "Chưa có gì mới. Những người dừng lại với đèn của bạn, trả lời bạn hay nhắn riêng cho bạn sẽ hiện ở đây.",
    homNayCo: "Hôm nay: {tin} tín hiệu mới · {rieng} tin nhắn riêng · {tl} lời trả lời trong phòng chung",
    suKien: [
      "Có người đã lắng nghe đèn “{den}”",
      "Có người cũng từng như thế với đèn “{den}”",
      "Có người gửi bạn một chút ấm áp qua đèn “{den}”",
    ],
    traLoi: "{ten} trả lời bạn trong phòng chung: “{text}”",
    nhanRieng: "{ten} nhắn riêng: “{text}”",
    camXucToi: "Tin của bạn trong phòng chung nhận {n} cảm xúc",
    toastTinHieu: "Có người vừa dừng lại với đèn của bạn · Bấm để xem",
    vuaXong: "vừa xong",
    phutTruoc: " phút trước",
    gioTruoc: " giờ trước",
  },
  /* Lưu tiểu hành tinh qua email (Bước 2): không tài khoản, AIMIND không lưu email */
  luu: {
    tieuDe: "Giữ tiểu hành tinh khi đổi máy",
    giai: "Đèn, tên tiểu hành tinh và tin nhắn riêng đang nằm trên máy này. Nhập email để nhận một link mở lại tất cả trên máy khác. AIMIND không lưu email của bạn.",
    goi: "Email của bạn",
    nut: "Gửi link cho tôi",
    dangGui: "Đang gửi…",
    daGui: "Đã gửi link tới email của bạn. Hãy giữ thư đó như một chiếc chìa khóa. Máy này sẽ tự cập nhật bản lưu.",
    daLuu: "Tiểu hành tinh này đã được lưu. Link mở lại nằm trong email bạn đã nhập, và máy này tự cập nhật bản lưu.",
    guiLai: "Gửi link tới email khác",
    loi: {
      "email-sai": "Email chưa đúng. Bạn kiểm tra lại nhé.",
      nhieu: "Bạn đã gửi nhiều lần hôm nay. Thử lại vào ngày mai nhé.",
      email: "Chưa gửi được email lúc này. Bạn thử lại sau nhé.",
      gui: "Chưa gửi được email lúc này. Bạn thử lại sau nhé.",
      loi: "Chưa gửi được. Bạn thử lại sau ít phút nhé.",
    } as Record<string, string>,
    /* mở link trên máy mới */
    moTieuDe: "Mở lại tiểu hành tinh",
    moGiai: "Tiểu hành tinh “{ten}” cùng {den} chiếc đèn và {rieng} cuộc trò chuyện riêng sẽ được mở trên máy này. Những gì đang có trên máy này vẫn được giữ và gộp chung.",
    moNut: "Mở trên máy này",
    moHuy: "Để sau",
    moDangTai: "Đang tìm bản lưu…",
    moHet: "Link này đã hết hạn hoặc không đúng. Bạn có thể lưu lại từ máy cũ.",
    tenMacDinh: "của bạn",
  },
};

/** Nhận đèn: chỉ còn đèn thật, chọn ngẫu nhiên hoặc mới nhất (Hằng yêu cầu 28/12/2026). */
export const NHAN_DEN = {
  tieuDe: "Nhận một chiếc đèn",
  giai: "Trên bầu trời chung đang có {n} chiếc đèn của mọi người thả. Bạn muốn nhận đèn nào?",
  ngauNhien: "Một đèn ngẫu nhiên",
  moiNhat: "Đèn mới nhất",
  moiNhatGiai: "“Đèn mới nhất” là chiếc vừa được thả gần đây nhất mà bạn chưa mở.",
  khac: "Nhận đèn khác:",
  daDocHet: "Bạn đã mở hết các đèn đang bay. Giờ đèn sẽ lặp lại từ đầu.",
  trongChung: "Bầu trời chung đang chờ chiếc đèn đầu tiên. Khi thả đèn, bạn tích ô “Thả lên bầu trời chung (ẩn danh)” để người khác cùng thấy.",
  tamNghi: "Bầu trời chung đang tạm nghỉ, nên lúc này chưa nhận được đèn của người khác. Bạn vẫn thả được đèn riêng cho mình.",
  thaDen: "Thả một chiếc đèn",
  /* dòng đếm ở góc trên */
  demBay: " chiếc đèn đang bay",
  demTrong: "Chưa có chiếc đèn nào đang bay",
};

/** Bước đặt tên tiểu hành tinh trước khi vào vũ trụ (Hằng yêu cầu 21/12/2026). */
export const DAT_TEN = {
  goiY: ["Vườn Sương Mai", "Đảo Gió Nhẹ", "Hồ Trăng Non", "Ngọn Đồi Nắng", "Bến Đèn Lồng", "Rừng Thông Nhỏ", "Mái Nhà Sao", "Thung Lũng Mây", "Góc Bình Yên", "Đồi Hoa Dại"],
  thieu: "Hãy đặt một cái tên, hoặc bấm \"Gợi ý một tên\".",
  sai: "Hãy bỏ số điện thoại, email, đường dẫn hay tên thật khỏi tên tiểu hành tinh.",
  chaoLai: "Chào bạn quay lại. Đặt tên cho tiểu hành tinh của bạn nhé",
  daDat: "Tiểu hành tinh “{ten}” là của bạn. Bạn có thể đổi tên trong mục Tiểu hành tinh.",
};

export const DEN = { chu: DEN_CHU, datTen: DAT_TEN, bai: BAI_THEO_LOAI_DEN, goiY: GOI_Y_DUNG_YEN, luiChuyenDau: CHUYEN_DAU_LUI, chuyenDau: CHUYEN_DAU_CHU, chung: DEN_CHUNG_CHU, nhan: NHAN_DEN };
