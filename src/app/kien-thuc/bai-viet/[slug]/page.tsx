import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getArticleBySlug, getAllArticleSlugs, getRelatedArticles } from "@/lib/articles";
import { anhCuaBai } from "@/data/anh-bai-viet";
import { choCuaBai } from "@/data/ke-sach";
import { getTopicsForArticle } from "@/lib/pillar-topics";
import c from "@/components/content/bai-viet.module.css";
import { getBaiSau } from "@/lib/bai-sau";
import BaiVietSau from "@/components/content/BaiVietSau";
import { FOUNDER, SITE_NAME, SITE_URL, absoluteUrl, jsonLdString } from "@/lib/site";

export async function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const article = getArticleBySlug(params.slug);
  if (!article) return {};
  const title = article.seoTitle ?? `${article.title.trim()} | ${SITE_NAME}`;
  const description = article.seoDescription ?? article.excerpt;
  const url = absoluteUrl(`/kien-thuc/bai-viet/${article.slug}`);
  const anh = anhCuaBai(article.slug);
  const images = anh
    ? [anh.chiaSe ? { url: absoluteUrl(anh.chiaSe), width: 1200, height: 630, alt: anh.alt } : { url: absoluteUrl(anh.src), width: 1200, height: 800, alt: anh.alt }]
    : undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: "vi_VN",
      tags: [article.tag],
      ...(images && { images }),
      ...(article.datePublished && { publishedTime: article.datePublished }),
      ...((article.dateModified ?? article.datePublished) && {
        modifiedTime: article.dateModified ?? article.datePublished,
      }),
      authors: [article.author ?? FOUNDER.name],
    },
    twitter: { card: images ? "summary_large_image" : "summary", title, description, ...(images && { images }) },
  };
}

