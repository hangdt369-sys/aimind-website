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

export const DEN = { chu: DEN_CHU, bai: BAI_THEO_LOAI_DEN, goiY: GOI_Y_DUNG_YEN, luiChuyenDau: CHUYEN_DAU_LUI, chuyenDau: CHUYEN_DAU_CHU };
