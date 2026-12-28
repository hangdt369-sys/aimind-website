import type { ReactNode } from "react";
import Link from "next/link";
import { ngayViet } from "@/lib/blog";
import { neo, type HinhChamSoc, type KhoiChamSoc, type NguonChamSoc } from "@/lib/cham-soc";
import { jsonLdString } from "@/lib/site";
import b from "@/components/blog/blog.module.css";
import ThanhDoc from "@/components/blog/ThanhDoc";
import c from "./cham-soc.module.css";
import Khoi from "./Khoi";
import MucLuc from "./MucLuc";

type Props = {
  jsonLd: unknown[];
  ve: { href: string; ten: string };
  the: string;
  title: string;
  moDau: string;
  tacGia: string;
  ngay: string;
  /** Đứng trước ngày, ví dụ "Cập nhật". */
  chuNgay?: string;
  phut: number;
  anhBia: HinhChamSoc;
  khoi: KhoiChamSoc[];
  hoiDap: { hoi: string; dap: string }[];
  nguonNhom: { ten: string; ds: NguonChamSoc[] }[];
  luuY: string;
  /** Các phần nối sau nguồn tham khảo: bài đọc tiếp, lời mời khám phá. */
  children?: ReactNode;
};

function Nguon({ ds }: { ds: NguonChamSoc[] }) {
  return (
    <ol className={c.ng}>
      {ds.map((n) => (
        <li key={n.url}>
          {n.ten} <a href={n.url} target="_blank" rel="noopener noreferrer">Đọc nguồn</a>. Loại: {n.loai}.
        </li>
      ))}
    </ol>
  );
}

/** Bố cục bài dài có mục lục, dùng chung cho bài phần Thân và bài Thư viện bản sâu. */
export default function TrangBaiDai({ jsonLd, ve, the, title, moDau, tacGia, ngay, chuNgay, phut, anhBia, khoi, hoiDap, nguonNhom, luuY, children }: Props) {
  const muc = khoi.flatMap((k) => (k.loai === "h" ? [{ id: neo(k.text), ten: k.text }] : []));
  return (
    <main className={`${b.trang} ${c.trang}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <ThanhDoc />
      <div className={c.mo2}>
        <header className={`${b.dau} ${c.dau}`}>
          <Link href={ve.href} className={`${b.quayLai} ${c.quayLai}`}>← {ve.ten}</Link>
          <div className={`${b.the} ${c.the}`}><span>{the}</span></div>
          <h1 className={`${b.tieuDe} ${c.tieuDe}`}>{title}</h1>
          <p className={`${b.tomTat} ${c.tomTat}`}>{moDau}</p>
          <div className={`${b.byline} ${c.byline}`}>
            <span className={b.avatar} aria-hidden>{tacGia.charAt(0)}</span>
            <span>{tacGia}</span>
            <span className={b.cham}>·</span>
            <time dateTime={ngay}>{chuNgay && `${chuNgay} `}{ngayViet(ngay)}</time>
            <span className={b.cham}>·</span>
            <span>{phut} phút đọc</span>
          </div>
        </header>
        <figure className={`${b.bia} ${c.bia}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={anhBia.src} alt={anhBia.alt} width={1600} height={1067} fetchPriority="high" />
          <figcaption className={b.chuHinh}>Hình minh họa</figcaption>
        </figure>
      </div>
      <div className={c.khung}>
        <MucLuc muc={muc} />
        <article className={`${b.than} ${c.than}`}>
          {khoi.map((k, i) => <Khoi key={i} k={k} muc={muc} />)}
        </article>
      </div>
      <div className={`${b.cuoi} ${c.cuoi}`}>
        <section className={`${b.khoi} ${c.faq}`}>
          <h2>Câu hỏi thường gặp</h2>
          {hoiDap.map((h) => <div key={h.hoi}><h3>{h.hoi}</h3><p>{h.dap}</p></div>)}
        </section>
        <section className={b.khoi}>
          <h2>Nguồn tham khảo</h2>
          {nguonNhom.map((n) => (
            <div key={n.ten}>
              <h3 className={c.nh}>{n.ten}</h3>
              <Nguon ds={n.ds} />
            </div>
          ))}
          <p className={c.yt}>{luuY}</p>
        </section>
        {children}
      </div>
    </main>
  );
}
