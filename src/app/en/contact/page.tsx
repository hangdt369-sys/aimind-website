import type { Metadata } from "next";
import LienHe from "@/components/trang/LienHe";
import { LIEN_HE } from "@/data/lien-he";

const TITLE = `${LIEN_HE.en.title} | AIMIND`;

export const metadata: Metadata = {
  title: TITLE,
  description: LIEN_HE.en.lead,
  openGraph: { title: TITLE, description: LIEN_HE.en.lead, locale: "en_US" },
  twitter: { card: "summary_large_image", title: TITLE, description: LIEN_HE.en.lead },
};

export default function EnContactPage() {
  return <LienHe lang="en" />;
}
