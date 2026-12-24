import type { Metadata } from "next";
import DanhSachBai from "@/components/trang/DanhSachBai";
import { CAC_BAI_TEXT_EN as T } from "@/data/cac-bai-kham-pha-en";

export const metadata: Metadata = {
  title: T.metaTitle,
  description: T.metaDescription,
  openGraph: { title: T.metaTitle, description: T.metaDescription, locale: "en_US" },
  twitter: { card: "summary_large_image", title: T.metaTitle, description: T.metaDescription },
};

export default function EnExplorePage() {
  return <DanhSachBai lang="en" />;
}
