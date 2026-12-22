import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PillarTopicPage from "@/components/content/PillarTopicPage";
import {
  getPillarStaticParams,
  getPillarTopic,
} from "@/lib/pillar-topics";

export function generateStaticParams() {
  return getPillarStaticParams("than");
}

export async function generateMetadata(
  props: {
    params: Promise<{ slug: string[] }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  const topic = getPillarTopic("than", params.slug);
  if (!topic) return {};
  return {
    title: `${topic.label} — Thân | AIMIND`,
    description: topic.description,
  };
}

export default async function ThanTopicRoute(
  props: {
    params: Promise<{ slug: string[] }>;
  }
) {
  const params = await props.params;
  const topic = getPillarTopic("than", params.slug);
  if (!topic) notFound();

  return <PillarTopicPage topic={topic} />;
}
