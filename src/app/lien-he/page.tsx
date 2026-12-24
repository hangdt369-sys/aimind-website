import type { Metadata } from "next";
import LienHe from "@/components/trang/LienHe";
import { LIEN_HE } from "@/data/lien-he";

const TITLE = "Liên hệ | AIMIND";

export const metadata: Metadata = {
  title: TITLE,
  description: LIEN_HE.vi.lead,
  openGraph: { title: TITLE, description: LIEN_HE.vi.lead },
  twitter: { card: "summary_large_image", title: TITLE, description: LIEN_HE.vi.lead },
};

export default function LienHePage() {
  return <LienHe lang="vi" />;
}
