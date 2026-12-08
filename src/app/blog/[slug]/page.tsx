import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPosts } from "@/lib/blog";

type Props = { params: { slug: string } };

function findPost(slug: string) {
  return getBlogPosts().find((post) => post.slug === slug) ?? notFound();
}

export async function generateStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props) {
  const post = findPost(params.slug);
  return {
    title: `${post.title} | Hanna Dang · AIMIND`,
    description: post.summary,
    alternates: { canonical: `https://www.aimind.com.vn/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date, authors: ["Hanna Dang"] },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = findPost(params.slug);
  return (
    <main className="container-main" style={{ maxWidth: 720, paddingBlock: "5rem" }}>
      <Link href="/blog">← Blog của Hanna</Link>
      <article>
        <h1>{post.title}</h1>
        <Link href="/ve-chung-toi/doi-ngu">Hanna Dang</Link> · <time dateTime={post.date}>{post.date}</time>
        <p><em>{post.summary}</em></p>
        {post.paragraphs.map((paragraph, index) => <p key={index} style={{ lineHeight: 1.8 }}>{paragraph}</p>)}
      </article>
    </main>
  );
}
