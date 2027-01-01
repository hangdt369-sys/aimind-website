import Link from "next/link";
import { CAC_BAI } from "@/data/cac-bai-kham-pha";
import { DAO_THEO_THU_TU, HAI_PHUT, TRANG_DAO, type KhoaDao } from "@/data/than-tam-tri";
import { KE_SACH } from "@/data/ke-sach";
import { articles } from "@/lib/articles";
import { getTatCaBai } from "@/lib/tat-ca-bai";
import { The } from "./DanhSachBai";
import NganSach from "./NganSach";
import c from "./danh-sach-bai.module.css";
import t from "./than-tam-tri.module.css";

// Khuôn chung của ba trang Thân, Tâm, Trí. Các ngăn bài lấy từ src/data/ke-sach.ts, giống hệt Thư viện.

export default function ThanTamTri({ dao }: { dao: KhoaDao }) {
  const T = TRANG_DAO[dao];
  const ke = KE_SACH.find((k) => k.khoa === dao)!;
  const moiBai = getTatCaBai();
  const kham = CAC_BAI.filter((b) => b.dao === T.ten);
  return (
    <main className={c.trang}>
      <header className={c.dau}>
        <div className={c.chu}>
          <nav className={t.baDao} aria-label="Thân, Tâm, Trí">
            {DAO_THEO_THU_TU.map((k) => (
              <Link key={k} href={`/${k}`} aria-current={k === dao ? "page" : undefined}>{TRANG_DAO[k].ten}</Link>
            ))}
          </nav>
          <h1>{T.title}</h1>
          <p>{T.lead}</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={T.anh.src} alt={T.anh.alt} width={1500} height={844} fetchPriority="high" />
      </header>

      <div className={`container-main ${c.than}`}>
        <section>
          <h2 className={t.h2}>{T.gap.tieuDe}</h2>
          <ul className={t.gap}>
            {T.gap.ds.map((g) => {
              const bai = articles.find((a) => a.slug === g.bai);
              if (!bai) return null;
              return (
                <li key={g.bai}>
                  <h3>{g.chuyen}</h3>
                  <Link href={`/kien-thuc/bai-viet/${bai.slug}`}>{bai.title}</Link>
                  <p className={c.nho}>{bai.readTime} đọc</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section className={t.khoi} id="doc">
          <h2 className={t.h2}>Đọc theo điều bạn quan tâm</h2>
          <nav className={t.nhay} aria-label="Các ngăn bài">
            {ke.ngan.map((n) => <a key={n.id} href={`#${n.id}`}>{n.ten}</a>)}
          </nav>
          <div className={t.cacNgan}>
            {ke.ngan.map((n) => (
              <NganSach key={n.id} id={n.id} cap="h3" ngang ten={n.ten} moTa={n.moTa} chuDe={n.chuDe} bai={moiBai.filter((b) => n.bai.includes(b.slug))} />
            ))}
          </div>
          <Link href="/thu-vien" className={t.lienKet}>Xem cả Thư viện</Link>
        </section>

        <section className={t.khoi}>
          <h2 className={t.h2}>{T.tieuDeBai}</h2>
          <p className={c.phu}>Kết quả hiện ngay và không phải chẩn đoán.</p>
          <ul className={t.kham} data-so={kham.length}>
            {kham.map((b) => <The key={b.href} bai={b} />)}
          </ul>
        </section>

        {T.bay && (
          <section className={t.khoi}>
            <h2 className={t.h2}>{T.bay.tieuDe}</h2>
            <dl className={t.bay}>
              {T.bay.ds.map((b) => (
                <div key={b.ten}>
                  <dt>{b.ten}</dt>
                  <dd>{b.moTa}</dd>
                </div>
              ))}
            </dl>
            <Link href={T.bay.href} className={t.lienKet}>{T.bay.nut}</Link>
          </section>
        )}

        <section className={t.haiPhut}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={T.haiPhut.anh.src} alt={T.haiPhut.anh.alt} loading="lazy" width={900} height={1125} />
          <div>
            <h2 className={t.h2}>{HAI_PHUT}</h2>
            <p>{T.haiPhut.viec}</p>
            <p className={t.nhe}>{T.haiPhut.nho}</p>
          </div>
        </section>

        <section className={t.khoi}>
          <h2 className={t.h2}>{T.chuDe.tieuDe}</h2>
          <ul className={t.chuDe}>
            {T.chuDe.ds.map((x) => (
              <li key={x.href}>
                <Link href={x.href}>{x.ten}</Link>
                <p>{x.moTa}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={t.khoi}>
          <h2 className={t.h2}>Đi tiếp</h2>
          <ul className={t.diTiep}>
            {DAO_THEO_THU_TU.filter((k) => k !== dao).map((k) => (
              <li key={k}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={TRANG_DAO[k].anh.src} alt="" loading="lazy" width={1500} height={844} />
                <Link href={`/${k}`}>{TRANG_DAO[k].ten}</Link>
                <p>{TRANG_DAO[k].gioiThieu}</p>
              </li>
            ))}
          </ul>
        </section>
        <p className={`${c.nho} ${t.cuoi}`}>Hình minh họa</p>
      </div>
    </main>
  );
}
