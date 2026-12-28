import type { Metadata } from "next";
import Link from "next/link";
import { BAI_SAU_EN as T } from "@/data/cham-soc-chu";
import { anhCuaBai } from "@/data/anh-bai-viet";
import { getBaiSauEn, type BaiSauEn } from "@/lib/bai-sau";
import { duongDanChamSoc } from "@/lib/cham-soc";
import { FOUNDER, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import b from "@/components/blog/blog.module.css";
import c from "@/components/cham-soc/cham-soc.module.css";
import TheBai from "@/components/cham-soc/TheBai";
import TrangBaiDai from "@/components/cham-soc/TrangBaiDai";

/** Dữ liệu thẻ bài: ảnh nhỏ dùng chung với bài tiếng Việt. */
export const theBaiSauEn = (bai: BaiSauEn) => ({
  slug: bai.slug,
  ten: bai.the,
  title: bai.title,
  phut: bai.phut,
  anhThe: { src: anhCuaBai(bai.goc)?.src ?? bai.anhBia.src, alt: bai.anhBia.alt },
});

export function metadataBaiSauEn(bai: BaiSauEn): Metadata {
  const url = absoluteUrl(duongDanChamSoc(bai.slug, "en"));
  const images = [{ url: absoluteUrl(bai.anhBia.src.replace(/\.jpg$/, "-share-en.jpg")), width: 1200, height: 630, alt: bai.anhBia.alt }];
  return {
    title: `${bai.seoTitle} | ${SITE_NAME}`,
    description: bai.moTa,
    alternates: { canonical: url },
    openGraph: {
      type: "article", url, title: bai.title, description: bai.moTa, siteName: SITE_NAME, locale: "en_US",
      publishedTime: bai.ngay, authors: [FOUNDER.name], images,
    },
    twitter: { card: "summary_large_image", title: bai.title, description: bai.moTa, images },
  };
}

/** Bài Thư viện bản sâu, tiếng Anh. Cùng bố cục với BaiVietSau. */
export default function BaiVietSauEn({ bai }: { bai: BaiSauEn }) {
  const url = absoluteUrl(duongDanChamSoc(bai.slug, "en"));
  const hinh = [bai.anhBia, ...bai.khoi.flatMap((k) => ("src" in k ? [k] : []))];
  const ds = getBaiSauEn();
  const viTri = ds.findIndex((x) => x.slug === bai.slug);
  const docTiep = [1, 2, 3].map((i) => ds[(viTri + i) % ds.length]).filter((x) => x.slug !== bai.slug);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: bai.title,
      description: bai.moTa,
      inLanguage: "en",
      articleSection: bai.the,
      datePublished: bai.ngay,
      image: hinh.map((h) => absoluteUrl(h.src)),
      author: { "@type": "Person", name: FOUNDER.name, url: FOUNDER.url },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: url,
      citation: bai.nguonNhom.flatMap((n) => n.ds.map((x) => x.url)),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: bai.hoiDap.map((h) => ({ "@type": "Question", name: h.hoi, acceptedAnswer: { "@type": "Answer", text: h.dap } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/en") },
        { "@type": "ListItem", position: 2, name: T.ve, item: absoluteUrl("/en/articles") },
        { "@type": "ListItem", position: 3, name: bai.title, item: url },
      ],
    },
  ];
  return (
    <TrangBaiDai
      lang="en"
      jsonLd={jsonLd}
      ve={{ href: "/en/articles", ten: T.ve }}
      the={bai.the}
      title={bai.title}
      moDau={bai.moDau}
      tacGia={FOUNDER.name}
      ngay={bai.ngay}
      phut={bai.phut}
      anhBia={bai.anhBia}
      khoi={bai.khoi}
      hoiDap={bai.hoiDap}
      nguonNhom={bai.nguonNhom}
      luuY={T.luuY}
    >
      <section className={`${b.khoi} ${c.cauHoi}`}>
        <h2>{T.moiTieuDe}</h2>
        <p>{bai.khamPha.text} {T.moiCuoi}</p>
        <Link href={bai.khamPha.href}>{bai.khamPha.ten}</Link>
      </section>
      <section className={b.khoi}>
        <h2>{T.docTiep}</h2>
        <TheBai bai={docTiep.map(theBaiSauEn)} lang="en" />
      </section>
    </TrangBaiDai>
  );
}
