"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { hienThanhDuoi, ngonNguCua } from "@/data/ngon-ngu";
import { cauHoiCho, CAU_BAT_DAU, CHU_CHAT as T, type CauHoiChat, type MaLoi } from "@/data/chat";
import { NHAN_TOI_DA, type LoiNhan } from "@/lib/nhan-aimind";
import { track } from "@/lib/track";
import LoiMoi from "./LoiMoi";
import MauLienHe from "./MauLienHe";
import { SU_KIEN_MO_CHAT } from "./mo-chat";
import s from "./chat.module.css";

export type SanPhamChat = { slug: string; ten: string };
type Tin = { ai: "khach" | "aimind" | "cham-soc"; text: string; lienKet?: CauHoiChat["lienKet"] };

/** Ẩn ở những trang cần yên tĩnh như thanh bấm nhanh (bài khám phá, kết quả, thực hành, vũ trụ), và ở bản tiếng Anh vì chưa có chữ dịch. */
export function hienChat(pathname: string): boolean {
  return hienThanhDuoi(pathname) && ngonNguCua(pathname) === "vi";
}

export default function KhungChat({ sanPham }: { sanPham: SanPhamChat[] }) {
  const pathname = usePathname();
  const [mo, setMo] = useState(false);
  const [tin, setTin] = useState<Tin[]>([]);
  const [dat, setDat] = useState<SanPhamChat | null>(null);
  /** Lời khách đã nhắn, đang chờ số điện thoại và email để gửi đi. */
  const [cho, setCho] = useState("");
  /** Khách đã để lại liên hệ thì các tin sau gửi thẳng, không hỏi lại. */
  const [khach, setKhach] = useState<LoiNhan | null>(null);
  const [dangGui, setDangGui] = useState(false);
  const nut = useRef<HTMLButtonElement>(null);
  const khung = useRef<HTMLDivElement>(null);
  const tinMoi = useRef<HTMLDivElement>(null);

  const them = (...moi: Tin[]) => setTin((x) => [...x, ...moi]);

  useEffect(() => {
    const nghe = (e: Event) => {
      const chon = sanPham.find((x) => x.slug === (e as CustomEvent<{ sanPham: string | null }>).detail.sanPham) ?? null;
      setDat(chon);
      if (chon) setTin((x) => [...x, { ai: "aimind", text: T.chaoDat(chon.ten.toLowerCase()) }]);
      setMo(true);
      track(chon ? "dat_hang_mo" : "chat_mo");
    };
    addEventListener(SU_KIEN_MO_CHAT, nghe);
    return () => removeEventListener(SU_KIEN_MO_CHAT, nghe);
  }, [sanPham]);

  useEffect(() => {
    if (mo) khung.current?.focus();
  }, [mo]);

  // Đưa câu khách vừa hỏi (hoặc tin mới nhất) lên đầu khung để đọc trọn câu trả lời.
  useEffect(() => {
    if (mo) tinMoi.current?.scrollIntoView({ block: "start" });
  }, [mo, tin]);

  if (!hienChat(pathname)) return null;

  function dong() {
    setMo(false);
    nut.current?.focus();
  }

  /** Khách bấm lời mời "Chưa biết bắt đầu từ đâu?" thì mở chat với câu trả lời đó sẵn. */
  function moTuLoiMoi() {
    const c = CAU_BAT_DAU;
    if (!tin.some((x) => x.text === c.hoi)) them({ ai: "khach", text: c.hoi }, { ai: "aimind", text: c.dap, lienKet: c.lienKet });
    setMo(true);
    track("chat_mo");
  }

  async function gui(noiDung: LoiNhan, tiep = false): Promise<string | null> {
    try {
      const r = await fetch("/api/nhan-aimind", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...noiDung, dongY: true }),
      });
      const d = (await r.json().catch(() => ({}))) as { loi?: MaLoi; chamSoc?: boolean; xacNhan?: boolean };
      if (d.chamSoc) them({ ai: "cham-soc", text: T.chamSoc });
      if (!r.ok) return T.loi[d.loi ?? "chung"] ?? T.loi.chung;
      const cau = noiDung.sanPham ? T.xongDat : T.xong;
      them({ ai: "aimind", text: tiep ? T.nhanTiep : [cau(noiDung.ten, noiDung.dienThoai), d.xacNhan && T.daGuiEmail, T.conGi].filter(Boolean).join(" ") });
      track(noiDung.sanPham ? "dat_hang_gui" : "chat_gui");
      setKhach({ ...noiDung, sanPham: null, nhan: "" });
      setCho("");
      setDat(null);
      return null;
    } catch {
      return T.loi.chung;
    }
  }

  async function nhanTin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const text = String(new FormData(form).get("tin") ?? "").trim();
    if (!text || dangGui) return;
    form.reset();
    if (khach) {
      them({ ai: "khach", text });
      setDangGui(true);
      const loi = await gui({ ...khach, nhan: text }, true);
      setDangGui(false);
      if (loi) them({ ai: "aimind", text: loi });
      return;
    }
    them({ ai: "khach", text }, ...(cho ? [] : [{ ai: "aimind" as const, text: T.xinLienHe }]));
    setCho((c) => (c ? `${c}\n${text}` : text).slice(0, NHAN_TOI_DA));
  }

  const daHoi = new Set(tin.map((x) => x.text));
  const conLai = cauHoiCho(pathname).filter((c) => !daHoi.has(c.hoi));
  const canLienHe = dat !== null || cho !== "";
  // Câu trả lời vừa hiện thì cuộn tới câu hỏi ngay trước nó.
  const viTriCuon = tin.at(-2)?.ai === "khach" ? tin.length - 2 : tin.length - 1;

  return (
    <>
      <LoiMoi chatDangMo={mo} onChat={moTuLoiMoi} />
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
          aria-label={T.nut}
          tabIndex={-1}
          data-clarity-mask="true"
          onKeyDown={(e) => e.key === "Escape" && dong()}
        >
          <div className={s.dau}>
            <span className={s.hinh} aria-hidden>A</span>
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
              <p className={s.aimind}>{T.chao}</p>
              {tin.map((x, i) => (
                <div key={i} ref={i === viTriCuon ? tinMoi : undefined} className={s.dong}>
                  <p className={x.ai === "khach" ? s.khach : x.ai === "aimind" ? s.aimind : s.chamSoc}>
                    {x.text}
                    {x.lienKet && <Link href={x.lienKet.href} onClick={() => setMo(false)}>{x.lienKet.ten}</Link>}
                  </p>
                </div>
              ))}
            </div>
            {canLienHe ? (
              <>
                <MauLienHe key={dat?.slug ?? "hoi"} sanPham={dat?.slug ?? null} nhan={cho} onGui={gui} />
                {dat && <button type="button" className={s.goiY} onClick={() => setDat(null)}>{T.form.boDat}</button>}
              </>
            ) : (
              <div className={s.dsGoiY}>
                {conLai.map((c) => (
                  <button
                    key={c.hoi}
                    type="button"
                    className={s.goiY}
                    onClick={() => them({ ai: "khach", text: c.hoi }, { ai: "aimind", text: c.dap, lienKet: c.lienKet })}
                  >
                    {c.hoi}
                  </button>
                ))}
              </div>
            )}
          </div>
          {!dat && (
            <form className={s.soan} onSubmit={nhanTin}>
              <textarea
                name="tin"
                rows={1}
                maxLength={NHAN_TOI_DA}
                placeholder={T.goiYNhan}
                aria-label={T.goiYNhan}
                onKeyDown={(e) => {
                  // Bộ gõ tiếng Việt đang ghép chữ thì Enter là để chốt chữ, chưa phải gửi.
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    e.currentTarget.form?.requestSubmit();
                  }
                }}
              />
              <button type="submit" aria-label={T.guiTin} disabled={dangGui}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 19V5M6 11l6-6 6 6" /></svg>
              </button>
            </form>
          )}
        </div>
      )}
    </>
  );
}
