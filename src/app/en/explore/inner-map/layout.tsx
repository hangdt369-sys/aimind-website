import type { Metadata } from "next";

const TITLE = "Inner Map: a free self-observation test | AIMIND";
const DESCRIPTION = "12 questions that suggest which of your reactions may be repeating in daily life. Free, about 5 minutes.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, locale: "en_US" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
