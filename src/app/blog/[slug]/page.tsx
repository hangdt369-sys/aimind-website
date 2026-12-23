import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBlogPosts, khoiCua, ngayViet, phutDoc, tacGiaCua, type KhoiBai } from "@/lib/blog";
import { FOUNDER, SITE_NAME, SITE_URL, absoluteUrl, jsonLdString } from "@/lib/site";
import s from "@/components/blog/blog.module.css";
import ThanhDoc from "@/components/blog/ThanhDoc";
import ChiaSe from "@/components/blog/ChiaSe";
import BinhLuanBai from "@/components/blog/BinhLuanBai";

type Props = { params: Promise<{ slug: string }> };

function findPost(slug: string) {
  return getBlogPosts().find((post) => post.slug === slug) ?? notFound();
}

export async function generateStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const post = findPost(params.slug);
  const title = `${post.title} | ${tacGiaCua(post)} · AIMIND`;
  const url = absoluteUrl(`/blog/${post.slug}`);
  const images = post.anhBia ? [{ url: post.anhBia.src, alt: post.anhBia.alt }] : undefined;
  return {
    title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.summary,
      siteName: SITE_NAME,
      locale: "vi_VN",
      publishedTime: post.date,
      authors: [tacGiaCua(post)],
      images,
    },
    twitter: { card: images ? "summary_large_image" : "summary", title: post.title, description: post.summary },
  };
}

function Khoi({ k, dau }: { k: KhoiBai; dau: boolean }) {
  switch (k.loai) {
    case "ngat":
      return <p className={s.ngat} aria-hidden>◆◆◆</p>;
    case "nhan":
      return <p className={s.nhan}>{k.text}</p>;
    case "loi":
      return <p className={s.loi}>{k.text}</p>;
    case "anh":
      return (
        <figure className={s.hinh}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={k.src} alt={k.alt} loading="lazy" width={1200} height={800} />
          <figcaption className={s.chuHinh}>{k.chu} <em>· Hình minh họa{k.tacGiaAnh ? ` · Ảnh: ${k.tacGiaAnh}` : ""}</em></figcaption>
        </figure>
      );
    default:
      return <p className={dau ? s.moDau : undefined}>{k.text}</p>;
  }
}

export default async function BlogPostPage(props: Props) {
  const params = await props.params;
  const post = findPost(params.slug);
  const url = absoluteUrl(`/blog/${post.slug}`);
  const khoi = khoiCua(post);
  const dauTien = khoi.findIndex((k) => k.loai === "p");
  const baiKhac = getBlogPosts().filter((p) => p.slug !== post.slug).slice(0, 2);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.summary,
      inLanguage: "vi",
      datePublished: post.date,
      image: post.anhBia ? absoluteUrl(post.anhBia.src) : undefined,
      author: post.tacGia ? { "@type": "Person", name: post.tacGia } : { "@type": "Person", name: FOUNDER.name, url: FOUNDER.url },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  return (
    <main className={s.trang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <ThanhDoc />
      <header className={s.dau}>
        <Link href="/blog" className={s.quayLai}>← Blog</Link>
        {post.the?.length ? <div className={s.the}>{post.the.map((t) => <span key={t}>{t}</span>)}</div> : <div style={{ height: "1.75rem" }} />}
        <h1 className={s.tieuDe}>{post.title}</h1>
        <p className={s.tomTat}>{post.summary}</p>
        <div className={s.byline}>
          <span className={s.avatar} aria-hidden>{tacGiaCua(post).charAt(0)}</span>
          <span>{tacGiaCua(post)}</span>
          <span className={s.cham}>·</span>
          <time dateTime={post.date}>{ngayViet(post.date)}</time>
          <span className={s.cham}>·</span>
          <span>{phutDoc(post)} phút đọc</span>
        </div>
      </header>
      {post.anhBia && (
        <figure className={s.bia}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.anhBia.src} alt={post.anhBia.alt} width={1600} height={900} fetchPriority="high" />
          {post.anhBia.chu && <figcaption className={s.chuHinh}>{post.anhBia.chu} <em>· Hình minh họa{post.anhBia.tacGiaAnh ? ` · Ảnh: ${post.anhBia.tacGiaAnh}` : ""}</em></figcaption>}
        </figure>
      )}
      <article className={s.than}>
        {khoi.map((k, i) => <Khoi key={i} k={k} dau={i === dauTien} />)}
        <p className={s.ky}>{tacGiaCua(post).split(" ")[0]}</p>
      </article>
      <div className={s.cuoi}>
        <section className={s.khoi}>
          <p className={s.nhanNho}>Gửi bài này cho một người bạn</p>
          <ChiaSe url={url} tieuDe={post.title} />
        </section>
        {post.lienQuan?.length ? (
          <section className={s.lienQuan}>
            <h2>Thấy mình đâu đó trong câu chuyện?</h2>
            <p>Bài khám phá miễn phí trên AIMIND, mỗi bài vài phút.</p>
            {post.lienQuan.map((b) => (
              <Link key={b.href} href={`${b.href}?nguon=blog-${post.slug}`} className={s.theBai}>
                <strong>{b.ten} →</strong>
                <span>{b.vi}</span>
              </Link>
            ))}
          </section>
        ) : null}
        <BinhLuanBai bai={post.slug} />
        {baiKhac.length > 0 && (
          <section className={s.khoi}>
            <p className={s.nhanNho}>Đọc tiếp</p>
            {baiKhac.map((p) => (
              <p key={p.slug} style={{ marginBottom: "0.6rem" }}>
                <Link href={`/blog/${p.slug}`} style={{ color: "#192B43", fontFamily: "'Noto Serif', serif", fontSize: "1.15rem" }}>{p.title}</Link>
              </p>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
