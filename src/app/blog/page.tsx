import Link from "next/link";
import { getBlogPosts, ngayViet, phutDoc } from "@/lib/blog";
import s from "@/components/blog/blog.module.css";

export const metadata = {
  title: "Blog của Hanna Dang | AIMIND",
  description: "Tản văn đời thường của Hanna Dang: những chuyện nhỏ quanh mình, kể bằng giọng hóm hỉnh và cái nhìn thương người.",
  alternates: { canonical: "https://www.aimind.com.vn/blog" },
};

export default function BlogPage() {
  const posts = getBlogPosts();
  return (
    <main className={s.trang}>
      <div className={s.dsBlog}>
        <header className={s.dsDau}>
          <p className={s.nhanNho}>Tản văn</p>
          <h1>Blog của Hanna</h1>
          <p>{metadata.description}</p>
        </header>
        {posts.length === 0 && <p style={{ textAlign: "center" }}>Bài viết đầu tiên của Hanna sẽ xuất hiện tại đây.</p>}
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className={s.theBlog}>
            {post.anhBia ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.anhBia.src} alt={post.anhBia.alt} width={1600} height={900} />
            ) : (
              <div style={{ aspectRatio: "16/9", background: "#192B43", borderRadius: 14 }} />
            )}
            <div>
              <p className={s.nhanNho} style={{ margin: 0 }}>{ngayViet(post.date)} · {phutDoc(post)} phút đọc</p>
              <h2>{post.title}</h2>
              <p>{post.summary}</p>
              <span className={s.doc}>Đọc bài →</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
