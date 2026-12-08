import type { Metadata } from "next";

export const metadata: Metadata = {
  // 09/12/2026: tạm ẩn khỏi tìm kiếm, mở lại khi sẵn sàng.
  robots: { index: false, follow: false },
  title: "Đồng Hành 1-1 — Coaching với Hanna Dang | AIMIND",
  description: "Coaching 1-1 cùng Hanna Dang — không phải tư vấn, mà là đồng hành thực sự trong hành trình hiểu bản thân và thay đổi từ gốc rễ.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
