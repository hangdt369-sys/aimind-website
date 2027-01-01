// Hai ngôn ngữ của web: tiếng Việt (gốc) và tiếng Anh (/en).
// Chữ của thanh menu, chân trang và nút VI/EN nằm ở đây. Chữ từng trang nằm ở file dữ liệu riêng của trang đó.

export type NgonNgu = "vi" | "en";

/** Bài viết đã có đủ hai bản. Dịch thêm bài thì thêm một dòng ở đây. */
export const CAP_BAI: { vi: string; en: string }[] = [
  { vi: "/than/cham-soc/gua-sha-co-tac-dung-gi", en: "/en/articles/gua-sha-benefits" },
  { vi: "/than/cham-soc/con-lan-massage-co-tac-dung-gi", en: "/en/articles/massage-roller-benefits" },
  { vi: "/than/cham-soc/chai-kho-co-tac-dung-gi", en: "/en/articles/dry-brushing-benefits" },
  { vi: "/than/cham-soc/luoc-massage-da-dau-co-tac-dung-gi", en: "/en/articles/scalp-massager-benefits" },
  { vi: "/kien-thuc/bai-viet/burnout-khong-phai-do-lam-nhieu", en: "/en/articles/what-is-burnout" },
  { vi: "/kien-thuc/bai-viet/giac-ngu-va-suc-khoe-tam-than", en: "/en/articles/insomnia-and-mood" },
  { vi: "/kien-thuc/bai-viet/cam-xuc-bi-kim-nen-di-dau", en: "/en/articles/bottling-up-emotions" },
  { vi: "/kien-thuc/bai-viet/tai-sao-ban-khong-the-noi-khong", en: "/en/articles/how-to-say-no" },
  { vi: "/kien-thuc/bai-viet/dopamine-va-nhung-nguoi-gay-nghien", en: "/en/articles/dopamine-wanting-vs-liking" },
  { vi: "/kien-thuc/bai-viet/ngon-ngu-co-the-khi-tam-tri-tu-choi", en: "/en/articles/where-emotions-live-in-the-body" },
  { vi: "/kien-thuc/bai-viet/hoi-chung-ke-mao-danh-imposter-syndrome", en: "/en/articles/imposter-syndrome" },
  { vi: "/kien-thuc/bai-viet/tai-sao-khoc-khong-phai-yeu-duoi", en: "/en/articles/is-crying-good-for-you" },
  { vi: "/kien-thuc/bai-viet/vong-lap-thoi-quen", en: "/en/articles/habit-loop" },
  { vi: "/kien-thuc/bai-viet/y-chi-khong-du-thay-doi-hanh-vi", en: "/en/articles/why-willpower-is-not-enough" },
  { vi: "/kien-thuc/bai-viet/khi-cau-toan-tro-thanh-cai-bay", en: "/en/articles/perfectionism" },
  { vi: "/kien-thuc/bai-viet/he-than-kinh-dang-bao-ve-ban", en: "/en/articles/nervous-system-under-stress" },
  { vi: "/kien-thuc/bai-viet/con-ngoan-va-cai-gia-phai-tra", en: "/en/articles/the-good-child" },
  { vi: "/kien-thuc/bai-viet/tu-pha-hoai-va-khoa-hoc-dang-sau", en: "/en/articles/self-sabotage" },
  { vi: "/kien-thuc/bai-viet/ranh-gioi-khong-phai-lanh-lung", en: "/en/articles/healthy-boundaries" },
  { vi: "/kien-thuc/bai-viet/tu-trong-va-tu-ai-nguoi-viet-hay-nham", en: "/en/articles/self-respect-or-wounded-pride" },
  { vi: "/kien-thuc/bai-viet/4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he", en: "/en/articles/attachment-styles" },
  { vi: "/kien-thuc/bai-viet/gan-bo-ne-tranh-khi-gan-gui-cam-thay-nguy-hiem", en: "/en/articles/avoidant-attachment" },
  { vi: "/kien-thuc/bai-viet/neuroplasticity-nao-bo-co-the-thay-doi", en: "/en/articles/neuroplasticity" },
  { vi: "/kien-thuc/bai-viet/hanh-phuc-that-su-den-tu-dau", en: "/en/articles/where-does-happiness-come-from" },
  { vi: "/kien-thuc/bai-viet/enneagram-type-2-cho-di-de-duoc-yeu", en: "/en/articles/enneagram-type-2" },
  { vi: "/kien-thuc/bai-viet/thiet-lap-muc-tieu-bang-khoa-hoc-nao", en: "/en/articles/how-to-set-goals" },
  { vi: "/kien-thuc/bai-viet/huong-noi-hay-ne-tranh-su-khac-biet", en: "/en/articles/introvert-or-avoidant" },
  { vi: "/kien-thuc/bai-viet/tai-sao-ban-cu-thu-hut-cung-mot-kieu-nguoi", en: "/en/articles/falling-for-the-same-type" },
  { vi: "/kien-thuc/bai-viet/biet-minh-va-hieu-minh", en: "/en/articles/understanding-yourself" },
  { vi: "/kien-thuc/bai-viet/gan-bo-lo-lang-khi-yeu-dong-nghia-voi-so-mat", en: "/en/articles/anxious-attachment" },
  { vi: "/kien-thuc/bai-viet/tai-sao-ban-yeu-theo-cach-ba-me-yeu-nhau", en: "/en/articles/loving-like-our-parents" },
  { vi: "/kien-thuc/bai-viet/tach-quan-sat-khoi-dien-giai-kiem-tra-cau-chuyen-trong-dau", en: "/en/articles/observation-vs-interpretation" },
  { vi: "/kien-thuc/bai-viet/enneagram-va-shadow-khi-diem-manh-la-diem-mu", en: "/en/articles/strengths-and-blind-spots" },
  { vi: "/kien-thuc/bai-viet/trauma-the-he-nhung-gi-cha-me-chua-chua-lanh", en: "/en/articles/generational-trauma" },
  { vi: "/kien-thuc/bai-viet/tu-duy-phan-bien-la-gi-khong-phai-hoai-nghi-moi-thu", en: "/en/articles/critical-thinking" },
  { vi: "/kien-thuc/bai-viet/biet-type-van-khong-thay-doi-duoc", en: "/en/articles/knowing-your-type-is-not-enough" },
  { vi: "/kien-thuc/bai-viet/gan-bo-hon-loan-khi-yeu-la-chay-tron", en: "/en/articles/disorganized-attachment" },
  { vi: "/kien-thuc/bai-viet/khi-ly-le-bao-ve-niem-tin-thien-kien-va-diem-mu", en: "/en/articles/confirmation-bias" },
  { vi: "/kien-thuc/bai-viet/bong-toi-noi-tam-dang-dieu-khien-ban", en: "/en/articles/shadow-self" },
  { vi: "/kien-thuc/bai-viet/sang-chan-tam-ly-khong-chi-o-trong-ky-uc", en: "/en/articles/trauma-and-the-body" },
  { vi: "/kien-thuc/bai-viet/type-4-hay-type-2-cach-phan-biet", en: "/en/articles/type-4-or-type-2" },
  { vi: "/kien-thuc/bai-viet/tai-sao-ban-khong-chi-bi-thu-hut-ma-con-tai-tao", en: "/en/articles/repeating-relationship-patterns" },
  { vi: "/kien-thuc/bai-viet/khi-ban-thay-minh-trong-nhieu-mo-thuc", en: "/en/articles/why-every-type-fits" },
  { vi: "/kien-thuc/bai-viet/mo-thuc-noi-tam-co-ban", en: "/en/articles/inner-patterns" },
  { vi: "/kien-thuc/bai-viet/vi-sao-hay-cau-voi-nguoi-than", en: "/en/articles/why-we-snap-at-family" },
  { vi: "/kien-thuc/bai-viet/con-nha-nguoi-ta", en: "/en/articles/the-kid-next-door" },
  { vi: "/kien-thuc/bai-viet/nguoi-ganh-ca-nha", en: "/en/articles/carrying-the-whole-family" },
  { vi: "/kien-thuc/bai-viet/tuyen-uc-la-gi", en: "/en/articles/what-is-the-thymus" },
  { vi: "/kien-thuc/bai-viet/ngoi-thang-ma-lung-van-gu", en: "/en/articles/why-your-back-keeps-slouching" },
  { vi: "/kien-thuc/bai-viet/co-hoanh-vi-sao-hit-sau-van-thieu-hoi", en: "/en/articles/diaphragm-and-shortness-of-breath" },
  { vi: "/kien-thuc/bai-viet/vi-sao-moi-nghi-ma-co-the-da-phan-ung", en: "/en/articles/how-thoughts-affect-the-body" },
  { vi: "/kien-thuc/bai-viet/tap-cham-ma-cang-tap-cang-met", en: "/en/articles/why-exercise-makes-you-more-tired" },
  { vi: "/kien-thuc/bai-viet/cung-nhin-an-nguoi-khoe-nguoi-ru-ra", en: "/en/articles/why-fasting-suits-some-people" },
  { vi: "/kien-thuc/bai-viet/vi-sao-me-phim-kinh-di-roi-het-thich", en: "/en/articles/why-people-love-horror-films" },
  { vi: "/kien-thuc/bai-viet/kinh-nguyet-deu-ma-noi-tiet-hut-hoi", en: "/en/articles/regular-periods-but-low-hormones" },
  { vi: "/kien-thuc/bai-viet/dich-mat-thai-doc-hormone-lao-hoa", en: "/en/articles/bile-detox-hormones-ageing" },
  { vi: "/kien-thuc/bai-viet/benh-tat-la-van-de-ve-an-uong", en: "/en/articles/illness-and-how-we-eat" },
];

