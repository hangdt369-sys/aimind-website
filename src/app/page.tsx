import type { Metadata } from "next";
import TrangChu from "@/components/trang/TrangChu";
import { TRANG_CHU } from "@/data/trang-chu";

const T = TRANG_CHU.vi;

export const metadata: Metadata = {
  title: T.metaTitle,
  description: T.metaDescription,
  openGraph: {
    title: T.ogTitle,
    description: T.ogDescription,
    images: [{ url: "/anh/og/tg-01_web-og-logo_1200x630_v2.jpg", width: 1200, height: 630, alt: T.ogAlt }],
  },
};

export default function HomePage() {
  return <TrangChu lang="vi" />;
}
