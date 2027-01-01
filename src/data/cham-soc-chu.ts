// Chữ khung của bài chăm sóc cơ thể, hai ngôn ngữ. Nội dung bài nằm ở content/cham-soc và content/cham-soc-en.
// Bản tiếng Anh: đề xuất 28/12/2026, chờ Hanna duyệt.
import type { NgonNgu } from "@/data/ngon-ngu";

export const CHAM_SOC_CHU = {
  vi: {
    veDau: { href: "/than#cham-soc-co-the", ten: "Thân · Chăm sóc cơ thể" },
    chiMuc: [{ ten: "Trang chủ", href: "" }, { ten: "Thân", href: "/than" }],
    locale: "vi_VN",
    phutDoc: "phút đọc",
    hinhMinhHoa: "Hình minh họa",
    yChinh: "Ý chính",
    trongBai: "Trong bài này",
    dong: "Phương Đông gìn giữ",
    tay: "Khoa học ghi nhận",
    hoiDap: "Câu hỏi thường gặp",
    nguon: "Nguồn tham khảo",
    nguonDong: "Truyền thống phương Đông",
    nguonNay: "Nghiên cứu và chuyên môn hiện đại",
    docNguon: "Đọc nguồn",
    loai: "Loại",
    docTiep: "Đọc tiếp trong Thân",
    luuY:
      "Bài viết để hiểu và tự chăm sóc, không thay lời khuyên của bác sĩ. Nếu bạn đang mang thai, đang điều trị bệnh hoặc dùng thuốc hằng ngày, hãy hỏi bác sĩ một câu trước khi bắt đầu.",
  },
  en: {
    veDau: { href: "/en/articles", ten: "Articles · Body care" },
    chiMuc: [{ ten: "Home", href: "/en" }, { ten: "Articles", href: "/en/articles" }],
    locale: "en_US",
    phutDoc: "min read",
    hinhMinhHoa: "Illustration",
    yChinh: "In short",
    trongBai: "In this article",
    dong: "What the East has kept",
    tay: "What science has found",
    hoiDap: "Frequently asked questions",
    nguon: "Sources",
    nguonDong: "Eastern tradition",
    nguonNay: "Modern research and expertise",
    docNguon: "Read the source",
    loai: "Type",
    docTiep: "Keep reading",
    luuY:
      "This article is for understanding and self-care, and does not replace a doctor's advice. If you are pregnant, being treated for an illness or taking daily medication, check with a doctor before you start.",
  },
} satisfies Record<NgonNgu, unknown>;

/** Trang danh sách /en/articles. */
export const BAI_VIET_EN = {
  metaTitle: "Articles on caring for body and mind | AIMIND",
  metaDescription: "Easy-to-read articles on burnout, sleep, emotions, love, family and body care, where Eastern tradition meets current research, with every source listed.",
  title: "Articles",
  lead: "Everyday questions, told in plain words, with every source listed. Every article is free to read.",
  /** Các nhóm bài Thư viện trên trang danh sách, xếp theo nhãn `the` của bài. */
  nhomTamTri: [
    { ten: "Understanding yourself", the: ["Self-awareness", "Patterns", "Critical thinking"] },
    { ten: "Love and family", the: ["Relationships", "Family", "Boundaries"] },
    { ten: "Emotions, work and the brain", the: ["Emotions", "Work", "Sleep", "The brain"] },
    { ten: "The body and health", the: ["Body"] },
  ],
  nhom: "Body care",
  conLai: "Prefer to read in Vietnamese?",
  nutThuVien: "Open the Vietnamese library",
};

/** Phần chữ riêng của bài Thư viện bản tiếng Anh. */
export const BAI_SAU_EN = {
  ve: "Articles",
  luuY:
    "This article is here to help you understand and observe yourself. It is not a diagnosis and does not replace professional advice. If difficulties last or affect your daily life, please see a doctor or a psychologist.",
  moiTieuDe: "Want a closer look at yourself?",
  moiCuoi: "Free, and not a diagnosis.",
  docTiep: "Keep reading",
};
