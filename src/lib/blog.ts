import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  summary: string;
  paragraphs: string[];
}

export function getBlogPosts(): BlogPost[] {
  const directory = path.join(process.cwd(), "content", "blog");
  return readdirSync(directory)
    .filter((name) => name.endsWith(".json"))
    .map((name) => {
      const post = JSON.parse(readFileSync(path.join(directory, name), "utf8"));
      return { ...post, slug: name.slice(0, -5) } as BlogPost;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}
