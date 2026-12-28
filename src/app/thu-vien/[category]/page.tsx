import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  LIBRARY_CATEGORIES,
  getCategoryArticles,
  getLibraryCategory,
} from "@/lib/library";

export function generateStaticParams() {
  return LIBRARY_CATEGORIES.map((category) => ({ category: category.slug }));
}

export async function generateMetadata(
  props: {
    params: Promise<{ category: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  const category = getLibraryCategory(params.category);
  if (!category) return {};
  return {
    title: `${category.label} — ${category.vi} | Thư viện AIMIND`,
    description: category.description,
    // Chủ đề chưa có bài thì tạm ẩn với công cụ tìm kiếm, có bài sẽ tự hiện lại.
    ...(getCategoryArticles(category.slug).length === 0 && {
      robots: { index: false, follow: true },
    }),
  };
}

export default async function LibraryCategoryPage(
  props: {
    params: Promise<{ category: string }>;
  }
) {
  const params = await props.params;
  const category = getLibraryCategory(params.category);
  if (!category) notFound();

  const categoryArticles = getCategoryArticles(category.slug);
  const chuDeKhac = LIBRARY_CATEGORIES.filter(
    (x) => x.slug !== category.slug && getCategoryArticles(x.slug).length > 0,
  );

  return (
    <main style={{ flex: 1, backgroundColor: "#FAF9F6" }}>
      <section
        style={{
          padding: "5rem 0 4rem",
          background: `linear-gradient(135deg, ${category.color}18 0%, #FAF9F6 70%)`,
          borderBottom: "1px solid #E7E2D6",
        }}
      >
        <div className="container-main" style={{ maxWidth: "820px" }}>
          <Link
            href="/thu-vien"
            style={{ color: "#64748B", textDecoration: "none", fontSize: "14px" }}
          >
            ← Tất cả chủ đề
          </Link>
          <div style={{ fontSize: "54px", margin: "1.5rem 0 0.75rem" }}>
            {category.icon}
          </div>
          <p
            style={{
              color: category.color,
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            {category.label}
          </p>
          <h1
            style={{
              color: "#192B43",
              fontFamily: "'Be Vietnam Pro', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: "1rem",
            }}
          >
            {category.vi}
          </h1>
          <p style={{ color: "#64748B", fontSize: "17px", lineHeight: 1.8 }}>
            {category.description}
          </p>
          <p style={{ color: "#64748B", marginTop: "1rem", fontSize: "14px" }}>
            {categoryArticles.length > 0
              ? `${categoryArticles.length} bài viết đã xuất bản`
              : "Nội dung đang được biên soạn"}
          </p>
        </div>
      </section>

      <section style={{ padding: "4rem 0 5rem" }}>
        <div className="container-main">
          {categoryArticles.length > 0 ? (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {categoryArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/kien-thuc/bai-viet/${article.slug}`}
                  style={{ textDecoration: "none" }}
                >
                  <article
                    className="hover-lift-card-high"
                    style={{
                      height: "100%",
                      backgroundColor: "white",
                      border: "1px solid #E7E2D6",
                      borderRadius: "16px",
                      padding: "1.75rem",
                      borderTop: `3px solid ${article.tagColor}`,
                    }}
                  >
                    <div
                      style={{
                        color: article.tagColor,
                        fontSize: "12px",
                        fontWeight: 700,
                        marginBottom: "0.85rem",
                      }}
                    >
                      {article.tag} · {article.readTime} đọc
                    </div>
                    <h2
                      style={{
                        color: "#192B43",
                        fontFamily: "'Be Vietnam Pro', sans-serif",
                        fontSize: "18px",
                        lineHeight: 1.45,
                        marginBottom: "0.8rem",
                      }}
                    >
                      {article.title}
                    </h2>
                    <p style={{ color: "#64748B", fontSize: "14px", lineHeight: 1.7 }}>
                      {article.excerpt}
                    </p>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div
              style={{
                backgroundColor: "white",
                border: "1px solid #E7E2D6",
                borderRadius: "16px",
                padding: "3rem",
                textAlign: "center",
              }}
            >
              <p style={{ color: "#192B43", fontWeight: 700, marginBottom: "0.75rem" }}>
                Chủ đề này đang được AIMIND biên soạn.
              </p>
              <p style={{ color: "#64748B", marginBottom: "1.5rem" }}>
                Trong lúc chờ bài mới, bạn có thể khám phá toàn bộ nội dung đã xuất bản.
              </p>
              <Link
                href="/thu-vien"
                style={{ color: category.color, fontWeight: 700, textDecoration: "none" }}
              >
                Vào thư viện →
              </Link>
            </div>
          )}

          {chuDeKhac.length > 0 && (
            <nav aria-label="Chủ đề khác trong thư viện" style={{ marginTop: "3rem" }}>
              <p style={{ color: "#192B43", fontWeight: 700, marginBottom: "0.75rem" }}>
                Chủ đề khác trong thư viện
              </p>
              <p style={{ color: "#64748B", fontSize: "15px", lineHeight: 2, margin: 0 }}>
                {chuDeKhac.map((x, i) => (
                  <span key={x.slug}>
                    {i > 0 && " · "}
                    <Link href={`/thu-vien/${x.slug}`} style={{ color: "#192B43" }}>
                      {x.vi}
                    </Link>
                  </span>
                ))}
              </p>
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
