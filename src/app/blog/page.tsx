import Link from "next/link";
import { getBlogPosts } from "@/lib/blog";

export const metadata = {
  title: "Blog của Hanna Dang | AIMIND",
  description: "Những ghi chép của Hanna Dang về cảm xúc, các mối quan hệ và cách chúng ta nhìn thế giới.",
  alternates: { canonical: "https://www.aimind.com.vn/blog" },
};

export default function BlogPage() {
  const posts = getBlogPosts();
  return (
    <main className="container-main" style={{ maxWidth: 760, paddingBlock: "5rem" }}>
      <h1>Blog của Hanna</h1>
      <p>{metadata.description}</p>
      <Link href="/ve-chung-toi/doi-ngu">Về Hanna Dang</Link>
      <hr />
      {posts.length === 0 && <p>Bài viết đầu tiên của Hanna sẽ xuất hiện tại đây.</p>}
      {posts.map((post) => (
        <article key={post.slug}>
          <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
          <time dateTime={post.date}>{post.date}</time>
          <p>{post.summary}</p>
        </article>
      ))}
    </main>
  );
}
