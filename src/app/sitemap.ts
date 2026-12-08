import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { getBlogPosts } from "@/lib/blog";
import { LIBRARY_CATEGORIES } from "@/lib/library";
import { absoluteUrl } from "@/lib/site";

// Chỉ liệt kê trang muốn được lập chỉ mục.
// Không đưa vào: /api, /kham-pha/ket-qua, /than, /tam, /tri và /hoc-cung-aimind (đang noindex),
// cùng các trang con của Thân/Tâm/Trí (chờ quyết định có lập chỉ mục hay không).
const STATIC_PATHS = [
  "/",
  "/kham-pha/ban-do-noi-tam",
  "/kien-thuc/bai-viet",
  "/blog",
  "/thu-vien",
  "/chuyen-gia",
  "/coaching",
  "/ve-chung-toi/su-menh",
  "/ve-chung-toi/doi-ngu",
  "/ve-chung-toi/phuong-phap",
  "/hanh-trinh/khoa-hoc",
  "/hanh-trinh/ban-do-noi-tam-chuyen-sau",
  "/thuc-hanh",
  "/dong-hanh",
  "/lien-he",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: absoluteUrl(path === "/" ? "" : path),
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

  const blogPages: MetadataRoute.Sitemap = getBlogPosts().map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
  }));

  return [...staticPages, ...libraryPages, ...articlePages, ...blogPages];
}
