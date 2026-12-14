import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kết quả Thời tiết cảm xúc | AIMIND",
  description: "Thời tiết cảm xúc 7 ngày gần đây của bạn.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  // Che nội dung kết quả cá nhân khỏi bản ghi phiên của Microsoft Clarity.
  return <div data-clarity-mask="true">{children}</div>;
}
