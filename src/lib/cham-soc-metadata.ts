import type { Metadata } from "next";
import { CHAM_SOC_CHU } from "@/data/cham-soc-chu";
import type { NgonNgu } from "@/data/ngon-ngu";
import { duongDanChamSoc, type BaiChamSoc } from "@/lib/cham-soc";
import { FOUNDER, SITE_NAME, absoluteUrl } from "@/lib/site";

export function metadataChamSoc(bai: BaiChamSoc, lang: NgonNgu): Metadata {
  const url = absoluteUrl(duongDanChamSoc(bai.slug, lang));
  const images = [{ url: bai.anhBia.src, alt: bai.anhBia.alt }];
  return {
    title: `${bai.seoTitle} | AIMIND`,
    description: bai.moTa,
    alternates: { canonical: url },
    openGraph: {
      type: "article", url, title: bai.title, description: bai.moTa, siteName: SITE_NAME, locale: CHAM_SOC_CHU[lang].locale,
      publishedTime: bai.ngay, authors: [FOUNDER.name], images,
    },
    twitter: { card: "summary_large_image", title: bai.title, description: bai.moTa, images },
  };
}
