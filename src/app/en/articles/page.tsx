import type { Metadata } from "next";
import Link from "next/link";
import NganSach from "@/components/trang/NganSach";
import c from "@/components/trang/danh-sach-bai.module.css";
import t from "@/components/trang/than-tam-tri.module.css";
import tv from "@/components/trang/thu-vien.module.css";
import { BAI_VIET_EN as T } from "@/data/cham-soc-chu";
import { KE_SACH } from "@/data/ke-sach";
import { getTatCaBaiEn } from "@/lib/tat-ca-bai";

export const metadata: Metadata = {
  title: T.metaTitle,
  description: T.metaDescription,
  openGraph: { title: T.metaTitle, description: T.metaDescription, locale: "en_US" },
  twitter: { card: "summary_large_image", title: T.metaTitle, description: T.metaDescription },
};

export default function EnArticlesPage() {
  const bai = getTatCaBaiEn();
  // Ngăn nào chưa có bài tiếng Anh thì chưa hiện.
  const ke = KE_SACH.map((k) => ({ ...k, ngan: k.ngan.filter((n) => bai.some((b) => n.bai.includes(b.slug))) }));
  return (
    <main className={c.trang}>
      <header className={c.dau}>
        <div className={c.chu}>
          <h1>{T.title}</h1>
          <p>{T.lead}</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/anh/thu-vien/sh-13_dau-trang_16x9_v1.jpg"
          alt="The five AIMIND characters sitting under a tree by a lake, one reading, one making tea"
          width={1500}
          height={844}
          fetchPriority="high"
        />
      </header>
      <div className={`container-main ${c.than}`}>
        <nav className={t.nhay} aria-label="Shelves">
          {ke.map((k) => <a key={k.khoa} href={`#${k.khoa}`}>{k.en.ten}</a>)}
        </nav>
        {ke.map((k) => (
          <section key={k.khoa} id={k.khoa} className={tv.ke}>
            <header>
              <h2>{k.en.ten}</h2>
              <p>{k.en.moTa}</p>
            </header>
            <div className={tv.luoi}>
              {k.ngan.map((n) => (
                <NganSach key={n.id} id={n.id} cap="h3" lang="en" dau={4} ten={n.en.ten} moTa={n.en.moTa} bai={bai.filter((b) => n.bai.includes(b.slug))} />
              ))}
            </div>
          </section>
        ))}
        <p className={c.cuoi}>{T.conLai} <Link href="/thu-vien">{T.nutThuVien}</Link></p>
      </div>
    </main>
  );
}
