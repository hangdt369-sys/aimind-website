import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/blog";
import { FOUNDER, SITE_NAME, SITE_URL, absoluteUrl, jsonLdString } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

function findPost(slug: string) {
  return getBlogPosts().find((post) => post.slug === slug) ?? notFound();
}

export async function generateStaticParams() {
  return getBlogPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const post = findPost(params.slug);
  const title = `${post.title} | Hanna Dang · AIMIND`;
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.summary,
      siteName: SITE_NAME,
      locale: "vi_VN",
      publishedTime: post.date,
      authors: [FOUNDER.name],
    },
    twitter: { card: "summary", title: post.title, description: post.summary },
  };
}

export default async function BlogPostPage(props: Props) {
  const params = await props.params;
  const post = findPost(params.slug);
  const url = absoluteUrl(`/blog/${post.slug}`);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.summary,
      inLanguage: "vi",
      datePublished: post.date,
      author: { "@type": "Person", name: FOUNDER.name, url: FOUNDER.url },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog của Hanna", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  return (
    <main className="container-main" style={{ maxWidth: 720, paddingBlock: "5rem" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
      <Link href="/blog">← Blog của Hanna</Link>
      <article>
        <h1>{post.title}</h1>
        Hanna Dang · <time dateTime={post.date}>{post.date}</time>
        <p><em>{post.summary}</em></p>
        {post.paragraphs.map((paragraph, index) => <p key={index} style={{ lineHeight: 1.8 }}>{paragraph}</p>)}
      </article>
    </main>
  );
}
