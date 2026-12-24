import Link from "next/link";
import { duongDanChamSoc, type BaiChamSoc } from "@/lib/cham-soc";
import c from "./cham-soc.module.css";

/** Lưới thẻ bài chăm sóc cơ thể, dùng ở trang Thân và cuối mỗi bài. Đặt bên trong phần tử có lớp c.trang. */
export default function TheBai({ bai }: { bai: BaiChamSoc[] }) {
  return (
    <div className={c.kt}>
      {bai.map((b) => (
        <Link key={b.slug} href={duongDanChamSoc(b.slug)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.anhThe.src} alt={b.anhThe.alt} loading="lazy" width={1600} height={1067} />
          <div>
            <small>{b.ten} · {b.phut} phút đọc</small>
            <h3>{b.title}</h3>
          </div>
        </Link>
      ))}
    </div>
  );
}
