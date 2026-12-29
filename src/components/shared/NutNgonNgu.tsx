"use client";

import Link from "next/link";
import { giuTiengViet } from "@/components/shared/MoiTiengAnh";
import { trangTuongUng, type NgonNgu } from "@/data/ngon-ngu";

const NUT: { lang: NgonNgu; chu: string; ten: string }[] = [
  { lang: "vi", chu: "VI", ten: "Tiếng Việt" },
  { lang: "en", chu: "EN", ten: "English" },
];

/** Nút chọn ngôn ngữ trên thanh menu, hiện ở cả điện thoại và máy tính. */
export default function NutNgonNgu({ pathname, lang, nhom }: { pathname: string; lang: NgonNgu; nhom: string }) {
  return (
    <div role="group" aria-label={nhom} style={{ display: "flex", border: "1px solid #E7E2D6", borderRadius: "999px", padding: "2px", background: "white" }}>
      {NUT.map((n) => {
        const on = n.lang === lang;
        return (
          <Link
            key={n.lang}
            href={trangTuongUng(pathname, n.lang)}
            hrefLang={n.lang}
            onClick={n.lang === "vi" ? giuTiengViet : undefined}
            lang={n.lang}
            aria-label={`${n.chu}, ${n.ten}`}
            aria-current={on ? "true" : undefined}
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", minWidth: "38px", minHeight: "36px",
              borderRadius: "999px", fontSize: "12px", fontWeight: 700, textDecoration: "none",
              background: on ? "#192B43" : "transparent", color: on ? "white" : "#64748B",
            }}
          >
            {n.chu}
          </Link>
        );
      })}
    </div>
  );
}
