import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Khoi from "@/components/cham-soc/Khoi";
import c from "@/components/cham-soc/cham-soc.module.css";
import BoAnh from "@/components/cua-hang/BoAnh";
import NutMua from "@/components/cua-hang/NutMua";
import TheSanPham from "@/components/cua-hang/TheSanPham";
import s from "@/components/cua-hang/cua-hang.module.css";
import { CHU_CUA_HANG as T, SAN_PHAM, TEN_THONG_SO, duongDanSanPham, giaViet, type SanPham } from "@/data/cua-hang";
import { duongDanChamSoc, getBaiChamSoc, phanAnToan, phanCachDung } from "@/lib/cham-soc";
import { SITE_NAME, SITE_URL, absoluteUrl, jsonLdString } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const tim = (slug: string) => SAN_PHAM.find((x) => x.slug === slug) ?? notFound();

export function generateStaticParams() {
  return SAN_PHAM.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const x = tim((await props.params).slug);
  const url = absoluteUrl(duongDanSanPham(x.slug));
  const images = [{ url: x.anh[0].src, alt: x.anh[0].alt }];
  return {
    title: `${x.ten}: công dụng, cách dùng, lưu ý | AIMIND`,
    description: x.moTa,
    alternates: { canonical: url },
    robots: x.trangThai === "dang-ban" ? undefined : { index: false, follow: true },
    openGraph: { type: "website", url, title: x.ten, description: x.moTa, siteName: SITE_NAME, locale: "vi_VN", images },
  };
}

function ThongSo({ x }: { x: SanPham }) {
  return (
    <table className={s.bang}>
      <tbody>
        {(Object.keys(TEN_THONG_SO) as (keyof SanPham["thongSo"])[]).map((k) => (
          <tr key={k}>
            <th scope="row">{TEN_THONG_SO[k]}</th>
            <td className={x.thongSo[k] ? undefined : s.chua}>{x.thongSo[k] ?? T.chuaCoThongSo}</td>
          </tr>
        ))}
        <tr><th scope="row">Bảo quản</th><td>{x.baoQuan}</td></tr>
      </tbody>
    </table>
  );
}

const Ds = ({ y }: { y: string[] }) => <ul>{y.map((t) => <li key={t}>{t}</li>)}</ul>;

export default async function SanPhamPage(props: Props) {
  const x = tim((await props.params).slug);
  const bai = getBaiChamSoc().find((b) => b.slug === x.baiViet) ?? notFound();
  const url = absoluteUrl(duongDanSanPham(x.slug));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Thân", item: absoluteUrl("/than") },
      { "@type": "ListItem", position: 3, name: "Cửa hàng", item: absoluteUrl("/than/cua-hang") },
      { "@type": "ListItem", position: 4, name: x.ten, item: url },
    ],
  };
  return (
    <main className={s.trang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <div className={s.rong}>
        <nav className={s.duong} aria-label="Đường dẫn">
          <Link href="/than">Thân</Link><Link href="/than/cua-hang">Cửa hàng</Link><span>{x.ten}</span>
        </nav>
        <div className={s.mo}>
          <BoAnh anh={x.anh} />
          <div>
            {x.trangThai === "chon-mau" && <span className={s.tinhTrang}>{T.dangChon}</span>}
            <h1 className={s.h1}>{x.ten}</h1>
            <p className={s.tomTat}>{x.tomTat}</p>
            <p className={s.gia}>{x.gia === null ? T.chuaCoGia : giaViet(x.gia)}</p>
            <NutMua slug={x.slug} />
            {x.trangThai === "chon-mau" && <p className={s.ghiChu}>{T.ghiChuDat}</p>}
          </div>
        </div>

        <section className={`${s.phan} ${s.chuyen}`}>
          <h2>Câu chuyện và nguồn gốc</h2>
          {x.cauChuyen.map((p) => <p key={p}>{p}</p>)}
        </section>
        <section className={s.phan}>
          <h2>Công dụng thực tế và giới hạn</h2>
          <div className={s.hai}>
            <div><h3>Công dụng</h3><Ds y={x.congDung} /></div>
            <div><h3>Giới hạn</h3><Ds y={x.gioiHan} /></div>
          </div>
        </section>
        <section className={s.phan}>
          <h2>Chất liệu và kích thước</h2>
          <ThongSo x={x} />
          <h3>AIMIND chọn mẫu theo</h3>
          <Ds y={x.tieuChi} />
        </section>
        <section className={`${s.phan} ${c.trang}`}>
          <h2>Hướng dẫn sử dụng</h2>
          {phanCachDung(bai).map((p) => (
            <div key={p.ten}>
              <h3>{p.ten}</h3>
              {p.khoi.map((k, i) => <Khoi key={i} k={k} />)}
            </div>
          ))}
        </section>
        <section className={`${s.phan} ${s.luuY}`}>
          <h2>Lưu ý an toàn</h2>
          {phanAnToan(bai).map((k, i) => <Khoi key={i} k={k} />)}
        </section>
        <section className={s.phan}>
          <h2>Bài viết chuyên sâu</h2>
          <Link href={duongDanChamSoc(bai.slug)} className={s.docThem}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={bai.anhThe.src} alt={bai.anhThe.alt} width={1600} height={1067} loading="lazy" />
            <div><strong>{bai.title}</strong><span>Đọc bài, {bai.phut} phút</span></div>
          </Link>
        </section>
        <section className={s.khac}>
          <h2>Sản phẩm khác</h2>
          <TheSanPham ds={SAN_PHAM.filter((y) => y.slug !== x.slug)} />
        </section>
      </div>
    </main>
  );
}
