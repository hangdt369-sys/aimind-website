import { duongDanChamSoc, getBaiChamSoc, type BaiChamSoc } from "@/lib/cham-soc";
import { CHAM_SOC_CHU } from "@/data/cham-soc-chu";
import type { NgonNgu } from "@/data/ngon-ngu";
import { FOUNDER, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import b from "@/components/blog/blog.module.css";
import TheBai from "@/components/cham-soc/TheBai";
import TrangBaiDai from "@/components/cham-soc/TrangBaiDai";

/** Trang một bài chăm sóc cơ thể, dùng chung cho bản tiếng Việt và tiếng Anh. */
export default function TrangBaiChamSoc({ bai, lang }: { bai: BaiChamSoc; lang: NgonNgu }) {
  const T = CHAM_SOC_CHU[lang];
  const url = absoluteUrl(duongDanChamSoc(bai.slug, lang));
  const hinh = [bai.anhBia, ...bai.khoi.flatMap((k) => (k.loai === "anh" || k.loai === "tom-tat" ? [k] : []))];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: bai.title,
      description: bai.moTa,
      inLanguage: lang,
      datePublished: bai.ngay,
      image: hinh.map((h) => absoluteUrl(h.src)),
      author: { "@type": "Person", name: FOUNDER.name, url: FOUNDER.url },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: url,
      citation: [...bai.nguonDong, ...bai.nguonNay].map((n) => n.url),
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
        ...T.chiMuc.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.ten, item: absoluteUrl(m.href) })),
        { "@type": "ListItem", position: 3, name: bai.ten, item: url },
      ],
    },
  ];
  return (
    <TrangBaiDai
      lang={lang}
      jsonLd={jsonLd}
      ve={T.veDau}
      the={bai.ten}
      title={bai.title}
      moDau={bai.moDau}
      tacGia={FOUNDER.name}
      ngay={bai.ngay}
      phut={bai.phut}
      anhBia={bai.anhBia}
      khoi={bai.khoi}
      hoiDap={bai.hoiDap}
      nguonNhom={[
        { ten: bai.tenNguonDong ?? T.nguonDong, ds: bai.nguonDong },
        { ten: T.nguonNay, ds: bai.nguonNay },
      ]}
      luuY={T.luuY}
    >
      <section className={b.khoi}>
        <h2>{T.docTiep}</h2>
        <TheBai bai={getBaiChamSoc(lang).filter((x) => x.slug !== bai.slug)} lang={lang} />
      </section>
    </TrangBaiDai>
  );
}
