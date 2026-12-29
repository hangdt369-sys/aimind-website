import { notFound } from "next/navigation";
import type { Metadata } from "next";
import TrangBaiChamSoc from "@/components/cham-soc/TrangBaiChamSoc";
import BaiVietSauEn, { metadataBaiSauEn } from "@/components/content/BaiVietSauEn";
import { getBaiSauEn } from "@/lib/bai-sau";
import { getBaiChamSoc } from "@/lib/cham-soc";
import { metadataChamSoc } from "@/lib/cham-soc-metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// Hai loại bài dùng chung /en/articles: bài Thư viện (content/bai-viet-en) và bài chăm sóc cơ thể (content/cham-soc-en).
const baiSau = (slug: string) => getBaiSauEn().find((x) => x.slug === slug);
const baiChamSoc = (slug: string) => getBaiChamSoc("en").find((x) => x.slug === slug) ?? notFound();

export function generateStaticParams() {
  return [...getBaiSauEn(), ...getBaiChamSoc("en")].map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const sau = baiSau(slug);
  return sau ? metadataBaiSauEn(sau) : metadataChamSoc(baiChamSoc(slug), "en");
}

export default async function EnArticlePage(props: Props) {
  const { slug } = await props.params;
  const sau = baiSau(slug);
  return sau ? <BaiVietSauEn bai={sau} /> : <TrangBaiChamSoc bai={baiChamSoc(slug)} lang="en" />;
}
