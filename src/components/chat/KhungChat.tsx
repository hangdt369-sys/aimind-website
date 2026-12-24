"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CAU_HOI, CHU_CHAT as T, type CauHoiChat } from "@/data/chat";
import { NHAN_TOI_DA, kiemLoiNhan } from "@/lib/nhan-aimind";
import { track } from "@/lib/track";
import { SU_KIEN_MO_CHAT } from "./mo-chat";
import s from "./chat.module.css";

export type SanPhamChat = { slug: string; ten: string };

/** Không hiện khi đang ở vũ trụ (có khung riêng), đang làm bài khám phá, hoặc ở bản tiếng Anh (chưa có chữ dịch). */
export function hienChat(pathname: string): boolean {
  return !/^\/(vu-tru|en|khoang-troi-chung)(\/|$)/.test(pathname) && !pathname.startsWith("/kham-pha/");
}

export default function KhungChat({ sanPham }: { sanPham: SanPhamChat[] }) {
  const pathname = usePathname();
  const [mo, setMo] = useState(false);
  const [daHoi, setDaHoi] = useState<CauHoiChat[]>([]);
  const [dat, setDat] = useState<SanPhamChat | null>(null);
  const [loi, setLoi] = useState("");
  const [guiDi, setGuiDi] = useState<"cho" | "dang" | "xong">("cho");
  // Đang đọc câu trả lời sẵn thì chỉ hiện ô nhắn; bấm vào ô nhắn mới hiện phần liên hệ.
  const [viet, setViet] = useState(false);
  const [chamSoc, setChamSoc] = useState(false);
  const nut = useRef<HTMLButtonElement>(null);
  const khung = useRef<HTMLDivElement>(null);
  const cuoi = useRef<HTMLDivElement>(null);
  const cauMoi = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nghe = (e: Event) => {
      const slug = (e as CustomEvent<{ sanPham: string | null }>).detail.sanPham;
      setDat(sanPham.find((x) => x.slug === slug) ?? null);
      setGuiDi("cho");
      setLoi("");
      setMo(true);
      track(slug ? "dat_hang_mo" : "chat_mo");
    };
    addEventListener(SU_KIEN_MO_CHAT, nghe);
    return () => removeEventListener(SU_KIEN_MO_CHAT, nghe);
  }, [sanPham]);

  useEffect(() => {
    if (mo) khung.current?.focus();
  }, [mo]);

  useEffect(() => {
    if (daHoi.length) cauMoi.current?.scrollIntoView({ block: "start" });
  }, [daHoi]);

  useEffect(() => {
    if (guiDi === "xong") cuoi.current?.scrollIntoView({ block: "nearest" });
  }, [guiDi]);

  if (!hienChat(pathname)) return null;

  function dong() {
    setMo(false);
    nut.current?.focus();
  }

  async function gui(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (guiDi === "dang") return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const tin = { ten: f.get("ten"), lienHe: f.get("lienHe"), nhan: f.get("nhan"), dongY: f.get("dongY") === "on", sanPham: dat?.slug };
    const kq = kiemLoiNhan(tin, sanPham.map((x) => x.slug));
    if (!kq.ok) return setLoi(T.loi[kq.loi]);
    setLoi("");
    setGuiDi("dang");
    try {
      const r = await fetch("/api/nhan-aimind", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(tin) });
      const d = (await r.json().catch(() => ({}))) as { loi?: keyof typeof T.loi; chamSoc?: boolean };
      setChamSoc(d.chamSoc === true);
      if (!r.ok) {
        setGuiDi("cho");
        return setLoi(T.loi[d.loi ?? "chung"] ?? T.loi.chung);
      }
      setGuiDi("xong");
      track(dat ? "dat_hang_gui" : "chat_gui");
      form.reset();
    } catch {
      setGuiDi("cho");
      setLoi(T.loi.chung);
    }
  }

  const conLai = CAU_HOI.filter((c) => !daHoi.includes(c));

  return (
    <>
      <button
        ref={nut}
        type="button"
        className={s.nut}
        hidden={mo}
        aria-label={T.nut}
        aria-expanded={mo}
        onClick={() => {
          setMo(true);
          track("chat_mo");
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
          <path d="M4 5h16v11H10l-4.5 4V16H4z" />
        </svg>
        <span className={s.dai}>{T.nut}</span>
        <span className={s.ngan} aria-hidden>{T.nutNgan}</span>
      </button>
      {mo && (
        <div
          ref={khung}
          className={s.khung}
          role="dialog"
          aria-label={T.tieuDe}
          tabIndex={-1}
          data-clarity-mask="true"
          onKeyDown={(e) => e.key === "Escape" && dong()}
        >
          <div className={s.dau}>
            <div>
              <strong>{T.tieuDe}</strong>
              <span>{T.phuDe}</span>
            </div>
            <button type="button" onClick={dong} aria-label={T.dong}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <div className={s.than}>
            <div aria-live="polite">
              <p className={s.aimind}>{dat ? T.chaoDat(dat.ten.toLowerCase()) : T.chao}</p>
              {!dat &&
                daHoi.map((c, i) => (
                  <div key={c.hoi} ref={i === daHoi.length - 1 ? cauMoi : undefined}>
                    <p className={s.khach}>{c.hoi}</p>
                    <p className={s.aimind}>
                      {c.dap}
                      {c.lienKet && (
                        <Link href={c.lienKet.href} onClick={() => setMo(false)}>{c.lienKet.ten}</Link>
                      )}
                    </p>
                  </div>
                ))}
              {chamSoc && <p className={s.chamSoc}>{T.chamSoc}</p>}
              {guiDi === "xong" && <p className={s.aimind}>{T.xong}</p>}
            </div>
            <div ref={cuoi} />
            {dat || guiDi === "xong" ? (
              <button
                type="button"
                className={s.goiY}
                onClick={() => {
                  setDat(null);
                  setGuiDi("cho");
                  setViet(false);
                }}
              >
                {T.xemThem}
              </button>
            ) : (
              conLai.length > 0 && (
                <div className={s.dsGoiY}>
                  {conLai.map((c) => (
                    <button key={c.hoi} type="button" className={s.goiY} onClick={() => {
                        setDaHoi((d) => [...d, c]);
                        setViet(false);
                      }}>{c.hoi}</button>
                  ))}
                </div>
              )
            )}
          </div>
          {guiDi !== "xong" && (
            <form className={s.form} onSubmit={gui} noValidate>
              <label>
                <span>{dat ? T.oNhanDat : T.oNhan}</span>
                <textarea name="nhan" rows={dat || viet ? 2 : 1} maxLength={NHAN_TOI_DA} placeholder={T.goiYNhan} onFocus={() => setViet(true)} />
              </label>
              <div className={s.them} hidden={!dat && !viet}>
                <div className={s.hai}>
                  <label><span>{T.oLienHe}</span><input name="lienHe" autoComplete="email" maxLength={254} /></label>
                  <label><span>{T.oTen}</span><input name="ten" autoComplete="name" maxLength={80} /></label>
                </div>
                <label className={s.dongY}>
                  <input type="checkbox" name="dongY" />
                  <span>{T.dongY} <Link href="/chinh-sach-bao-mat">{T.baoMat}</Link></span>
                </label>
                {loi && <p className={s.loi} role="alert">{loi}</p>}
                <button type="submit" className={s.gui} disabled={guiDi === "dang"}>{guiDi === "dang" ? T.dangGui : dat ? T.guiDat : T.gui}</button>
              </div>
              <p className={s.nho}>{T.khanCap}</p>
            </form>
          )}
        </div>
      )}
    </>
  );
}
