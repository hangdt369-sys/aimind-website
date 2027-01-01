import Link from "next/link";
import type { NgonNgu } from "@/data/ngon-ngu";
import type { BaiTim } from "@/lib/tim-bai";
import c from "./ngan-sach.module.css";

// Một ngăn trên kệ: tên, lời giới thiệu và các bài. Dùng ở Thư viện, trang Thân, Tâm, Trí, trang chủ đề và danh sách tiếng Anh.
// Bài nằm sau nút "Xem thêm" vẫn có trong trang, nên công cụ tìm kiếm đọc được hết.

const CHU: Record<NgonNgu, { doc: string; them: (n: number) => string; chuDe: string }> = {
  vi: { doc: "đọc", them: (n) => `Xem thêm ${n} bài`, chuDe: "Tìm hiểu thêm" },
  en: { doc: "read", them: (n) => `Show ${n} more`, chuDe: "Learn more" },
};

export function DanhSach({ bai, lang = "vi" }: { bai: BaiTim[]; lang?: NgonNgu }) {
  return (
    <ul className={c.ds}>
      {bai.map((b) => (
        <li key={b.href}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {b.anh ? <img src={b.anh} alt="" loading="lazy" width={360} height={240} /> : <span />}
          <div>
            <Link href={b.href}>{b.title}</Link>
            <p>{b.doc} {CHU[lang].doc}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function NganSach({
  id, ten, moTa, bai, chuDe = [], dau = 3, ngang = false, lang = "vi", cap = "h2", gap,
}: {
  id?: string;
  ten: string;
  moTa: string;
  bai: BaiTim[];
  chuDe?: { ten: string; href: string }[];
  /** Số bài hiện sẵn. */
  dau?: number;
  /** Tên bên trái, bài bên phải (màn hình rộng). */
  ngang?: boolean;
  lang?: NgonNgu;
  cap?: "h2" | "h3";
  /** Trên điện thoại chỉ hiện tên ngăn, bấm mới mở. Màn hình rộng thì luôn mở. */
  gap?: { mo: boolean; bam: () => void };
}) {
  const T = CHU[lang];
  const Ten = cap;
  // Còn đúng một bài thì hiện luôn, khỏi bắt khách bấm.
  const hien = bai.length <= dau + 1 ? bai.length : dau;
  return (
    <section id={id} className={`${c.ngan} ${ngang ? c.ngang : ""} ${gap ? c.gap : ""}`} data-mo={gap?.mo || undefined}>
      <header>
        <Ten>
          <span className={gap && c.rong}>{ten}</span>
          {gap && <button type="button" className={c.hep} aria-expanded={gap.mo} onClick={gap.bam}>{ten} <small>{bai.length} bài</small></button>}
        </Ten>
        <p>{moTa}</p>
        {chuDe.length > 0 && (
          <p className={c.chuDe}>
            {T.chuDe}: {chuDe.map((x, i) => <span key={x.href}>{i > 0 && ", "}<Link href={x.href}>{x.ten}</Link></span>)}
          </p>
        )}
      </header>
      <div>
        <DanhSach bai={bai.slice(0, hien)} lang={lang} />
        {hien < bai.length && (
          <details className={c.them}>
            <summary>{T.them(bai.length - hien)}</summary>
            <DanhSach bai={bai.slice(hien)} lang={lang} />
          </details>
        )}
      </div>
    </section>
  );
}
