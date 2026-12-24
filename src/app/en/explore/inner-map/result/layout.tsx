import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Your Inner Map result | AIMIND",
  description: "See the tendencies suggested by your answers, and what you can keep observing.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  // Che nội dung kết quả cá nhân khỏi bản ghi phiên của Microsoft Clarity.
  return <div data-clarity-mask="true">{children}</div>;
}
