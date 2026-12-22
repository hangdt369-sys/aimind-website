import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { PILLAR_META, PILLAR_TOPICS } from "@/lib/pillar-topics";
import { getBlogPosts } from "@/lib/blog";
import { LIBRARY_CATEGORIES } from "@/lib/library";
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

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: absoluteUrl(path === "/" ? "" : path),
  }));

  const testPages: MetadataRoute.Sitemap = CAC_BAI.map((bai) => ({
    url: absoluteUrl(bai.href),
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

  return [...staticPages, ...testPages, ...libraryPages, ...articlePages, ...topicPages, ...blogPages];
}
