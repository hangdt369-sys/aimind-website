import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/lib/articles";
import { LIBRARY_CATEGORIES, getCategoryArticles } from "@/lib/library";
import { TAG_CHAM_SOC, duongDanChamSoc, getBaiChamSoc } from "@/lib/cham-soc";

const TAT_CA_BAI = [
  ...getBaiChamSoc().map((b) => ({ href: duongDanChamSoc(b.slug), title: b.title, tag: TAG_CHAM_SOC.ten, mau: TAG_CHAM_SOC.mau, doc: `${b.phut} phút` })),
  ...articles.map((a) => ({ href: `/kien-thuc/bai-viet/${a.slug}`, title: a.title, tag: a.tag, mau: a.tagColor, doc: a.readTime })),
];

export const metadata: Metadata = {
  title: "Thư Viện Tri Thức — Psychology, Neuroscience & More | AIMIND",
  description:
    "Thư viện kiến thức AIMIND: Psychology, Neuroscience, Biology, Evolution, Philosophy, Behavioral Science, Critical Thinking, Health, AI & Human.",
};

export default function ThuVienPage() {
  return (
    <main style={{ flex: 1 }}>
      <section
        style={{
          backgroundColor: "#FAF9F6",
          padding: "5rem 0 4rem",
          borderBottom: "1px solid #E7E2D6",
        }}
      >
        <div className="container-main" style={{ textAlign: "center" }}>
          <p
            style={{
              color: "#192B43",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Thư Viện Tri Thức
          </p>
          <h1
            style={{
              color: "#192B43",
              fontFamily: "'Be Vietnam Pro', sans-serif",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: "1.25rem",
              letterSpacing: "-0.03em",
            }}
          >
            Kiến thức có căn cứ khoa học
            <br />
            được viết bằng ngôn ngữ đời thường
          </h1>
          <p
            style={{
              color: "#64748B",
              fontSize: "17px",
              lineHeight: 1.8,
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Không phải self-help mơ hồ. Không phải thuật ngữ hàn lâm khó hiểu.
            Đây là những gì khoa học thực sự nói về con người.
          </p>
        </div>
      </section>

      <section style={{ padding: "5rem 0", backgroundColor: "white" }}>
        <div className="container-main">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {LIBRARY_CATEGORIES.map((category) => {
              const count = getCategoryArticles(category.slug).length;
              // Chủ đề chưa có bài thì chưa hiện, để khách không bấm vào chỗ trống.
              if (count === 0) return null;
              return (
                <Link
                  key={category.slug}
                  href={`/thu-vien/${category.slug}`}
                  style={{ textDecoration: "none" }}
                >
                  <article
                    className="hover-lift-card-high"
                    style={{
                      height: "100%",
                      border: "1px solid #E7E2D6",
                      borderRadius: "16px",
                      padding: "2rem",
                      transition: "transform 0.2s, box-shadow 0.2s, border-color 0.2s",
                      borderTop: `3px solid ${category.color}`,
                    }}
                  >
                    <div style={{ fontSize: "36px", marginBottom: "1rem" }}>
                      {category.icon}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "1rem",
                        marginBottom: "0.55rem",
                      }}
                    >
                      <p
                        style={{
                          color: category.color,
                          fontSize: "12px",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}
                      >
                        {category.label}
                      </p>
                      <span style={{ color: "#94A3B8", fontSize: "12px" }}>
                        {count} bài
                      </span>
                    </div>
                    <h2
                      style={{
                        color: "#192B43",
                        fontFamily: "'Be Vietnam Pro', sans-serif",
                        fontWeight: 700,
                        fontSize: "1.1rem",
                        marginBottom: "0.75rem",
                      }}
                    >
                      {category.vi}
                    </h2>
                    <p style={{ color: "#64748B", fontSize: "13px", lineHeight: 1.65 }}>
                      {category.description}
                    </p>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section id="tat-ca-bai" style={{ padding: "4rem 0 5rem", backgroundColor: "#FAF9F6" }}>
        <div className="container-main">
          <h2 style={{ color: "#192B43", fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 800, marginBottom: "0.5rem" }}>
            Tất cả bài ({TAT_CA_BAI.length})
          </h2>
          <p style={{ color: "#64748B", fontSize: "15px", marginBottom: "2rem" }}>Toàn bộ bài viết của AIMIND ở một nơi.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "1.25rem" }}>
            {TAT_CA_BAI.map((article) => (
              <Link key={article.href} href={article.href} style={{ textDecoration: "none" }}>
                <article className="hover-lift-card-high" style={{ height: "100%", backgroundColor: "white", border: "1px solid #E7E2D6", borderRadius: "14px", padding: "1.4rem", borderTop: `3px solid ${article.mau}` }}>
                  <div style={{ color: article.mau, fontSize: "12px", fontWeight: 700, marginBottom: "0.6rem" }}>{article.tag} · {article.doc} đọc</div>
                  <h3 style={{ color: "#192B43", fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: "16px", lineHeight: 1.45, margin: 0 }}>{article.title}</h3>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{ padding: "4rem 0", backgroundColor: "white", textAlign: "center" }}
      >
        <div className="container-main">
          <h2
            style={{
              color: "#192B43",
              fontFamily: "'Be Vietnam Pro', sans-serif",
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              fontWeight: 800,
              marginBottom: "1rem",
            }}
          >
            Muốn hiểu mình rõ hơn?
          </h2>
          <p
            style={{
              color: "#64748B",
              fontSize: "15px",
              lineHeight: 1.75,
              maxWidth: "480px",
              margin: "0 auto 2rem",
            }}
          >
            Thư viện là nơi đọc tự do. Khi sẵn sàng, bạn có thể bắt đầu với Bản đồ nội tâm.
          </p>
          <Link
            href="/kham-pha/ban-do-noi-tam"
            style={{
              backgroundColor: "#192B43",
              color: "white",
              padding: "12px 28px",
              borderRadius: "999px",
              fontSize: "15px",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Mở bản đồ nội tâm →
          </Link>
        </div>
      </section>
    </main>
  );
}
