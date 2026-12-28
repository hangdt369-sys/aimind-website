import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { duongDanChamSoc, getBaiChamSoc } from "@/lib/cham-soc";
import { FOUNDER, SITE_NAME, SITE_URL, absoluteUrl, jsonLdString } from "@/lib/site";
import b from "@/components/blog/blog.module.css";
import TheBai from "@/components/cham-soc/TheBai";
import TrangBaiDai from "@/components/cham-soc/TrangBaiDai";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const LUU_Y =
  "Bài viết để hiểu và tự chăm sóc, không thay lời khuyên của bác sĩ. Nếu bạn đang mang thai, đang điều trị bệnh hoặc dùng thuốc hằng ngày, hãy hỏi bác sĩ một câu trước khi bắt đầu.";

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

export default async function BaiChamSocPage(props: Props) {
  const bai = timBai((await props.params).slug);
  const url = absoluteUrl(duongDanChamSoc(bai.slug));
  const hinh = [bai.anhBia, ...bai.khoi.flatMap((k) => (k.loai === "anh" || k.loai === "tom-tat" ? [k] : []))];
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
    <TrangBaiDai
      jsonLd={jsonLd}
      ve={{ href: "/than#cham-soc-co-the", ten: "Thân · Chăm sóc cơ thể" }}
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
        { ten: bai.tenNguonDong ?? "Truyền thống phương Đông", ds: bai.nguonDong },
        { ten: "Nghiên cứu và chuyên môn hiện đại", ds: bai.nguonNay },
      ]}
      luuY={LUU_Y}
    >
      <section className={b.khoi}>
        <h2>Đọc tiếp trong Thân</h2>
        <TheBai bai={getBaiChamSoc().filter((x) => x.slug !== bai.slug)} />
      </section>
    </TrangBaiDai>
  );
}
