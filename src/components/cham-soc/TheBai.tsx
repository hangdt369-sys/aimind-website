import Link from "next/link";
import { duongDanChamSoc, type BaiChamSoc } from "@/lib/cham-soc";
import { CHAM_SOC_CHU } from "@/data/cham-soc-chu";
import type { NgonNgu } from "@/data/ngon-ngu";
import c from "./cham-soc.module.css";

/** Lưới thẻ bài chăm sóc cơ thể, dùng ở trang Thân và cuối mỗi bài. Đặt bên trong phần tử có lớp c.trang. */
export default function TheBai({ bai, lang = "vi" }: { bai: Pick<BaiChamSoc, "slug" | "ten" | "title" | "phut" | "anhThe">[]; lang?: NgonNgu }) {
  return (
    <div className={c.kt}>
      {bai.map((b) => (
        <Link key={b.slug} href={duongDanChamSoc(b.slug, lang)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.anhThe.src} alt={b.anhThe.alt} loading="lazy" width={1600} height={1067} />
          <div>
            <small>{b.ten} · {b.phut} {CHAM_SOC_CHU[lang].phutDoc}</small>
            <h3>{b.title}</h3>
          </div>
        </Link>
      ))}
    </div>
  );
}
