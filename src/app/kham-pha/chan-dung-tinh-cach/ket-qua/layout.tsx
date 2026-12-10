import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Điều bạn đã ghi nhận — Chân dung tính cách | AIMIND",
  description: "Cách bạn tự mô tả mình qua 20 phát biểu.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  // Che nội dung kết quả cá nhân khỏi bản ghi phiên của Microsoft Clarity.
  return <div data-clarity-mask="true">{children}</div>;
}
