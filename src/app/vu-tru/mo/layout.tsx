import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mở mảnh ghép trên tiểu hành tinh",
  robots: { index: false, follow: false },
};

export default function MoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
