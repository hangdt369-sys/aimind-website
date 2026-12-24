// Hai ngôn ngữ của web: tiếng Việt (gốc) và tiếng Anh (/en).
// Chữ của thanh menu, chân trang và nút VI/EN nằm ở đây. Chữ từng trang nằm ở file dữ liệu riêng của trang đó.

export type NgonNgu = "vi" | "en";

/** Trang đã có đủ hai bản. Thêm trang tiếng Anh mới thì thêm một dòng ở đây. */
export const CAP_TRANG: { vi: string; en: string }[] = [
  { vi: "/", en: "/en" },
  { vi: "/kham-pha", en: "/en/explore" },
  { vi: "/lien-he", en: "/en/contact" },
  { vi: "/kham-pha/ban-do-noi-tam", en: "/en/explore/inner-map" },
  { vi: "/kham-pha/ket-qua", en: "/en/explore/inner-map/result" },
  { vi: "/thuc-hanh", en: "/en/practice" },
];

export function ngonNguCua(pathname: string): NgonNgu {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "vi";
}

/** Trang tương ứng ở ngôn ngữ kia; trang chưa có bản dịch thì về trang chủ của ngôn ngữ đó. */
export function trangTuongUng(pathname: string, sang: NgonNgu): string {
  if (ngonNguCua(pathname) === sang) return pathname;
  const cap = CAP_TRANG.find((c) => c.vi === pathname || c.en === pathname);
  return cap ? cap[sang] : sang === "en" ? "/en" : "/";
}

/** Đang làm bài khám phá thì không hiện nút VI/EN: bấm nhầm sẽ mất câu trả lời. */
export function hienNutNgonNgu(pathname: string): boolean {
  return !pathname.startsWith("/kham-pha/") && !pathname.startsWith("/en/explore/");
}

export interface MucMenu {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const MENU: Record<NgonNgu, MucMenu[]> = {
  vi: [
    { label: "Trang chủ", href: "/" },
    { label: "Các bài khám phá", href: "/kham-pha" },
    {
      label: "Tri thức",
      href: "/thu-vien",
      children: [
        { label: "Thư viện", href: "/thu-vien" },
        { label: "Thân", href: "/than" },
        { label: "Tâm", href: "/tam" },
        { label: "Trí", href: "/tri" },
      ],
    },
    { label: "Blog", href: "/blog" },
    {
      label: "Về AIMIND",
      href: "/ve-chung-toi/su-menh",
      children: [
        { label: "AIMIND là gì?", href: "/ve-chung-toi/su-menh" },
        { label: "Triết lý & Phương pháp", href: "/ve-chung-toi/phuong-phap" },
      ],
    },
  ],
  en: [
    { label: "Home", href: "/en" },
    { label: "Explorations", href: "/en/explore" },
    { label: "Contact", href: "/en/contact" },
    {
      // Các trang chưa dịch: nói rõ là tiếng Việt để khách không bất ngờ.
      label: "In Vietnamese",
      href: "/thu-vien",
      children: [
        { label: "Library", href: "/thu-vien" },
        { label: "Blog", href: "/blog" },
        { label: "About AIMIND", href: "/ve-chung-toi/su-menh" },
      ],
    },
  ],
};

export const CHU_KHUNG = {
  vi: {
    logoAria: "AIMIND Universe, về trang chủ",
    nutVuTru: "Du hành vũ trụ",
    nhomNgonNgu: "Ngôn ngữ",
    chanTrang: {
      cotKhamPha: "Khám phá",
      cacBai: "Các bài khám phá",
      thuVien: "Thư viện",
      khoangTroi: "Khoảng trời chung",
      cotVe: "Về AIMIND",
      suMenh: "Sứ Mệnh",
      phuongPhap: "Phương Pháp",
      lienHe: "Liên Hệ",
      baoMat: "Chính sách bảo mật",
      dieuKhoan: "Điều khoản",
      banQuyen: "© 2026 AIMIND. Tất cả quyền được bảo lưu.",
    },
  },
  en: {
    logoAria: "AIMIND Universe, back to home",
    nutVuTru: "Travel the universe",
    nhomNgonNgu: "Language",
    chanTrang: {
      cotKhamPha: "Explore",
      cacBai: "Explorations",
      thuVien: "Library (Vietnamese)",
      khoangTroi: "The shared sky (Vietnamese)",
      cotVe: "About AIMIND",
      suMenh: "Mission (Vietnamese)",
      phuongPhap: "Method (Vietnamese)",
      lienHe: "Contact",
      baoMat: "Privacy (Vietnamese)",
      dieuKhoan: "Terms (Vietnamese)",
      banQuyen: "© 2026 AIMIND. All rights reserved.",
    },
  },
};
