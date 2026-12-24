import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SAN_PHAM, duongDanSanPham } from "@/data/cua-hang";
import { ngayViet } from "@/lib/blog";
import { duongDanChamSoc, getBaiChamSoc, neo, type NguonChamSoc } from "@/lib/cham-soc";
import { FOUNDER, SITE_NAME, SITE_URL, absoluteUrl, jsonLdString } from "@/lib/site";
import b from "@/components/blog/blog.module.css";
import c from "@/components/cham-soc/cham-soc.module.css";
import ThanhDoc from "@/components/blog/ThanhDoc";
import Khoi from "@/components/cham-soc/Khoi";
import MucLuc from "@/components/cham-soc/MucLuc";
import TheBai from "@/components/cham-soc/TheBai";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const LUU_Y =
  "Bài viết để hiểu và tự chăm sóc, không thay lời khuyên của bác sĩ. Nếu bạn đang mang thai, có bệnh ngoài da, bệnh về máu, tiểu đường hoặc đang dùng thuốc chống đông, hãy hỏi bác sĩ trước khi dùng dụng cụ trên da.";

const timBai = (slug: string) => getBaiChamSoc().find((x) => x.slug === slug) ?? notFound();

export function generateStaticParams() {
  return getBaiChamSoc().map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const bai = timBai((await props.params).slug);
  const url = absoluteUrl(duongDanChamSoc(bai.slug));
  const images = [{ url: bai.anhBia.src, alt: bai.anhBia.alt }];
  return {
    title: `${bai.seoTitle} | AIMIND`,
    description: bai.moTa,
    alternates: { canonical: url },
    openGraph: {
      type: "article", url, title: bai.title, description: bai.moTa, siteName: SITE_NAME, locale: "vi_VN",
      publishedTime: bai.ngay, authors: [FOUNDER.name], images,
    },
    twitter: { card: "summary_large_image", title: bai.title, description: bai.moTa, images },
  };
}

function Nguon({ ds }: { ds: NguonChamSoc[] }) {
  return (
    <ol className={c.ng}>
      {ds.map((n) => (
        <li key={n.url}>
          {n.ten} <a href={n.url} target="_blank" rel="noopener noreferrer">Đọc nguồn</a>. Loại: {n.loai}.
        </li>
      ))}
    </ol>
  );
}

export default async function BaiChamSocPage(props: Props) {
  const bai = timBai((await props.params).slug);
  const url = absoluteUrl(duongDanChamSoc(bai.slug));
  const muc = bai.khoi.flatMap((k) => (k.loai === "h" ? [{ id: neo(k.text), ten: k.text }] : []));
  const hinh = [bai.anhBia, ...bai.khoi.flatMap((k) => (k.loai === "anh" || k.loai === "tom-tat" ? [k] : []))];
  const sanPham = SAN_PHAM.find((x) => x.baiViet === bai.slug);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: bai.title,
      description: bai.moTa,
      inLanguage: "vi",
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
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Thân", item: absoluteUrl("/than") },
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
          <Link href="/than#cham-soc-co-the" className={`${b.quayLai} ${c.quayLai}`}>← Thân · Chăm sóc cơ thể</Link>
          <div className={`${b.the} ${c.the}`}><span>{bai.ten}</span></div>
          <h1 className={`${b.tieuDe} ${c.tieuDe}`}>{bai.title}</h1>
          <p className={`${b.tomTat} ${c.tomTat}`}>{bai.moDau}</p>
          <div className={`${b.byline} ${c.byline}`}>
            <span className={b.avatar} aria-hidden>{FOUNDER.name.charAt(0)}</span>
            <span>{FOUNDER.name}</span>
            <span className={b.cham}>·</span>
            <time dateTime={bai.ngay}>{ngayViet(bai.ngay)}</time>
            <span className={b.cham}>·</span>
            <span>{bai.phut} phút đọc</span>
          </div>
        </header>
        <figure className={`${b.bia} ${c.bia}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={bai.anhBia.src} alt={bai.anhBia.alt} width={1600} height={1067} fetchPriority="high" />
          <figcaption className={b.chuHinh}>Hình minh họa</figcaption>
        </figure>
      </div>
      <div className={c.khung}>
        <MucLuc muc={muc} />
        <article className={`${b.than} ${c.than}`}>
          {bai.khoi.map((k, i) => <Khoi key={i} k={k} muc={muc} />)}
        </article>
      </div>
      <div className={`${b.cuoi} ${c.cuoi}`}>
        <section className={`${b.khoi} ${c.faq}`}>
          <h2>Câu hỏi thường gặp</h2>
          {bai.hoiDap.map((h) => <div key={h.hoi}><h3>{h.hoi}</h3><p>{h.dap}</p></div>)}
        </section>
        <section className={b.khoi}>
          <h2>Nguồn tham khảo</h2>
          <h3 className={c.nh}>{bai.tenNguonDong ?? "Truyền thống phương Đông"}</h3>
          <Nguon ds={bai.nguonDong} />
          <h3 className={c.nh}>Nghiên cứu và chuyên môn hiện đại</h3>
          <Nguon ds={bai.nguonNay} />
          <p className={c.yt}>{LUU_Y}</p>
        </section>
        <section className={b.khoi}>
          {sanPham && (
            <p className={c.sanPham}>Trong Cửa hàng Thân: <Link href={duongDanSanPham(sanPham.slug)}>{sanPham.ten}</Link></p>
          )}
          <h2>Đọc tiếp trong Thân</h2>
          <TheBai bai={getBaiChamSoc().filter((x) => x.slug !== bai.slug)} />
        </section>
      </div>
    </main>
  );
}
