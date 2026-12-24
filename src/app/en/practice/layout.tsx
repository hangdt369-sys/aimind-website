import type { Metadata } from "next";

const TITLE = "Pattern Observation Journal | AIMIND";

export const metadata: Metadata = {
  title: TITLE,
  description: "A few short questions each day to help you observe your own patterns. Saved only on your device.",
  openGraph: { title: TITLE, locale: "en_US" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
