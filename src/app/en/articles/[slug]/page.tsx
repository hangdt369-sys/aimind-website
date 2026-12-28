import { notFound } from "next/navigation";
import type { Metadata } from "next";
import TrangBaiChamSoc from "@/components/cham-soc/TrangBaiChamSoc";
import { getBaiChamSoc } from "@/lib/cham-soc";
import { metadataChamSoc } from "@/lib/cham-soc-metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const timBai = (slug: string) => getBaiChamSoc("en").find((x) => x.slug === slug) ?? notFound();

export function generateStaticParams() {
  return getBaiChamSoc("en").map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return metadataChamSoc(timBai((await props.params).slug), "en");
}

export default async function EnArticlePage(props: Props) {
  return <TrangBaiChamSoc bai={timBai((await props.params).slug)} lang="en" />;
}
