// Cấu hình dùng chung cho SEO/GEO (canonical, sitemap, JSON-LD).
// Đặt cố định theo tên miền chính để canonical không phụ thuộc biến môi trường.
export const SITE_URL = "https://www.aimind.com.vn";
export const SITE_NAME = "AIMIND";

export const FOUNDER = {
  name: "Hanna Dang",
  url: `${SITE_URL}/ve-chung-toi/doi-ngu`,
};

export function absoluteUrl(path = "") {
  return `${SITE_URL}${path}`;
}

// Chuyển object JSON-LD thành chuỗi an toàn để nhúng vào <script>.
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
