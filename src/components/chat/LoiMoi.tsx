"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CHU_CHAT } from "@/data/chat";
import { NGHI_KHI_DA_CHAT_MS, NGHI_KHI_TAT_MS, daBietDuong, nenMoi } from "@/lib/loi-moi-chat";
import { track } from "@/lib/track";
import s from "./loi-moi.module.css";

const T = CHU_CHAT.loiMoi;
const NGHI_TOI = "aimind_loi_moi_chat_nghi_toi";
const DA_MOI = "aimind_loi_moi_chat_da_moi";
/** Cuộn xa hơn chừng này sau khi popup hiện nghĩa là khách đang đi tiếp, popup tự lui. */
const CUON_DI_TIEP = 500;

const doc = (kho: () => Storage, k: string) => { try { return kho().getItem(k); } catch { return null; } };
const ghi = (kho: () => Storage, k: string, v: string) => { try { kho().setItem(k, v); } catch { /* trình duyệt chặn lưu thì thôi */ } };
const lau = () => localStorage;
const phien = () => sessionStorage;

/** Nút hay đường dẫn cao nhất của trang đang bị popup che, nếu có. */
function biChe(the: DOMRect): DOMRect | undefined {
  return [...document.querySelectorAll("main a, main button")]
    .map((x) => x.getBoundingClientRect())
    .filter((r) => r.width > 0 && r.left < the.right && r.right > the.left && r.top < the.bottom && r.bottom > the.top)
    .sort((a, b) => a.top - b.top)[0];
}
const NANG_TOI_DA = 90;

/** Popup nhỏ mời chat, có bạn Minh vẫy tay. Không che trang, không giành con trỏ, mỗi lần ghé chỉ hiện một lần. */
export default function LoiMoi({ chatDangMo, onChat }: { chatDangMo: boolean; onChat: () => void }) {
  const pathname = usePathname();
  const [hienO, setHienO] = useState<string | null>(null);
  const [gon, setGon] = useState(false);
  const [nang, setNang] = useState(0);
  const the = useRef<HTMLElement>(null);
  const vaoLuc = useRef(0);
  const hien = hienO === pathname && !chatDangMo;

  useEffect(() => {
    if (chatDangMo) ghi(lau, NGHI_TOI, String(Date.now() + NGHI_KHI_DA_CHAT_MS));
  }, [chatDangMo]);

  useEffect(() => {
    vaoLuc.current ||= Date.now();
    if (daBietDuong(pathname)) ghi(phien, DA_MOI, "1");
    let thaoTacCuoi = Date.now();
    const cham = () => { thaoTacCuoi = Date.now(); };
    const suKien = ["scroll", "pointerdown", "pointermove", "keydown", "touchstart", "wheel"] as const;
    suKien.forEach((e) => addEventListener(e, cham, { passive: true }));
    // Quay lại từ tab khác thì tính lại từ đầu, vì lúc vắng mặt không phải là lưỡng lự.
    document.addEventListener("visibilitychange", cham);
    const dongHo = setInterval(() => {
      const dangGo = document.activeElement?.matches("input, textarea, select, [contenteditable=true]") ?? false;
      const menuMo = document.querySelector('header [aria-expanded="true"], nav [aria-expanded="true"], dialog[open]') !== null;
      if (!nenMoi({
        pathname, bayGio: Date.now(), vaoLuc: vaoLuc.current, thaoTacCuoi,
        nghiToi: Number(doc(lau, NGHI_TOI)) || 0,
        daMoi: doc(phien, DA_MOI) !== null,
        dangBan: document.hidden || dangGo || menuMo || chatDangMo,
      })) return;
      ghi(phien, DA_MOI, "1");
      setHienO(pathname);
      track("loi_moi_chat_hien");
    }, 1000);
    return () => {
      clearInterval(dongHo);
      suKien.forEach((e) => removeEventListener(e, cham));
      document.removeEventListener("visibilitychange", cham);
    };
  }, [pathname, chatDangMo]);

  useEffect(() => {
    if (!hien) return;
    const tu = scrollY;
    const cuon = () => { if (Math.abs(scrollY - tu) > CUON_DI_TIEP) setHienO(null); };
    const phim = (e: KeyboardEvent) => { if (e.key === "Escape") tat(); };
    addEventListener("scroll", cuon, { passive: true });
    addEventListener("keydown", phim);
    return () => { removeEventListener("scroll", cuon); removeEventListener("keydown", phim); };
  }, [hien]);

  // Popup không được che nút của trang: laptop thì chuyển sang bản gọn, điện thoại thì nhích lên trên nút đó.
  useLayoutEffect(() => {
    if (!hien || !the.current) return;
    // offset* không tính chuyển động lúc hiện ra, nên đo được chỗ đứng thật.
    const t = the.current;
    const o = new DOMRect(t.offsetLeft, t.offsetTop, t.offsetWidth, t.offsetHeight);
    const che = biChe(o);
    if (!che) return;
    // Phải đo xong mới biết chọn bản nào, và đổi trước khi màn hình kịp vẽ.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (innerWidth > 600) return setGon(true);
    const len = o.bottom - che.top + 12;
    if (len <= NANG_TOI_DA && !biChe(new DOMRect(o.x, o.y - len, o.width, o.height))) setNang(len);
  }, [hien]);

  function tat() {
    ghi(lau, NGHI_TOI, String(Date.now() + NGHI_KHI_TAT_MS));
    setHienO(null);
    track("loi_moi_chat_tat");
  }

  return (
    // Vùng thông báo có sẵn từ đầu thì trình đọc màn hình mới đọc lời mời khi nó hiện ra.
    <div role="status">
      {hien && (
        <section ref={the} className={gon ? `${s.the} ${s.gon}` : s.the} style={nang ? { marginBottom: nang } : undefined} data-gon={gon || undefined} aria-label={T.nhan}>
          <div className={s.canh} aria-hidden>
            <span className={s.sao} /><span className={s.sao} /><span className={s.sao} />
          </div>
          <div className={s.minh} aria-hidden>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={s.tay} src="/anh/chat/minh_tay_v1.webp" alt="" width={380} height={459} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={s.than} src="/anh/chat/minh_than_v1.webp" alt="" width={380} height={459} />
            <span className={s.sang} />
          </div>
          <div className={s.loi}>
            <p className={s.hoi}>{T.hoi}</p>
            <p>{T.moi}</p>
            <button type="button" className={s.chat} onClick={() => { setHienO(null); track("loi_moi_chat_bam"); onChat(); }}>{T.nut}</button>
          </div>
          <button type="button" className={s.tat} onClick={tat} aria-label={T.tat}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </section>
      )}
    </div>
  );
}
