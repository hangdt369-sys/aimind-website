import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DanhSach } from "@/components/trang/NganSach";
import c from "@/components/trang/danh-sach-bai.module.css";
import t from "@/components/trang/than-tam-tri.module.css";
import {
  LIBRARY_CATEGORIES,
  getCategoryArticles,
  getLibraryCategory,
} from "@/lib/library";
import { getTatCaBai } from "@/lib/tat-ca-bai";

export function generateStaticParams() {
  return LIBRARY_CATEGORIES.map((category) => ({ category: category.slug }));
}

export async function generateMetadata(
  props: {
    params: Promise<{ category: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  const category = getLibraryCategory(params.category);
  if (!category) return {};
  return {
    title: `${category.label} — ${category.vi} | Thư viện AIMIND`,
    description: category.description,
    // Chủ đề chưa có bài thì tạm ẩn với công cụ tìm kiếm, có bài sẽ tự hiện lại.
    ...(getCategoryArticles(category.slug).length === 0 && {
      robots: { index: false, follow: true },
    }),
  };
}

export default async function LibraryCategoryPage(
  props: {
    params: Promise<{ category: string }>;
  }
) {
  const params = await props.params;
  const category = getLibraryCategory(params.category);
  if (!category) notFound();

  const slugs = getCategoryArticles(category.slug).map((a) => a.slug);
  const bai = getTatCaBai().filter((b) => slugs.includes(b.slug));
  const nganhKhac = LIBRARY_CATEGORIES.filter(
    (x) => x.slug !== category.slug && getCategoryArticles(x.slug).length > 0,
  );

  return (
    <main className={c.trang}>
      <header className={t.dauChuDe}>
        <div className="container-main">
          <nav className={t.duong} aria-label="Bạn đang ở">
            <Link href="/thu-vien">Thư viện</Link>
          </nav>
          <h1>{category.vi}</h1>
          <p>{category.description}</p>
        </div>
      </header>

      <div className={`container-main ${c.than}`}>
        <section>
          <h2 className={t.h2}>{bai.length > 0 ? `${bai.length} bài viết` : "Chủ đề này đang được AIMIND biên soạn"}</h2>
          <div className={t.haiCot}><DanhSach bai={bai} /></div>
        </section>
        <section className={t.khoi}>
          <h2 className={t.h2}>Ngành nghiên cứu khác</h2>
          <nav className={t.nhay} aria-label="Ngành nghiên cứu khác">
            {nganhKhac.map((x) => <Link key={x.slug} href={`/thu-vien/${x.slug}`}>{x.vi}</Link>)}
            <Link href="/thu-vien">Cả Thư viện</Link>
          </nav>
        </section>
      </div>
    </main>
  );
}
