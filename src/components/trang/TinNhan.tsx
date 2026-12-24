"use client";

import { useState } from "react";
import { TIN_NHAN as T } from "@/data/phuong-phap";
import c from "./phuong-phap.module.css";

/** Ví dụ mở đầu: cùng một chuyện, khách chọn cách mình hay nghĩ và thấy nó dẫn tới đâu. Không lưu lựa chọn. */
export default function TinNhan() {
  const [chon, setChon] = useState<number | null>(null);
  const x = chon === null ? null : T.ds[chon];
  return (
    <section className={c.tinNhan}>
      <div className={`container-main ${c.tinLuoi}`}>
        <div>
          <h2>{T.tieuDe}</h2>
          <p>{T.moDau}</p>
          <div className={c.khungTin}>
            <p className={c.bong}>{T.tin}</p>
            <span>{T.gio}</span>
          </div>
        </div>
        <div>
          <div className={c.chon} role="group" aria-label={T.moDau}>
            {T.ds.map((d, i) => (
              <button key={d.nghi} type="button" aria-pressed={chon === i} onClick={() => setChon(i)}>{d.nghi}</button>
            ))}
          </div>
          <div className={c.ra} aria-live="polite">
            {x && (
              <>
                <dl>
                  <div><dt>{T.nhan.thay}</dt><dd>{x.thay}</dd></div>
                  <div><dt>{T.nhan.lam}</dt><dd>{x.lam}</dd></div>
                </dl>
                <p>{T.ket}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