export default async function ArticlePage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();
  const sau = getBaiSau(article.slug);
  if (sau) return <BaiVietSau article={article} sau={sau} />;
  const related = getRelatedArticles(params.slug, article.tag, 3);
  const chuDe = getTopicsForArticle(params.slug);
  const cho = choCuaBai(params.slug);

  const anh = anhCuaBai(article.slug);
  const url = absoluteUrl(`/kien-thuc/bai-viet/${article.slug}`);
  const headline = article.title.trim();
  const dateModified = article.dateModified ?? article.datePublished;
  // 09/12/2026: Hanna xác nhận ghi tên cô làm tác giả cho mọi bài; có thể ghi đè bằng article.author.
  const authorName = article.author ?? FOUNDER.name;
  const author = {
    "@type": "Person",
    name: authorName,
    ...(authorName === FOUNDER.name && { url: FOUNDER.url }),
  };
  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline,
      ...(anh && { image: absoluteUrl(anh.src) }),
      description: article.seoDescription ?? article.excerpt,
      inLanguage: "vi",
      articleSection: article.tag,
      ...(article.datePublished && { datePublished: article.datePublished }),
      ...(dateModified && { dateModified }),
      author,
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Bài viết", item: absoluteUrl("/kien-thuc/bai-viet") },
        { "@type": "ListItem", position: 3, name: headline, item: url },
      ],
    },
  ];
  if (article.faq && article.faq.length > 0) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: article.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <main style={{ flex: 1, backgroundColor: "#FAF9F6" }}>
        {/* Đầu bài */}
        <header className={c.dau}>
          <div className={c.chu}>
            <Link href="/thu-vien" className={c.ve}>← Thư viện</Link>
            <h1>{article.title}</h1>
            <p className={c.tomTat}>{article.excerpt}</p>
            <p className={c.meta}>
              {article.tag}, {article.readTime} đọc. {authorName}, {article.publishDate}
            </p>
          </div>
          {anh && (
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={anh.src} alt={anh.alt} width={1200} height={800} fetchPriority="high" />
              <figcaption>Hình minh họa</figcaption>
            </figure>
          )}
        </header>

        {/* Article body */}
        <section style={{ padding: "4rem 0 2rem" }}>
          <div className="container-main" style={{ maxWidth: "680px" }}>
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "20px",
                padding: "clamp(1.5rem, 4vw, 3rem)",
                border: "1px solid #E7E2D6",
                lineHeight: 1.9,
              }}
            >
              {article.sections.map((section, i) => {
                if (section.type === "heading") {
                  return (
                    <h2
                      key={i}
                      style={{
                        color: "#192B43",
                        fontFamily: "'Be Vietnam Pro', sans-serif",
                        fontSize: "clamp(1.1rem, 2.5vw, 1.35rem)",
                        fontWeight: 700,
                        marginTop: "2.5rem",
                        marginBottom: "1rem",
                        lineHeight: 1.4,
                      }}
                    >
                      {section.content}
                    </h2>
                  );
                }

                if (section.type === "paragraph") {
                  return (
                    <p
                      key={i}
                      style={{
                        color: "#3D3A5C",
                        fontSize: "16px",
                        lineHeight: 1.9,
                        marginBottom: "1.25rem",
                      }}
                    >
                      {section.content}
                      {section.link && (
                        <>
                          {" "}
                          <Link
                            href={section.link.href}
                            style={{ color: "#192B43", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "3px" }}
                          >
                            {section.link.label} →
                          </Link>
                        </>
                      )}
                    </p>
                  );
                }

                if (section.type === "quote") {
                  return (
                    <blockquote
                      key={i}
                      style={{
                        borderLeft: "4px solid #192B43",
                        paddingLeft: "1.5rem",
                        marginLeft: 0,
                        marginRight: 0,
                        marginTop: "2rem",
                        marginBottom: "2rem",
                        color: "#0F1C2E",
                        fontSize: "17px",
                        fontStyle: "italic",
                        lineHeight: 1.7,
                        fontFamily: "'Be Vietnam Pro', sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      {section.content}
                    </blockquote>
                  );
                }

                if (section.type === "list" && section.items) {
                  return (
                    <ul
                      key={i}
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: "1rem 0 1.5rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "1rem",
                      }}
                    >
                      {section.items.map((item, j) => (
                        <li
                          key={j}
                          style={{
                            display: "flex",
                            gap: "0.75rem",
                            color: "#3D3A5C",
                            fontSize: "15px",
                            lineHeight: 1.75,
                            backgroundColor: "#FAF9F6",
                            borderRadius: "10px",
                            padding: "1rem 1.25rem",
                          }}
                        >
                          <span style={{ color: "#192B43", fontWeight: 700, flexShrink: 0 }}>→</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (section.type === "divider") {
                  return (
                    <hr
                      key={i}
                      style={{
                        border: "none",
                        borderTop: "1px solid #E7E2D6",
                        margin: "2.5rem 0",
                      }}
                    />
                  );
                }

                return null;
              })}
            </div>
          </div>
        </section>

        {/* FAQ (chỉ hiển thị khi bài có faq; nội dung khớp với FAQPage JSON-LD) */}
        {article.faq && article.faq.length > 0 && (
          <section style={{ padding: "0 0 2rem" }}>
            <div className="container-main" style={{ maxWidth: "680px" }}>
              <h2
                style={{
                  color: "#192B43",
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                  fontSize: "clamp(1.1rem, 2.5vw, 1.35rem)",
                  fontWeight: 700,
                  marginBottom: "1rem",
                }}
              >
                Câu hỏi thường gặp
              </h2>
              {article.faq.map((item) => (
                <div key={item.q} style={{ marginBottom: "1.25rem" }}>
                  <h3
                    style={{
                      color: "#192B43",
                      fontFamily: "'Be Vietnam Pro', sans-serif",
                      fontSize: "16px",
                      fontWeight: 700,
                      marginBottom: "0.4rem",
                    }}
                  >
                    {item.q}
                  </h3>
                  <p style={{ color: "#3D3A5C", fontSize: "15px", lineHeight: 1.8, margin: 0 }}>{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Chủ đề chứa bài này */}
        {cho && (
          <section style={{ padding: "0 0 1.5rem" }}>
            <div className="container-main" style={{ maxWidth: "680px" }}>
              <p style={{ color: "#3D3A5C", fontSize: "15px", lineHeight: 1.8, margin: 0 }}>
                Bài này nằm trong ngăn{" "}
                <Link href={`/${cho.ke.khoa}#${cho.ngan.id}`} style={{ color: "#192B43", fontWeight: 600 }}>{cho.ngan.ten}</Link> của trang {cho.ke.ten}.
                {chuDe.length > 0 && " Chủ đề gần: "}
                {chuDe.map((t, i) => (
                  <span key={`${t.pillar}/${t.slug}`}>
                    {i > 0 && ", "}
                    <Link href={`/${t.pillar}/${t.slug}`} style={{ color: "#192B43", fontWeight: 600 }}>{t.label}</Link>
                  </span>
                ))}
                {chuDe.length > 0 && "."}
              </p>
            </div>
          </section>
        )}

        {/* Lưu ý nội dung */}
        <section style={{ padding: "0 0 2rem" }}>
          <div className="container-main" style={{ maxWidth: "680px" }}>
            <p style={{ color: "#64748B", fontSize: "13px", lineHeight: 1.7, margin: 0 }}>
              Nội dung mang tính giáo dục và gợi ý để bạn tự quan sát. Đây không phải chẩn đoán và không thay
              thế tư vấn của chuyên gia sức khỏe tâm thần. Nếu những khó khăn kéo dài hoặc ảnh hưởng nhiều đến
              sinh hoạt, hãy trao đổi với một chuyên gia có chuyên môn phù hợp.
            </p>
          </div>
        </section>

        {/* Related Articles */}
        {related.length > 0 && (
          <section style={{ padding: "4rem 0", backgroundColor: "#FAF9F6" }}>
            <div className="container-main" style={{ maxWidth: "800px" }}>
              <h3
                style={{
                  color: "#192B43",
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                  fontWeight: 800,
                  fontSize: "1.3rem",
                  marginBottom: "1.5rem",
                }}
              >
                Bài viết liên quan
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                  gap: "1.25rem",
                }}
              >
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/kien-thuc/bai-viet/${r.slug}`}
                    style={{
                      backgroundColor: "white",
                      borderRadius: "14px",
                      padding: "1.5rem",
                      border: "1px solid #E7E2D6",
                      textDecoration: "none",
                      display: "block",
                    }}
                  >
                    <span
                      style={{
                        backgroundColor: r.tagColor + "15",
                        color: "#46505f",
                        padding: "3px 10px",
                        borderRadius: "999px",
                        fontSize: "11px",
                        fontWeight: 700,
                        display: "inline-block",
                        marginBottom: "0.75rem",
                      }}
                    >
                      {r.tag}
                    </span>
                    <h4
                      style={{
                        color: "#192B43",
                        fontFamily: "'Be Vietnam Pro', sans-serif",
                        fontWeight: 700,
                        fontSize: "15px",
                        lineHeight: 1.45,
                        marginBottom: "0.5rem",
                      }}
                    >
                      {r.title}
                    </h4>
                    <div style={{ color: "#46505f", fontSize: "12px", fontWeight: 700, marginTop: "0.75rem" }}>
                      Đọc tiếp →
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section style={{ padding: "3rem 0 5rem" }}>
          <div className="container-main" style={{ maxWidth: "680px" }}>
            <div
              style={{
                background: "linear-gradient(135deg, #22384F 0%, #192B43 100%)",
                borderRadius: "20px",
                padding: "2.5rem",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  background: "rgba(124,111,247,0.15)",
                  border: "1px solid rgba(124,111,247,0.3)",
                  borderRadius: "999px",
                  padding: "6px 18px",
                  color: "#D8C59A",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase" as const,
                  marginBottom: "1rem",
                }}
              >
                Bước tiếp theo
              </div>
              <h3
                style={{
                  color: "white",
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                  fontSize: "clamp(1.2rem, 3vw, 1.6rem)",
                  fontWeight: 800,
                  marginBottom: "1rem",
                  lineHeight: 1.35,
                }}
              >
                Bạn đang vận hành theo mô thức nào?
              </h3>
              <p
                style={{
                  color: "#CBD5E1",
                  fontSize: "15px",
                  lineHeight: 1.75,
                  marginBottom: "1.75rem",
                }}
              >
                Mô thức là cách phản ứng quen thuộc mà bạn hay lặp lại, nhất là với người thân. Bản đồ nội tâm là bài trắc nghiệm ngắn, 12 câu, khoảng 5 phút, giúp bạn nhìn ra mô thức của mình. Đây không phải nhãn dán, cũng không phải chẩn đoán.
              </p>
              <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" as const }}>
                <Link
                  href="/kham-pha/ban-do-noi-tam"
                  style={{
                    display: "inline-block",
                    background: "linear-gradient(135deg, #22384F 0%, #192B43 100%)",
                    color: "white",
                    padding: "14px 28px",
                    borderRadius: "999px",
                    fontSize: "15px",
                    fontWeight: 700,
                    textDecoration: "none",
                    fontFamily: "'Be Vietnam Pro', sans-serif",
                    boxShadow: "0 8px 24px rgba(124,111,247,0.4)",
                  }}
                >
                  Khám phá mảnh ghép miễn phí →
                </Link>
                <Link
                  href="/vu-tru"
                  style={{
                    display: "inline-block",
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "white",
                    padding: "14px 28px",
                    borderRadius: "999px",
                    fontSize: "15px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  Thả đèn ở Khoảng trời chung
                </Link>
              </div>
              <p style={{ color: "#CBD5E1", fontSize: "14px", lineHeight: 1.7, margin: "1.25rem 0 0" }}>
                Mảnh ghép là kết quả của bạn. Làm xong bài, mảnh ghép hiện ra trên tiểu hành tinh riêng của bạn trong vũ trụ AIMIND.
              </p>
            </div>

            {/* Back to blog */}
            <div style={{ textAlign: "center", marginTop: "2rem" }}>
              <Link
                href="/thu-vien"
                style={{
                  color: "#94A3B8",
                  textDecoration: "none",
                  fontSize: "14px",
                }}
              >
                ← Xem thêm trong thư viện
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
