import type { Metadata } from "next";
import PhuongPhap from "@/components/trang/PhuongPhap";
import { PHUONG_PHAP } from "@/data/phuong-phap";

const anh = PHUONG_PHAP.dau.anh;

export const metadata: Metadata = {
  title: PHUONG_PHAP.title,
  description: PHUONG_PHAP.description,
  alternates: { canonical: "/ve-chung-toi/phuong-phap" },
  openGraph: {
    title: PHUONG_PHAP.title,
    description: PHUONG_PHAP.description,
    url: "/ve-chung-toi/phuong-phap",
    images: [{ url: anh.src, width: 1250, height: 1000, alt: anh.alt }],
  },
};

export default function PhuongPhapPage() {
  return <PhuongPhap />;
}
