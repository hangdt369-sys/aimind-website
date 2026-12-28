import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { PILLAR_META, PILLAR_TOPICS } from "@/lib/pillar-topics";
import { getBlogPosts } from "@/lib/blog";
import { duongDanChamSoc, getBaiChamSoc } from "@/lib/cham-soc";
import { LIBRARY_CATEGORIES } from "@/lib/library";
import { CAP_BAI, CAP_TRANG } from "@/data/ngon-ngu";
import { absoluteUrl } from "@/lib/site";
import { CAC_BAI } from "@/data/cac-bai-kham-pha";

// Chỉ liệt kê trang muốn được lập chỉ mục.
// Không đưa vào: /api, /kham-pha/ket-qua (noindex, chứa kết quả cá nhân),
// 08/12/2026: Hanna duyệt rà văn bản và cho thêm các trang chủ đề con của Thân/Tâm/Trí vào sitemap.
// 08/12/2026: Hanna quyết định gỡ noindex cho /than, /tam, /tri, /hoc-cung-aimind.
// 09/12/2026: Hanna quyết định ẩn Khóa học, Coaching, Đồng hành, Chuyên gia và Học cùng AIMIND
// (đảo lại quyết định gỡ noindex /hoc-cung-aimind ngày 08/12). Mở lại khi sẵn sàng.
// 22/12/2026: Hằng duyệt thêm đủ 6 bài khám phá. Lấy từ cùng danh mục với trang /kham-pha
// (src/data/cac-bai-kham-pha.ts) để sitemap không lệch khi danh mục đổi.
const STATIC_PATHS = [
  "/",
  "/kham-pha",
  ...CAC_BAI.map((bai) => bai.href),
  "/blog",
  "/thu-vien",
  "/ve-chung-toi/su-menh",
  "/ve-chung-toi/phuong-phap",
  "/than",
  "/tam",
  "/tri",
  "/thuc-hanh",
  "/lien-he",
];

const diaChi = (path: string) => absoluteUrl(path === "/" ? "" : path);

// Trang có đủ hai bản thì báo cho Google biết hai địa chỉ là một trang ở hai ngôn ngữ (hreflang).
// Trang kết quả không nằm trong STATIC_PATHS nên bản tiếng Anh của nó cũng không vào sitemap.
const CAP_LAP_CHI_MUC = CAP_TRANG.filter((cap) => STATIC_PATHS.includes(cap.vi));
const hreflang = (cap: { vi: string; en: string }) => ({
  // x-default: người tìm bằng ngôn ngữ khác (Hàn, Đức...) được Google đưa tới bản tiếng Anh.
  alternates: { languages: { vi: diaChi(cap.vi), en: diaChi(cap.en), "x-default": diaChi(cap.en) } },
});

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => {
    const cap = CAP_LAP_CHI_MUC.find((c) => c.vi === path);
    return { url: diaChi(path), ...(cap && hreflang(cap)) };
  });

  const englishPages: MetadataRoute.Sitemap = CAP_LAP_CHI_MUC.map((cap) => ({
    url: diaChi(cap.en),
    ...hreflang(cap),
  }));

  const libraryPages: MetadataRoute.Sitemap = LIBRARY_CATEGORIES.map((category) => ({
    url: absoluteUrl(`/thu-vien/${category.slug}`),
  }));

  // lastModified chỉ có khi bài khai báo ngày; không dùng ngày build để tránh báo sai.
  const articlePages: MetadataRoute.Sitemap = articles.map((article) => {
    const modified = article.dateModified ?? article.datePublished;
    return {
      url: absoluteUrl(`/kien-thuc/bai-viet/${article.slug}`),
      ...(modified && { lastModified: new Date(modified) }),
    };
  });

  const topicPages: MetadataRoute.Sitemap = PILLAR_TOPICS.map((topic) => ({
    url: absoluteUrl(`${PILLAR_META[topic.pillar].href}/${topic.slug}`),
  }));

  const blogPages: MetadataRoute.Sitemap = getBlogPosts().map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
  }));

  const chamSocPages: MetadataRoute.Sitemap = (["vi", "en"] as const).flatMap((lang) => getBaiChamSoc(lang).map((bai) => {
    const path = duongDanChamSoc(bai.slug, lang);
    const cap = CAP_BAI.find((c) => c[lang] === path);
    return {
      url: absoluteUrl(path),
      lastModified: new Date(bai.ngay),
      images: [bai.anhBia, ...bai.khoi.flatMap((k) => (k.loai === "anh" || k.loai === "tom-tat" ? [k] : []))].map((h) => absoluteUrl(h.src)),
      ...(cap && hreflang(cap)),
    };
  }));

  return [...staticPages, ...englishPages, ...libraryPages, ...articlePages, ...topicPages, ...blogPages, ...chamSocPages];
}
