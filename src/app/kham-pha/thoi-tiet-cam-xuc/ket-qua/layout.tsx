import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Điều bạn đã ghi nhận — Thời tiết cảm xúc | AIMIND",
  description: "Những điều bạn đã ghi nhận qua câu trả lời của chính mình.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  // Che nội dung kết quả cá nhân khỏi bản ghi phiên của Microsoft Clarity.
  return <div data-clarity-mask="true">{children}</div>;
}
