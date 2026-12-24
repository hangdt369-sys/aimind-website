import Link from "next/link";
import { SU_MENH as T } from "@/data/su-menh";
import c from "./su-menh.module.css";

export default function SuMenh() {
  return (
    <main className={c.trang}>
      <header className={c.dau}>
        <div className={`container-main ${c.dauChu}`}>
          <h1>{T.dau.h1}</h1>
          <p>{T.dau.lead}</p>
        </div>
        <div className={c.toanCanh}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={T.dau.anh.src} alt={T.dau.anh.alt} width={2000} height={1000} fetchPriority="high" />
          <span className={c.nhanHinh}>{T.hinhMinhHoa}</span>
        </div>
      </header>

      <section className={`container-main ${c.viSao}`}>
        <div>
          <h2>{T.viSao.tieuDe}</h2>
          {T.viSao.doan.map((d) => <p key={d}>{d}</p>)}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={T.viSao.anh.src} alt={T.viSao.anh.alt} loading="lazy" width={1200} height={900} />
      </section>

      <section className={c.loi}>
        <div className="container-main">
          <figure>
            <blockquote>{T.loi.cau}</blockquote>
            <figcaption>{T.loi.ai}</figcaption>
          </figure>
          <p>{T.loi.niemTin}</p>
        </div>
      </section>

      <section className={`container-main ${c.lamDuoc}`}>
        <div className={c.lamDuocDau}>
          <h2>{T.lamDuoc.tieuDe}</h2>
          <p>{T.lamDuoc.moDau}</p>
        </div>
        <ul>
          {T.lamDuoc.ds.map((x) => (
            <li key={x.href}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.anh.src} alt={x.anh.alt} loading="lazy" width={960} height={720} />
              <h3>{x.ten}</h3>
              <p>{x.moTa}</p>
              <Link href={x.href} className={c.lienKet}>{x.nut}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={c.tin}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={T.tin.anh.src} alt={T.tin.anh.alt} loading="lazy" width={1152} height={1222} />
        <div className={c.tinChu}>
          <h2>{T.tin.tieuDe}</h2>
          <ul>
            {T.tin.ds.map((x) => (
              <li key={x.ten}><h3>{x.ten}</h3><p>{x.moTa}</p></li>
            ))}
          </ul>
          <div className={c.gioiHan}>
            <p>{T.tin.gioiHan}</p>
            <Link href="/ve-chung-toi/phuong-phap">{T.tin.phuongPhap}</Link>
          </div>
        </div>
      </section>

      <section className={c.mangVe}>
        <picture>
          <source media="(max-width: 900px)" srcSet={T.mangVe.anh.dienThoai} />
          <img src={T.mangVe.anh.src} alt={T.mangVe.anh.alt} loading="lazy" width={1920} height={1080} />
        </picture>
        <div className={`container-main ${c.mangVeChu}`}>
          <div>
            <h2>{T.mangVe.tieuDe}</h2>
            <p>{T.mangVe.doan}</p>
            <div className={c.hang}>
              <Link href={T.mangVe.nut.href} className={c.nut}>{T.mangVe.nut.ten}</Link>
              <Link href={T.mangVe.phu.href} className={c.lienKet}>{T.mangVe.phu.ten}</Link>
            </div>
          </div>
        </div>
        <span className={c.nhanHinh}>{T.hinhMinhHoa}</span>
      </section>
    </main>
  );
}
