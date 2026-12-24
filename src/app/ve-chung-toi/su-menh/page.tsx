import type { Metadata } from "next";
import SuMenh from "@/components/trang/SuMenh";
import { SU_MENH } from "@/data/su-menh";

const anh = SU_MENH.dau.anh;

export const metadata: Metadata = {
  title: SU_MENH.title,
  description: SU_MENH.description,
  alternates: { canonical: "/ve-chung-toi/su-menh" },
  openGraph: {
    title: SU_MENH.title,
    description: SU_MENH.description,
    url: "/ve-chung-toi/su-menh",
    images: [{ url: anh.src, width: 2000, height: 1000, alt: anh.alt }],
  },
};

export default function SuMenhPage() {
  return <SuMenh />;
}
