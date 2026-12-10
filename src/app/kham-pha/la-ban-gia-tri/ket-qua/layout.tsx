import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Điều bạn coi trọng — La bàn giá trị | AIMIND",
  description: "Những điều bạn đã chọn và viết trong La bàn giá trị.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  // Che nội dung kết quả và ghi chú riêng tư khỏi bản ghi phiên của Microsoft Clarity.
  return <div data-clarity-mask="true">{children}</div>;
}
