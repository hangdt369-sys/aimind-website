"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { THANH_DUOI, hienThanhDuoi, ngonNguCua, type HinhThanhDuoi } from "@/data/ngon-ngu";
import c from "./thanh-duoi.module.css";

const HINH: Record<HinhThanhDuoi, React.ReactNode> = {
  nha: <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />,
  laBan: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></>,
  sach: <path d="M12 6c-2-1.6-5-2-8-1.6v14c3-.4 6 0 8 1.6 2-1.6 5-2 8-1.6v-14c-3-.4-6 0-8 1.6zM12 6v14" />,
  thu: <path d="M3.5 6h17v12h-17zM4 6.5l8 6.5 8-6.5" />,
  hanhTinh: <><circle cx="12" cy="12" r="5.5" /><path d="M6.8 14.5c-3 2-4.6 3.7-4 4.6.9 1.3 6-1 11.3-5S22.3 6.2 21.4 5c-.6-.8-2.7-.3-5.5 1" /></>,
};

/** Thanh bấm nhanh dưới màn hình, chỉ hiện trên điện thoại (từ 900px trở xuống). */
export default function ThanhDuoi() {
  const pathname = usePathname();
  if (!hienThanhDuoi(pathname)) return null;
  const lang = ngonNguCua(pathname);
  const T = THANH_DUOI[lang];
  return (
    <div className={c.cho}>
      <nav className={c.thanh} aria-label={T.aria} lang={lang === "en" ? "en" : undefined}>
        {T.muc.map((m) => {
          const noiDung = (
            <>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">{HINH[m.hinh]}</svg>
              {m.label}
            </>
          );
          // Vũ trụ là trang tải riêng nên dùng thẻ a, như các nút khác trên web.
          return m.href === "/vu-tru"
            ? <a key={m.href} href={m.href}>{noiDung}</a>
            : <Link key={m.href} href={m.href} aria-current={pathname === m.href ? "page" : undefined}>{noiDung}</Link>;
        })}
      </nav>
    </div>
  );
}
