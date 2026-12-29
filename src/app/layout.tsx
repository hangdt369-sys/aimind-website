import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ThanhDuoi from "@/components/shared/ThanhDuoi";
import KhungChat, { type SanPhamChat } from "@/components/chat/KhungChat";
import { Analytics } from "@vercel/analytics/next";
import Clarity from "@/components/shared/Clarity";
import ClickTracker from "@/components/shared/ClickTracker";
import { FOUNDER, SITE_NAME, SITE_URL, jsonLdString } from "@/lib/site";
import { BRAND_TAGLINE } from "@/data/brand";

/** Cửa hàng chưa mở nên khung chat chưa có sản phẩm nào để đặt. */
const KHONG_BAN: SanPhamChat[] = [];

const organizationJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "AIMIND là nền tảng khám phá và phát triển bản thân, giúp bạn quan sát những xu hướng hành vi và vòng lặp cảm xúc trong trải nghiệm hiện tại.",
    founder: { "@type": "Person", name: FOUNDER.name, url: FOUNDER.url },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "vi",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // "./" để mỗi trang tự có canonical đúng đường dẫn của nó (trang nào khai báo riêng sẽ ghi đè).
  alternates: { canonical: "./" },
  title: `AIMIND — ${BRAND_TAGLINE.replace(/\.$/, "")}`,
  description:
    "AIMIND là nền tảng khám phá và phát triển bản thân, giúp bạn quan sát những xu hướng hành vi và vòng lặp cảm xúc trong trải nghiệm hiện tại.",
  keywords: [
    "bản đồ nội tâm",
    "phát triển bản thân",
    "tâm lý học",
    "mô thức hành vi",
    "tự nhận thức",
    "awareness intelligence",
  ],
  openGraph: {
    title: `AIMIND — ${BRAND_TAGLINE.replace(/\.$/, "")}`,
    description:
      "Bài test Bản đồ Nội Tâm miễn phí — gợi ý những xu hướng nổi bật trong câu trả lời để bạn tiếp tục tự quan sát.",
    locale: "vi_VN",
    type: "website",
    siteName: "AIMIND",
  },
  twitter: {
    card: "summary_large_image",
    title: `AIMIND — ${BRAND_TAGLINE.replace(/\.$/, "")}`,
    description: "Nền tảng khám phá bản thân dành cho người Việt.",
  },
  robots: { index: true, follow: true },
  // Xác minh quyền sở hữu trong Google Search Console (thẻ HTML).
  verification: { google: "z1wLwknho2-bvFxf_90GJnqMT8AMJLOEQcExMGCwkfs" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="h-full" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="min-h-full flex flex-col antialiased"
        style={{ fontFamily: "'Be Vietnam Pro', sans-serif", margin: 0, padding: 0 }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(organizationJsonLd) }}
        />
        <Navbar />
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {children}
        </div>
        <Footer />
        <ThanhDuoi />
        <KhungChat sanPham={KHONG_BAN} />
        <Analytics />
        <Clarity />
        <ClickTracker />
      </body>
    </html>
  );
}
