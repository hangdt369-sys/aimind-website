"use client";

import { useState } from "react";
import { CHU_CUA_HANG as T, type AnhSanPham } from "@/data/cua-hang";
import s from "./cua-hang.module.css";

export default function BoAnh({ anh }: { anh: AnhSanPham[] }) {
  const [chon, setChon] = useState(0);
  const a = anh[chon];
  return (
    <div>
      <figure className={s.anhChinh}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={a.src} alt={a.alt} width={1600} height={1067} fetchPriority="high" />
        {!a.that && <figcaption>{T.anhMinhHoa}</figcaption>}
      </figure>
      <div className={s.anhNho}>
        {anh.map((x, i) => (
          <button key={x.src} type="button" aria-pressed={i === chon} aria-label={`Xem ảnh ${i + 1}: ${x.alt}`} onClick={() => setChon(i)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={x.src} alt="" width={1600} height={1067} />
          </button>
        ))}
      </div>
    </div>
  );
}
