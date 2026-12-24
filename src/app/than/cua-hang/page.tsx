import Link from "next/link";
import type { Metadata } from "next";
import TheSanPham from "@/components/cua-hang/TheSanPham";
import s from "@/components/cua-hang/cua-hang.module.css";
import { CHU_CUA_HANG as T, SAN_PHAM } from "@/data/cua-hang";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cửa hàng Thân: gua sha, con lăn massage, bàn chải khô, lược | AIMIND",
  description: T.moDau,
  alternates: { canonical: absoluteUrl("/than/cua-hang") },
  // Mở cho Google khi có ít nhất một sản phẩm thật.
  robots: SAN_PHAM.some((x) => x.trangThai === "dang-ban") ? undefined : { index: false, follow: true },
};

export default function CuaHangPage() {
  return (
    <main className={s.trang}>
      <div className={s.rong}>
        <nav className={s.duong} aria-label="Đường dẫn"><Link href="/than">Thân</Link><span>Cửa hàng</span></nav>
        <h1 className={s.h1}>{T.tieuDe}</h1>
        <p className={s.moDau}>{T.moDau}</p>
        <TheSanPham ds={SAN_PHAM} />
      </div>
    </main>
  );
}
