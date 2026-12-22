// Danh mục "Các bài khám phá" (/kham-pha). Bản mẫu Hằng đã chốt (nhánh bai-kham-pha, 10/12),
// cập nhật 14/12 cho khớp 6 bài đang chạy: số câu, thời gian, tên mảnh ghép.
// Thứ tự theo spec: M02, M05, M03, M06, M04, M01.

export type Dao = "Tâm" | "Trí" | "Thân";

export interface BaiKhamPha {
  dao: Dao;
  ten: string;
  manhGhep: string;
  meta: string;
  moTa: string;
  href: string;
  nut: string;
}

export const DAO_THU_TU: Dao[] = ["Tâm", "Trí", "Thân"];

export const CAC_BAI_TEXT = {
  metaTitle: "Các bài khám phá | AIMIND",
  metaDescription:
    "Sáu bài tự quan sát của AIMIND: ngắn, miễn phí, không cần tài khoản, không chẩn đoán. Chọn bài bạn muốn, không cần làm hết.",
  eyebrow: "Khám phá",
  title: "Các bài khám phá",
  lead:
    "Mỗi bài đứng riêng và cho bạn kết quả ngay. Bạn không cần làm hết, và cũng không cần vào tiểu hành tinh mới làm được. Làm xong bài nào, mảnh ghép của bài đó trên tiểu hành tinh của bạn sẽ mở ra. Kết quả chỉ để bạn tự quan sát, không phải chẩn đoán.",
  daoTitle: (d: Dao) => `Đảo ${d}`,
  /** 22/12: một dòng giải thích từng đảo, vì người dùng thật hỏi "thân tâm trí là cái gì" (đề xuất, chờ chị Hằng duyệt). */
  daoGiaiThich: {
    Tâm: "Tâm là cảm xúc và cách bạn gắn bó với người khác.",
    Trí: "Trí là cách bạn nghĩ, điều bạn coi trọng và tính cách của bạn.",
    Thân: "Thân là cơ thể: giấc ngủ, sức lực và cách bạn chăm cơ thể.",
  } as Record<string, string>,
  cuoiTrang: { truoc: "Muốn đi chậm hơn?", vuTru: "Bước vào vũ trụ", giua: "hoặc", thuVien: "đọc trong Thư viện" },
  // Lối vào từ trang chủ
  trangChuLink: "Các bài khám phá →",
  trangChuMucEyebrow: "Các bài khám phá · miễn phí",
  trangChuMucTitle: "6 bài ngắn để hiểu mình hơn",
  trangChuMucLead:
    "Mỗi bài vài phút, không cần đăng ký. Chọn bài bạn muốn, không cần làm hết. Kết quả là điểm khởi đầu để tự quan sát, không phải chẩn đoán hay nhãn cố định.",
  trangChuNut: "Xem các bài khám phá",
};

export const CAC_BAI: BaiKhamPha[] = [
  {
    dao: "Tâm",
    ten: "Thời tiết cảm xúc",
    manhGhep: "Mảnh ghép Cảm xúc",
    meta: "12 câu · khoảng 3 phút",
    moTa: "Nhìn lại cách bạn nhận diện, đón nhận, dừng lại và điều chỉnh cảm xúc trong 7 ngày gần đây.",
    href: "/kham-pha/thoi-tiet-cam-xuc",
    nut: "Làm Thời tiết cảm xúc",
  },
  {
    dao: "Trí",
    ten: "La bàn giá trị",
    manhGhep: "Mảnh ghép Giá trị",
    meta: "10 thẻ · 2 câu tùy chọn · khoảng 3–5 phút",
    moTa: "Tự xác định điều bạn coi trọng và điều bạn muốn ưu tiên trong giai đoạn này. Không thẻ nào tốt hơn thẻ nào.",
    href: "/kham-pha/la-ban-gia-tri",
    nut: "Mở La bàn giá trị",
  },
  {
    dao: "Thân",
    ten: "Nhịp cơ thể",
    manhGhep: "Mảnh ghép Cơ thể",
    meta: "12 câu · khoảng 3–5 phút",
    moTa: "Tự quan sát giấc nghỉ, sức lực và cách bạn lắng nghe, đáp ứng nhu cầu cơ thể trong 7 ngày qua.",
    href: "/kham-pha/nhip-co-the",
    nut: "Làm Nhịp cơ thể",
  },
  {
    dao: "Trí",
    ten: "Lăng kính tư duy",
    manhGhep: "Mảnh ghép Tư duy",
    meta: "8 tình huống · khoảng 6–8 phút",
    moTa: "Tình huống đời thường hai bước để thực hành tách dữ kiện, nhìn nhiều góc, kiểm chứng và cập nhật nhận định.",
    href: "/kham-pha/lang-kinh-tu-duy",
    nut: "Mở Lăng kính tư duy",
  },
  {
    dao: "Trí",
    ten: "Chân dung tính cách",
    manhGhep: "Mảnh ghép Tính cách",
    meta: "20 phát biểu · khoảng 4–6 phút",
    moTa: "Tự mô tả xu hướng của bạn trên 5 chiều tính cách, dựa trên thang Mini-IPIP.",
    href: "/kham-pha/chan-dung-tinh-cach",
    nut: "Làm Chân dung tính cách",
  },
  {
    dao: "Tâm",
    ten: "Bản đồ nội tâm",
    manhGhep: "Mảnh ghép Gắn bó",
    meta: "12 câu · khoảng 5 phút",
    moTa: "Những xu hướng đang nổi bật trong cách bạn gắn bó và ứng xử với người khác, trong tình yêu, công việc và các quyết định hằng ngày.",
    href: "/kham-pha/ban-do-noi-tam",
    nut: "Mở Bản đồ nội tâm",
  },
];
