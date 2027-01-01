import type { Metadata } from "next";
import Link from "next/link";
import ThuVien from "@/components/trang/ThuVien";
import c from "@/components/trang/danh-sach-bai.module.css";
import t from "@/components/trang/than-tam-tri.module.css";
import { LIBRARY_CATEGORIES, getCategoryArticles } from "@/lib/library";
import { getBaiMoi, getTatCaBai } from "@/lib/tat-ca-bai";

export const metadata: Metadata = {
  title: "Thư viện: bài viết về cảm xúc, mối quan hệ và cách ta nghĩ | AIMIND",
  description:
    "Bài viết về cảm xúc, gia đình, giấc ngủ, thói quen và cách suy nghĩ. Viết bằng lời đời thường, có ghi nguồn nghiên cứu. Tìm theo điều bạn đang nghĩ.",
};

export default function ThuVienPage() {
  const linhVuc = LIBRARY_CATEGORIES.filter((x) => getCategoryArticles(x.slug).length > 0);
  return (
    <main className={c.trang}>
      <header className={c.dau}>
        <div className={c.chu}>
          <h1>Thư viện</h1>
          <p>Ba kệ sách: Thân, Tâm và Trí. Viết bằng lời đời thường, có ghi nguồn nghiên cứu.</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/anh/thu-vien/sh-13_dau-trang_16x9_v1.jpg"
          alt="Năm nhân vật của AIMIND ngồi dưới gốc cây bên hồ, người đọc sách, người pha trà"
          width={1500}
          height={844}
          fetchPriority="high"
        />
      </header>

      <div className={`container-main ${c.than}`}>
        <ThuVien ds={getTatCaBai()} moi={getBaiMoi()} />

        <details className={t.linhVuc}>
          <summary>Xem theo ngành nghiên cứu</summary>
          <ul>
            {linhVuc.map((x) => (
              <li key={x.slug}><Link href={`/thu-vien/${x.slug}`}>{x.vi}</Link></li>
            ))}
          </ul>
        </details>

        <p className={c.cuoi}>
          Muốn đọc chuyện đời thường? <Link href="/blog">Ghé Blog</Link>. Muốn tự quan sát mình?{" "}
          <Link href="/kham-pha">Chọn một bài khám phá</Link>.
        </p>
        <p className={c.nho}>Hình minh họa</p>
      </div>
    </main>
  );
}
