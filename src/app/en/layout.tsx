// Bản tiếng Anh. Câu chữ Hanna duyệt 24/12/2026. Hai bản Việt và Anh được nối với nhau (hreflang) trong sitemap.
export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <div lang="en" style={{ display: "contents" }}>{children}</div>;
}
