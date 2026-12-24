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
  /** Hoạt cảnh nhân vật, khác tranh ở trang chủ để khách gặp cảnh mới. */
  anh: string;
}

export const DAO_THU_TU: Dao[] = ["Thân", "Tâm", "Trí"];

export const CAC_BAI_TEXT = {
  metaTitle: "Các bài khám phá | AIMIND",
  metaDescription:
    "Sáu bài tự quan sát của AIMIND: ngắn, miễn phí, không cần tài khoản, không chẩn đoán. Chọn bài bạn muốn, không cần làm hết.",
  title: "Các bài khám phá",
  lead:
    "Sáu bài trắc nghiệm ngắn để tự quan sát mình. Làm bài nào trước cũng được, không cần làm hết. Kết quả hiện ngay và không phải chẩn đoán.",
  altDau: "Năm nhân vật của AIMIND trong một thư viện nhiều nắng, mỗi người chọn một cuốn sách",
  hinhMinhHoa: "Hình minh họa",
  dao: {
    Thân: { ten: "Thân", giaiThich: "Giấc nghỉ, sức lực và tín hiệu của cơ thể." },
    Tâm: { ten: "Tâm", giaiThich: "Cảm xúc và cách bạn gắn bó với người khác." },
    Trí: { ten: "Trí", giaiThich: "Điều bạn coi trọng, cách bạn nghĩ và tính cách." },
  } as Record<Dao, { ten: string; giaiThich: string }>,
  cuoiTrang: {
    manhGhep: "Trong vũ trụ AIMIND, bạn có một tiểu hành tinh riêng. Làm xong bài nào, một mảnh ghép của bài đó sẽ mở ra ở đấy.",
    truoc: "Muốn đi chậm hơn?",
    vuTru: "Bước vào vũ trụ",
    giua: "hoặc",
    thuVien: "đọc trong Thư viện",
  },
};

export const CAC_BAI: BaiKhamPha[] = [
  {
    dao: "Tâm",
    ten: "Thời tiết cảm xúc",
    manhGhep: "Mảnh ghép Cảm xúc",
    meta: "12 câu · khoảng 3 phút",
    moTa: "Nhìn lại cách bạn nhận diện, đón nhận, dừng lại và điều chỉnh cảm xúc trong 7 ngày gần đây.",
    href: "/kham-pha/thoi-tiet-cam-xuc",
    anh: "/anh/kham-pha/sh-11_bai_3x2_v1.jpg",
    nut: "Làm Thời tiết cảm xúc",
  },
  {
    dao: "Trí",
    ten: "La bàn giá trị",
    manhGhep: "Mảnh ghép Giá trị",
    meta: "10 thẻ · 2 câu tùy chọn · khoảng 3–5 phút",
    moTa: "Tự xác định điều bạn coi trọng và điều bạn muốn ưu tiên trong giai đoạn này. Không thẻ nào tốt hơn thẻ nào.",
    href: "/kham-pha/la-ban-gia-tri",
    anh: "/anh/kham-pha/sh-12_bai_3x2_v1.jpg",
    nut: "Mở La bàn giá trị",
  },
  {
    dao: "Thân",
    ten: "Nhịp cơ thể",
    manhGhep: "Mảnh ghép Cơ thể",
    meta: "12 câu · khoảng 3–5 phút",
    moTa: "Tự quan sát giấc nghỉ, sức lực và cách bạn lắng nghe, đáp ứng nhu cầu cơ thể trong 7 ngày qua.",
    href: "/kham-pha/nhip-co-the",
    anh: "/anh/kham-pha/sh-08_bai_3x2_v1.jpg",
    nut: "Làm Nhịp cơ thể",
  },
  {
    dao: "Trí",
    ten: "Lăng kính tư duy",
    manhGhep: "Mảnh ghép Tư duy",
    meta: "8 tình huống · khoảng 6–8 phút",
    moTa: "Tình huống đời thường hai bước để thực hành tách dữ kiện, nhìn nhiều góc, kiểm chứng và cập nhật nhận định.",
    href: "/kham-pha/lang-kinh-tu-duy",
    anh: "/anh/kham-pha/sh-07_bai_3x2_v1.jpg",
    nut: "Mở Lăng kính tư duy",
  },
  {
    dao: "Trí",
    ten: "Chân dung tính cách",
    manhGhep: "Mảnh ghép Tính cách",
    meta: "20 phát biểu · khoảng 4–6 phút",
    moTa: "Tự mô tả xu hướng của bạn trên 5 chiều tính cách, dựa trên thang Mini-IPIP.",
    href: "/kham-pha/chan-dung-tinh-cach",
    anh: "/anh/kham-pha/sh-06_bai_3x2_v1.jpg",
    nut: "Làm Chân dung tính cách",
  },
  {
    dao: "Tâm",
    ten: "Bản đồ nội tâm",
    manhGhep: "Mảnh ghép Gắn bó",
    meta: "12 câu · khoảng 5 phút",
    moTa: "Những xu hướng đang nổi bật trong cách bạn gắn bó và ứng xử với người khác, trong tình yêu, công việc và các quyết định hằng ngày.",
    href: "/kham-pha/ban-do-noi-tam",
    anh: "/anh/kham-pha/sh-03_bai_3x2_v1.jpg",
    nut: "Mở Bản đồ nội tâm",
  },
];
