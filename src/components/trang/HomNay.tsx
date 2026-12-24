"use client";

import Link from "next/link";
import { useState } from "react";
import type { ChuTrangChu } from "@/data/trang-chu";
import c from "./trang-chu.module.css";

/** Chạm một từ để gọi tên cảm xúc. Không lưu, không gửi từ đã chọn; vùng này được che trong Clarity. */
export default function HomNay({ chu }: { chu: ChuTrangChu["homNay"] }) {
  const [chon, setChon] = useState<number | null>(null);
  const tu = chon === null ? null : chu.tu[chon];

  return (
    <section className={c.homNay} data-clarity-mask="true">
      <div className="container-main">
        <h2>{chu.title}</h2>
        <p className={c.phu}>{chu.lead}</p>
        <div className={c.tu} role="group" aria-label={chu.aria}>
          {chu.tu.map((t, i) => (
            <button key={t.chu} type="button" aria-pressed={chon === i} onClick={() => setChon(chon === i ? null : i)}>
              {t.chu}
            </button>
          ))}
        </div>
        <div className={c.dap} aria-live="polite">
          {tu && (
            <>
              <strong>{tu.dap}</strong>
              <p>{chu.loi[tu.loai]}</p>
              {tu.loai !== "nhe" && <Link href={chu.goiY.href} className={c.lienKet}>{chu.goiY.chu}</Link>}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
