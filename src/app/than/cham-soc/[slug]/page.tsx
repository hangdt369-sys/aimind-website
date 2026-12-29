import { notFound } from "next/navigation";
import type { Metadata } from "next";
import TrangBaiChamSoc from "@/components/cham-soc/TrangBaiChamSoc";
import { getBaiChamSoc } from "@/lib/cham-soc";
import { metadataChamSoc } from "@/lib/cham-soc-metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const timBai = (slug: string) => getBaiChamSoc().find((x) => x.slug === slug) ?? notFound();

export function generateStaticParams() {
  return getBaiChamSoc().map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return metadataChamSoc(timBai((await props.params).slug), "vi");
}

export default async function BaiChamSocPage(props: Props) {
  return <TrangBaiChamSoc bai={timBai((await props.params).slug)} lang="vi" />;
}
