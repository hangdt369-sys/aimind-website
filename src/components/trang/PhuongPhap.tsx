import Link from "next/link";
import { NGHIEN_CUU } from "@/data/nghien-cuu";
import { PHUONG_PHAP as T } from "@/data/phuong-phap";
import TinNhan from "./TinNhan";
import c from "./phuong-phap.module.css";

/* eslint-disable @next/next/no-img-element */
export default function PhuongPhap() {
  return (
    <main className={c.trang}>
      <header className={c.dau}>
        <div className={c.dauChu}>
          <h1>{T.dau.h1}</h1>
          <p>{T.dau.lead}</p>
        </div>
        <div className={c.dauAnh}>
          <img src={T.dau.anh.src} alt={T.dau.anh.alt} width={1250} height={1000} fetchPriority="high" />
          <span className={c.nhanHinh}>{T.hinhMinhHoa}</span>
        </div>
      </header>

      <TinNhan />

      <section className={c.trietLy}>
        <div className={c.canh}>
          <img src={T.trietLy.anh.src} alt={T.trietLy.anh.alt} loading="lazy" width={1920} height={1080} />
          <p className={c.cau}>{T.trietLy.cau}</p>
        </div>
        <div className="container-main">
          <h2>{T.trietLy.tieuDe}</h2>
          <ul>
            {T.trietLy.ds.map((x) => (
              <li key={x.ten}><h3>{x.ten}</h3><p>{x.moTa}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={c.buoc}>
        <div className="container-main">
          <h2>{T.buoc.tieuDe}</h2>
          <ol>
            {T.buoc.ds.map((x, i) => (
              <li key={x.ten}>
                <img src={x.anh.src} alt={x.anh.alt} loading="lazy" width={720} height={900} />
                <div><h3>{i + 1}. {x.ten}</h3><p>{x.moTa}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`container-main ${c.tinh}`} id="cach-tinh">
        <div>
          <h2>{T.tinh.tieuDe}</h2>
          <p>{T.tinh.moDau}</p>
        </div>
        <div>
          {T.tinh.ds.map((x) => (
            <details key={x.id}>
              <summary>{x.ten}</summary>
              <p>{x.cach}</p>
              <h3>{T.tinh.nguon}</h3>
              <ul>
                {NGHIEN_CUU[x.id].nguon.map((n) => (
                  <li key={n.url}>
                    <a href={n.url} target="_blank" rel="noopener noreferrer">{n.ten}</a>
                    <span>{n.dung}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>

      <section className={c.gioiHan}>
        <div className="container-main">
          <h2>{T.gioiHan.tieuDe}</h2>
          <ul>
            {T.gioiHan.ds.map((x) => (
              <li key={x.ten}><h3>{x.ten}</h3><p>{x.moTa}</p></li>
            ))}
          </ul>
          <Link href={T.gioiHan.rieng.href} className={c.lienKet}>{T.gioiHan.rieng.ten}</Link>
        </div>
      </section>

      <section className={c.cuoi}>
        <img src={T.cuoi.anh.src} alt={T.cuoi.anh.alt} loading="lazy" width={1200} height={900} />
        <div>
          <h2>{T.cuoi.tieuDe}</h2>
          <p>{T.cuoi.moTa}</p>
          <div className={c.hang}>
            <Link href={T.cuoi.nut.href} className={c.nut}>{T.cuoi.nut.ten}</Link>
            <Link href={T.cuoi.phu.href} className={c.lienKet}>{T.cuoi.phu.ten}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
