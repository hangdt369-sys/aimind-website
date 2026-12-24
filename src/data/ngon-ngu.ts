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
  /** Mục có children thì là nút mở danh sách con, không có đường dẫn riêng. */
  href?: string;
  children?: { label: string; href: string; moTa?: string }[];
}

export const MENU: Record<NgonNgu, MucMenu[]> = {
  vi: [
    { label: "Trang chủ", href: "/" },
    { label: "Các bài khám phá", href: "/kham-pha" },
    {
      label: "Thân · Tâm · Trí",
      children: [
        { label: "Thân", href: "/than", moTa: "Cơ thể, giấc nghỉ, sức lực" },
        { label: "Tâm", href: "/tam", moTa: "Cảm xúc và các mối quan hệ" },
        { label: "Trí", href: "/tri", moTa: "Cách nghĩ và điều bạn coi trọng" },
      ],
    },
    { label: "Thư viện", href: "/thu-vien" },
    { label: "Blog", href: "/blog" },
    {
      label: "Về AIMIND",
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
      children: [
        { label: "Library", href: "/thu-vien" },
        { label: "Blog", href: "/blog" },
        { label: "About AIMIND", href: "/ve-chung-toi/su-menh" },
      ],
    },
  ],
};

export type HinhThanhDuoi = "nha" | "laBan" | "sach" | "thu" | "hanhTinh";

/** Thanh bấm nhanh dưới màn hình điện thoại. */
export const THANH_DUOI: Record<NgonNgu, { aria: string; muc: { label: string; href: string; hinh: HinhThanhDuoi }[] }> = {
  vi: {
    aria: "Đi nhanh",
    muc: [
      { label: "Trang chủ", href: "/", hinh: "nha" },
      { label: "Bài khám phá", href: "/kham-pha", hinh: "laBan" },
      { label: "Thư viện", href: "/thu-vien", hinh: "sach" },
      { label: "Vũ trụ", href: "/vu-tru", hinh: "hanhTinh" },
    ],
  },
  en: {
    aria: "Quick links",
    muc: [
      { label: "Home", href: "/en", hinh: "nha" },
      { label: "Explorations", href: "/en/explore", hinh: "laBan" },
      { label: "Contact", href: "/en/contact", hinh: "thu" },
      { label: "Universe", href: "/vu-tru", hinh: "hanhTinh" },
    ],
  },
};

/** Trong vũ trụ, khi làm bài, xem kết quả hoặc thực hành thì ẩn thanh bấm nhanh để khách không bấm nhầm ra ngoài. */
export function hienThanhDuoi(pathname: string): boolean {
  return hienNutNgonNgu(pathname) && !["/vu-tru", "/thuc-hanh", "/en/practice"].includes(pathname);
}

export const CHU_KHUNG = {
  vi: {
    logoAria: "AIMIND Universe, về trang chủ",
    nutVuTru: "Du hành vũ trụ",
    menuAria: "Menu chính",
    moMenu: "Mở menu",
    dongMenu: "Đóng menu",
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
    menuAria: "Main menu",
    moMenu: "Open menu",
    dongMenu: "Close menu",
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
