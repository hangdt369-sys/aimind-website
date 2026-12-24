import Link from "next/link";
import { CHU_CUA_HANG as T, duongDanSanPham, giaViet, type SanPham } from "@/data/cua-hang";
import s from "./cua-hang.module.css";

export default function TheSanPham({ ds }: { ds: SanPham[] }) {
  return (
    <div className={s.luoi}>
      {ds.map((x) => (
        <Link key={x.slug} href={duongDanSanPham(x.slug)} className={s.the}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={x.anh[0].src} alt={x.anh[0].alt} width={1600} height={1067} loading="lazy" />
          <div>
            {x.trangThai === "chon-mau" && <small>{T.dangChon}</small>}
            <h3>{x.ten}</h3>
            <p>{x.tomTat}</p>
            {x.gia !== null && <b>{giaViet(x.gia)}</b>}
            <span>Xem chi tiết</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
