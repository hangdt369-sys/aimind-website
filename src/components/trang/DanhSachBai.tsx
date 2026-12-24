import Link from "next/link";
import EmotionCheckin from "@/components/shared/EmotionCheckin";
import { CAC_BAI, CAC_BAI_TEXT, DAO_THU_TU, type BaiKhamPha } from "@/data/cac-bai-kham-pha";
import { CAC_BAI_EN, CAC_BAI_TEXT_EN, DAO_THU_TU_EN, GHI_CHU_BAI_TIENG_VIET } from "@/data/cac-bai-kham-pha-en";
import type { NgonNgu } from "@/data/ngon-ngu";
import c from "./danh-sach-bai.module.css";

// Trang danh mục bài khám phá, dùng chung cho /kham-pha và /en/explore.

export default function DanhSachBai({ lang }: { lang: NgonNgu }) {
  const en = lang === "en";
  const T = en ? CAC_BAI_TEXT_EN : CAC_BAI_TEXT;
  const bai = en ? CAC_BAI_EN : CAC_BAI;
  const thuTu = en ? DAO_THU_TU_EN : DAO_THU_TU;
  return (
    <main className={c.trang}>
      <header className={c.dau}>
        <div className={c.chu}>
          <h1>{T.title}</h1>
          <p>{T.lead}</p>
          {en && <p className={c.ghiChu}>{GHI_CHU_BAI_TIENG_VIET}</p>}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/anh/kham-pha/sh-04_dau-trang_16x9_v1.jpg" alt={T.altDau} width={1500} height={844} fetchPriority="high" />
      </header>

      <div className={`container-main ${c.than}`}>
        <div className={c.cacDao}>
          {thuTu.map((d) => {
            const ds = bai.filter((b) => b.dao === d);
            return (
              <section key={d} className={c.dao} style={{ "--so": ds.length } as React.CSSProperties}>
                <h2>{T.dao[d].ten}</h2>
                <p className={c.phu}>{T.dao[d].giaiThich}</p>
                <ul>
                  {ds.map((b) => <The key={b.href} bai={b} />)}
                </ul>
              </section>
            );
          })}
        </div>
        <p className={c.nho}>{T.hinhMinhHoa}</p>

        <div className={c.homNay}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/anh/kham-pha/sh-14_hom-nay_3x2_v1.jpg" alt="" loading="lazy" width={1000} height={667} />
          <EmotionCheckin lang={lang} />
        </div>

        <p className={c.cuoi}>
          {T.cuoiTrang.manhGhep}
          <br />
          {T.cuoiTrang.truoc} <a href="/vu-tru">{T.cuoiTrang.vuTru}</a> {T.cuoiTrang.giua} <Link href="/thu-vien">{T.cuoiTrang.thuVien}</Link>.
        </p>
      </div>
    </main>
  );
}

export function The({ bai }: { bai: BaiKhamPha }) {
  return (
    <li className={c.the}>
      <span className={c.khungAnh}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bai.anh} alt="" loading="lazy" width={1000} height={667} />
      </span>
      <div className={c.ten}>
        <h3>{bai.ten}</h3>
        <p className={c.nho}>{bai.meta}</p>
      </div>
      <p className={c.moTa}>{bai.moTa}</p>
      <Link href={bai.href} className={c.nut}>{bai.nut}</Link>
    </li>
  );
}
