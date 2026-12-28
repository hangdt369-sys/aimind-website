import Link from "next/link";
import { ngayViet } from "@/lib/blog";
import { duongDanChamSoc, getBaiChamSoc, neo, type BaiChamSoc, type NguonChamSoc } from "@/lib/cham-soc";
import { CHAM_SOC_CHU } from "@/data/cham-soc-chu";
import type { NgonNgu } from "@/data/ngon-ngu";
import { FOUNDER, SITE_NAME, SITE_URL, absoluteUrl, jsonLdString } from "@/lib/site";
import b from "@/components/blog/blog.module.css";
import c from "@/components/cham-soc/cham-soc.module.css";
import ThanhDoc from "@/components/blog/ThanhDoc";
import Khoi from "@/components/cham-soc/Khoi";
import MucLuc from "@/components/cham-soc/MucLuc";
import TheBai from "@/components/cham-soc/TheBai";

const ngayAnh = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Nguon({ ds, lang }: { ds: NguonChamSoc[]; lang: NgonNgu }) {
  const T = CHAM_SOC_CHU[lang];
  return (
    <ol className={c.ng}>
      {ds.map((n) => (
        <li key={n.url}>
          {n.ten} <a href={n.url} target="_blank" rel="noopener noreferrer">{T.docNguon}</a>. {T.loai}: {n.loai}.
        </li>
      ))}
    </ol>
  );
}

/** Trang một bài chăm sóc cơ thể, dùng chung cho bản tiếng Việt và tiếng Anh. */
export default function TrangBaiChamSoc({ bai, lang }: { bai: BaiChamSoc; lang: NgonNgu }) {
  const T = CHAM_SOC_CHU[lang];
  const url = absoluteUrl(duongDanChamSoc(bai.slug, lang));
  const muc = bai.khoi.flatMap((k) => (k.loai === "h" ? [{ id: neo(k.text), ten: k.text }] : []));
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
    <main className={`${b.trang} ${c.trang}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <ThanhDoc />
      <div className={c.mo2}>
        <header className={`${b.dau} ${c.dau}`}>
          <Link href={T.veDau.href} className={`${b.quayLai} ${c.quayLai}`}>{T.veDau.chu}</Link>
          <div className={`${b.the} ${c.the}`}><span>{bai.ten}</span></div>
          <h1 className={`${b.tieuDe} ${c.tieuDe}`}>{bai.title}</h1>
          <p className={`${b.tomTat} ${c.tomTat}`}>{bai.moDau}</p>
          <div className={`${b.byline} ${c.byline}`}>
            <span className={b.avatar} aria-hidden>{FOUNDER.name.charAt(0)}</span>
            <span>{FOUNDER.name}</span>
            <span className={b.cham}>·</span>
            <time dateTime={bai.ngay}>{lang === "en" ? ngayAnh(bai.ngay) : ngayViet(bai.ngay)}</time>
            <span className={b.cham}>·</span>
            <span>{bai.phut} {T.phutDoc}</span>
          </div>
        </header>
        <figure className={`${b.bia} ${c.bia}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={bai.anhBia.src} alt={bai.anhBia.alt} width={1600} height={1067} fetchPriority="high" />
          <figcaption className={b.chuHinh}>{T.hinhMinhHoa}</figcaption>
        </figure>
      </div>
      <div className={c.khung}>
        <MucLuc muc={muc} ten={T.trongBai} />
        <article className={`${b.than} ${c.than}`}>
          {bai.khoi.map((k, i) => <Khoi key={i} k={k} muc={muc} lang={lang} />)}
        </article>
      </div>
      <div className={`${b.cuoi} ${c.cuoi}`}>
        <section className={`${b.khoi} ${c.faq}`}>
          <h2>{T.hoiDap}</h2>
          {bai.hoiDap.map((h) => <div key={h.hoi}><h3>{h.hoi}</h3><p>{h.dap}</p></div>)}
        </section>
        <section className={b.khoi}>
          <h2>{T.nguon}</h2>
          <h3 className={c.nh}>{bai.tenNguonDong ?? T.nguonDong}</h3>
          <Nguon ds={bai.nguonDong} lang={lang} />
          <h3 className={c.nh}>{T.nguonNay}</h3>
          <Nguon ds={bai.nguonNay} lang={lang} />
          <p className={c.yt}>{T.luuY}</p>
        </section>
        <section className={b.khoi}>
          <h2>{T.docTiep}</h2>
          <TheBai bai={getBaiChamSoc(lang).filter((x) => x.slug !== bai.slug)} lang={lang} />
        </section>
      </div>
    </main>
  );
}
