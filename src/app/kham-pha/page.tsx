import type { Metadata } from "next";
import DanhSachBai from "@/components/trang/DanhSachBai";
import { CAC_BAI_TEXT as T } from "@/data/cac-bai-kham-pha";

export const metadata: Metadata = {
  title: T.metaTitle,
  description: T.metaDescription,
  alternates: { canonical: "/kham-pha" },
};

export default function KhamPhaPage() {
  return <DanhSachBai lang="vi" />;
}
