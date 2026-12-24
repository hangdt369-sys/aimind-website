import type { Metadata } from "next";
import TrangChu from "@/components/trang/TrangChu";
import { TRANG_CHU } from "@/data/trang-chu";

const T = TRANG_CHU.en;

export const metadata: Metadata = {
  title: T.metaTitle,
  description: T.metaDescription,
  openGraph: {
    title: T.ogTitle,
    description: T.ogDescription,
    locale: "en_US",
    images: [{ url: "/anh/og/tg-01_web-og-logo_1200x630_v2.jpg", width: 1200, height: 630, alt: T.ogAlt }],
  },
  twitter: { card: "summary_large_image", title: T.ogTitle, description: T.ogDescription },
};

export default function EnHomePage() {
  return <TrangChu lang="en" />;
}
