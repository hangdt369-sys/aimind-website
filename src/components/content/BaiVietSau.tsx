import Link from "next/link";
import { anhCuaBai } from "@/data/anh-bai-viet";
import { getRelatedArticles, type Article } from "@/lib/articles";
import type { BaiSau } from "@/lib/bai-sau";
import { choCuaBai } from "@/data/ke-sach";
import { getTopicsForArticle } from "@/lib/pillar-topics";
import { FOUNDER, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import b from "@/components/blog/blog.module.css";
import c from "@/components/cham-soc/cham-soc.module.css";
import TrangBaiDai from "@/components/cham-soc/TrangBaiDai";

const LUU_Y =
  "Bài viết để bạn hiểu và tự quan sát mình, không phải chẩn đoán và không thay lời khuyên của người có chuyên môn. Nếu khó khăn kéo dài hoặc ảnh hưởng nhiều đến sinh hoạt, hãy gặp bác sĩ hoặc chuyên gia tâm lý.";

/** Bài Thư viện bản sâu: cùng bố cục với bốn bài phần Thân. */
export default function BaiVietSau({ article, sau }: { article: Article; sau: BaiSau }) {
  const url = absoluteUrl(`/kien-thuc/bai-viet/${article.slug}`);
  const tacGia = article.author ?? FOUNDER.name;
  const ngay = article.dateModified ?? article.datePublished ?? "";
  const hinh = [sau.anhBia, ...sau.khoi.flatMap((k) => ("src" in k ? [k] : []))];
  const chuDe = getTopicsForArticle(article.slug);
  const cho = choCuaBai(article.slug);
  const docTiep = getRelatedArticles(article.slug, article.tag, 3);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.seoDescription ?? article.excerpt,
      inLanguage: "vi",
      articleSection: article.tag,
      datePublished: article.datePublished,
      dateModified: ngay,
      image: hinh.map((h) => absoluteUrl(h.src)),
      author: { "@type": "Person", name: tacGia, ...(tacGia === FOUNDER.name && { url: FOUNDER.url }) },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: url,
      citation: sau.nguonNhom.flatMap((n) => n.ds.map((x) => x.url)),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: sau.hoiDap.map((h) => ({ "@type": "Question", name: h.hoi, acceptedAnswer: { "@type": "Answer", text: h.dap } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Bài viết", item: absoluteUrl("/kien-thuc/bai-viet") },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
  ];
  return (
    <TrangBaiDai
      jsonLd={jsonLd}
      ve={{ href: "/thu-vien", ten: "Thư viện" }}
      the={article.tag}
      title={article.title}
      moDau={sau.moDau}
      tacGia={tacGia}
      ngay={ngay}
      chuNgay="Cập nhật"
      phut={sau.phut}
      anhBia={sau.anhBia}
      khoi={sau.khoi}
      hoiDap={sau.hoiDap}
      nguonNhom={sau.nguonNhom}
      luuY={LUU_Y}
    >
      <section className={`${b.khoi} ${c.cauHoi}`}>
        <h2>Muốn nhìn kỹ hơn về mình?</h2>
        <p>{sau.khamPha.text} Miễn phí, và không phải chẩn đoán.</p>
        <Link href={sau.khamPha.href}>{sau.khamPha.ten}</Link>
      </section>
      <section className={b.khoi}>
        <h2>Đọc tiếp</h2>
        <div className={c.kt}>
          {docTiep.map((a) => {
            const anh = anhCuaBai(a.slug);
            return (
              <Link key={a.slug} href={`/kien-thuc/bai-viet/${a.slug}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {anh && <img src={anh.src} alt={anh.alt} loading="lazy" width={1200} height={800} />}
                <div>
                  <small>{a.tag} · {a.readTime} đọc</small>
                  <h3>{a.title}</h3>
                </div>
              </Link>
            );
          })}
        </div>
        {cho && (
          <p style={{ marginTop: "1.5rem" }}>
            Bài này nằm trong ngăn{" "}
            <Link href={`/${cho.ke.khoa}#${cho.ngan.id}`}>{cho.ngan.ten}</Link> của trang {cho.ke.ten}.
            {chuDe.length > 0 && " Chủ đề gần: "}
            {chuDe.map((t, i) => (
              <span key={`${t.pillar}/${t.slug}`}>
                {i > 0 && ", "}
                <Link href={`/${t.pillar}/${t.slug}`}>{t.label}</Link>
              </span>
            ))}
            {chuDe.length > 0 && "."}
          </p>
        )}
      </section>
    </TrangBaiDai>
  );
}
