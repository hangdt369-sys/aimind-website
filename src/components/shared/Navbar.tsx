"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import MoiTiengAnh from "@/components/shared/MoiTiengAnh";
import NutNgonNgu from "@/components/shared/NutNgonNgu";
import { CHU_KHUNG, MENU, hienNutNgonNgu, ngonNguCua, type MucMenu } from "@/data/ngon-ngu";
import c from "./navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const lang = ngonNguCua(pathname);

  // <html lang> đặt ở layout gốc là "vi"; đổi theo trang để trình đọc màn hình đọc đúng giọng.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Vũ trụ là trang toàn màn hình, không hiện thanh điều hướng chung.
  if (pathname === "/vu-tru") return null;
  // key: sang trang khác thì menu tự đóng.
  return <ThanhMenu key={pathname} pathname={pathname} />;
}

function ThanhMenu({ pathname }: { pathname: string }) {
  const [moDienThoai, setMoDienThoai] = useState(false);
  const lang = ngonNguCua(pathname);
  const T = CHU_KHUNG[lang];
  const menu = MENU[lang];
  const hienTai = (href: string) => (pathname === href ? "page" as const : undefined);

  return (
    <nav
      className={c.thanh}
      aria-label={T.menuAria}
      lang={lang === "en" ? "en" : undefined}
      onKeyDown={(e) => { if (e.key === "Escape") setMoDienThoai(false); }}
    >
      <div className={`container-main ${c.hang}`}>
        <Link href={lang === "en" ? "/en" : "/"} aria-label={T.logoAria} className={c.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-aimind.svg" alt="AIMIND Universe" width={132} height={40} />
        </Link>

        <ul className={c.mayTinh}>
          {menu.map((m) => (
            <li key={m.label}>
              {m.href
                ? <Link href={m.href} className={c.muc} aria-current={hienTai(m.href)}>{m.label}</Link>
                : <DanhSachCon muc={m} pathname={pathname} />}
            </li>
          ))}
        </ul>

        <div className={c.phai}>
          {hienNutNgonNgu(pathname) && <NutNgonNgu pathname={pathname} lang={lang} nhom={T.nhomNgonNgu} />}
          <a href="/vu-tru" className={`${c.nutVuTru} ${c.chiMayTinh}`}>{T.nutVuTru}</a>
          <button
            type="button"
            className={c.nutMenu}
            aria-label={moDienThoai ? T.dongMenu : T.moMenu}
            aria-expanded={moDienThoai}
            aria-controls="menu-dien-thoai"
            onClick={() => setMoDienThoai(!moDienThoai)}
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={moDienThoai ? "M18 6L6 18M6 6l12 12" : "M3 12h18M3 6h18M3 18h18"} />
            </svg>
          </button>
        </div>
      </div>

      <div id="menu-dien-thoai" className={c.dienThoai} hidden={!moDienThoai}>
        <a href="/vu-tru" className={c.nutVuTru}>{T.nutVuTru}</a>
        <ul>
          {menu.map((m) => (
            <li key={m.label}>
              {m.href ? (
                <Link href={m.href} aria-current={hienTai(m.href)} onClick={() => setMoDienThoai(false)}>{m.label}</Link>
              ) : (
                <>
                  <p>{m.label}</p>
                  <ul className={c.con}>
                    {m.children?.map((con) => (
                      <li key={con.href}>
                        <Link href={con.href} aria-current={hienTai(con.href)} onClick={() => setMoDienThoai(false)}>
                          {con.label}
                          {con.moTa && <small>{con.moTa}</small>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
      {!moDienThoai && <MoiTiengAnh pathname={pathname} />}
    </nav>
  );
}

/** Mục có danh sách con trên máy tính: rê chuột, chạm hoặc bấm phím đều mở được. */
function DanhSachCon({ muc, pathname }: { muc: MucMenu; pathname: string }) {
  const [mo, setMo] = useState(false);
  const trongMuc = muc.children?.some((con) => con.href === pathname);
  return (
    <div
      className={c.coCon}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setMo(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setMo(false); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMo(false); }}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        setMo(false);
        e.currentTarget.querySelector("button")?.focus();
      }}
    >
      <button
        type="button"
        className={c.muc}
        aria-expanded={mo}
        data-trong-muc={trongMuc || undefined}
        // Chuột đã mở sẵn khi rê vào, nên bấm chuột không đóng lại.
        onClick={(e) => setMo((e.nativeEvent as PointerEvent).pointerType === "mouse" ? true : !mo)}
      >
        {muc.label}
        <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>
      <ul className={c.hop} hidden={!mo}>
        {muc.children?.map((con) => (
          <li key={con.href}>
            <Link href={con.href} aria-current={pathname === con.href ? "page" : undefined} onClick={() => setMo(false)}>
              {con.label}
              {con.moTa && <small>{con.moTa}</small>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
