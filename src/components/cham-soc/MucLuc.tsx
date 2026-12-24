"use client";

import { useEffect, useState } from "react";
import c from "./cham-soc.module.css";

/** Mục lục đi theo người đọc trên laptop, sáng lên ở phần đang đọc. Điện thoại dùng bản gấp trong bài. */
export default function MucLuc({ muc }: { muc: { id: string; ten: string }[] }) {
  const [dang, setDang] = useState("");
  useEffect(() => {
    let khung = 0;
    const tinh = () => {
      khung = 0;
      let moi = "";
      for (const m of muc) {
        const el = document.getElementById(m.id);
        if (el && el.getBoundingClientRect().top < 160) moi = m.id;
      }
      setDang(moi);
    };
    const cuon = () => {
      if (!khung) khung = requestAnimationFrame(tinh);
    };
    addEventListener("scroll", cuon, { passive: true });
    return () => {
      removeEventListener("scroll", cuon);
      cancelAnimationFrame(khung);
    };
  }, [muc]);
  return (
    <nav className={c.ben} aria-label="Trong bài này">
      <b>Trong bài này</b>
      {muc.map((m) => (
        <a key={m.id} href={`#${m.id}`} className={dang === m.id ? c.dang : undefined} aria-current={dang === m.id ? "location" : undefined}>
          {m.ten}
        </a>
      ))}
    </nav>
  );
}
