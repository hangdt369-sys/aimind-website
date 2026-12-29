import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import TheBai from "@/components/cham-soc/TheBai";
import cs from "@/components/cham-soc/cham-soc.module.css";
import c from "@/components/trang/danh-sach-bai.module.css";
import t from "@/components/trang/than-tam-tri.module.css";
import { BAI_VIET_EN as T } from "@/data/cham-soc-chu";
import { theBaiSauEn } from "@/components/content/BaiVietSauEn";
import { getBaiSauEn } from "@/lib/bai-sau";
import { getBaiChamSoc } from "@/lib/cham-soc";

export const metadata: Metadata = {
  title: T.metaTitle,
  description: T.metaDescription,
  openGraph: { title: T.metaTitle, description: T.metaDescription, locale: "en_US" },
  twitter: { card: "summary_large_image", title: T.metaTitle, description: T.metaDescription },
};

export default function EnArticlesPage() {
  const bai = getBaiSauEn();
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
      <section className={`${cs.trang} ${t.chamSoc}`}>
        <div className="container-main">
          {T.nhomTamTri.map((nhom, i) => (
            <Fragment key={nhom.ten}>
              <h2 className={`${t.h2} ${t.nhom} ${i > 0 ? t.nhomSau : ""}`}>{nhom.ten}</h2>
              <TheBai bai={bai.filter((b) => nhom.the.includes(b.the)).map(theBaiSauEn)} lang="en" />
            </Fragment>
          ))}
          <h2 className={`${t.h2} ${t.nhom} ${t.nhomSau}`}>{T.nhom}</h2>
          <TheBai bai={getBaiChamSoc("en")} lang="en" />
          <p className={t.sauThe}>{T.conLai} <Link href="/thu-vien">{T.nutThuVien}</Link></p>
        </div>
      </section>
    </main>
  );
}