/** Trang đã có đủ hai bản. Thêm trang tiếng Anh mới thì thêm một dòng ở đây. */
export const CAP_TRANG: { vi: string; en: string }[] = [
  { vi: "/", en: "/en" },
  { vi: "/kham-pha", en: "/en/explore" },
  { vi: "/lien-he", en: "/en/contact" },
  { vi: "/kham-pha/ban-do-noi-tam", en: "/en/explore/inner-map" },
  { vi: "/kham-pha/ket-qua", en: "/en/explore/inner-map/result" },
  { vi: "/thuc-hanh", en: "/en/practice" },
  { vi: "/thu-vien", en: "/en/articles" },
  ...CAP_BAI,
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

/**
 * Có nên mời khách xem bản tiếng Anh không: máy không đặt tiếng Việt và múi giờ ở ngoài Việt Nam.
 * Chỉ mời, không tự chuyển trang: Google khuyên tránh tự chuyển, và người Việt ở nước ngoài vẫn đọc được tiếng Việt ngay.
 */
export function nenMoiTiengAnh(ngonNguMay: readonly string[], muiGio: string): boolean {
  const coTiengViet = ngonNguMay.some((n) => n.toLowerCase().startsWith("vi"));
  return ngonNguMay.length > 0 && !coTiengViet && !["Asia/Ho_Chi_Minh", "Asia/Saigon"].includes(muiGio);
}

export const MOI_TIENG_ANH = {
  coBan: { loi: "This page is also in English.", nut: "Read in English" },
  chuaCo: { loi: "This page is in Vietnamese. AIMIND is also in English.", nut: "Go to English site" },
  dong: "Stay in Vietnamese",
};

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
    { label: "Articles", href: "/en/articles" },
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
      { label: "Articles", href: "/en/articles", hinh: "sach" },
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
      thuVien: "Articles",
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
