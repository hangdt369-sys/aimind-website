import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Cho phép mọi trình thu thập (gồm Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot).
// Chỉ chặn đường dẫn API và trang kết quả cá nhân của bài test.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/kham-pha/ket-qua", "/kham-pha/thoi-tiet-cam-xuc/ket-qua", "/kham-pha/la-ban-gia-tri/ket-qua", "/kham-pha/nhip-co-the/ket-qua", "/kham-pha/lang-kinh-tu-duy/ket-qua", "/kham-pha/chan-dung-tinh-cach/ket-qua", "/khoang-troi-chung"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
