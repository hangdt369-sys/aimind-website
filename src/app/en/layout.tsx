import type { Metadata } from "next";

// Bản tiếng Anh (đợt 1). Chưa cho Google lập chỉ mục tới khi Hanna duyệt câu chữ và mở chính thức;
// lúc đó bỏ dòng robots, thêm hreflang và đưa vào sitemap.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <div lang="en" style={{ display: "contents" }}>{children}</div>;
}
