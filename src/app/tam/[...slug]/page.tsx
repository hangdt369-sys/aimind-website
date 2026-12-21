import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PillarTopicPage from "@/components/content/PillarTopicPage";
import {
  getPillarStaticParams,
  getPillarTopic,
} from "@/lib/pillar-topics";

export function generateStaticParams() {
  return getPillarStaticParams("tam");
}

export async function generateMetadata(
  props: {
    params: Promise<{ slug: string[] }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  const topic = getPillarTopic("tam", params.slug);
  if (!topic) return {};
  return {
    title: `${topic.label} — Tâm | AIMIND`,
    description: topic.description,
  };
}

export default async function TamTopicRoute(
  props: {
    params: Promise<{ slug: string[] }>;
  }
) {
  const params = await props.params;
  const topic = getPillarTopic("tam", params.slug);
  if (!topic) notFound();

  return <PillarTopicPage topic={topic} />;
}
