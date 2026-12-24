"use client";
import { useEffect, useRef, useState } from "react";
import type { ChuTrangChu } from "@/data/trang-chu";
import { ganKhoa, LOAI_TAM_SU, themDen, xoaDen, type KhoaDen } from "@/lib/den-rieng";
import { dangNangLong } from "@/lib/loi-nang";
import { track } from "@/lib/track";
import c from "./trang-chu.module.css";

const DAI_TOI_DA = 240;
const DAI_CHUNG = 10;

type Xong = { id: string; srv?: KhoaDen; loi: string; nang: boolean };

/** Trình duyệt chặn lưu thì chính việc gọi localStorage cũng báo lỗi. */
function layKho(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function goi(method: "GET" | "POST" | "DELETE", body?: unknown) {
  const headers: Record<string, string> = {};
  if (body) headers["content-type"] = "application/json";
  // Mã thử nghiệm do vũ trụ lưu lại, khi bầu trời chung chỉ mở cho người có link.
  const ma = layKho()?.getItem("vu_tru_thu");
  if (ma) headers["x-thu-nghiem"] = ma;
  return fetch("/api/den", { method, headers, body: body ? JSON.stringify(body) : undefined, cache: "no-store" });
}

/** Viết và thả đèn ngay trên trang chủ. Mặc định đèn chỉ nằm trên máy khách; chỉ gửi đi khi khách tự tích ô. */
export default function FormThaDen({ chu }: { chu: ChuTrangChu["khoangTroi"] }) {
  const [loi, setLoi] = useState("");
  const [chung, setChung] = useState(false);
  const [moChung, setMoChung] = useState<null | "tuDo" | "duyet">(null);
  const [bao, setBao] = useState("");
  const [dangTha, setDangTha] = useState(false);
  const [xong, setXong] = useState<Xong | null>(null);
  const [bay, setBay] = useState("");
  const form = useRef<HTMLDivElement>(null);
  const o = useRef<HTMLTextAreaElement>(null);
  const ketQua = useRef<HTMLParagraphElement>(null);

  // Chỉ hỏi máy chủ khi khách sắp cuộn tới, và chỉ hiện ô chia sẻ khi bầu trời chung đang mở.
  useEffect(() => {
    const el = form.current;
    if (!el) return;
    const xem = new IntersectionObserver(
      (e) => {
        if (!e.some((x) => x.isIntersecting)) return;
        xem.disconnect();
        goi("GET")
          .then((r) => r.json())
          .then((j) => j?.bat && setMoChung(j.tuDo ? "tuDo" : "duyet"))
          .catch(() => {});
      },
      { rootMargin: "800px" },
    );
    xem.observe(el);
    return () => xem.disconnect();
  }, []);

  useEffect(() => {
    if (xong) ketQua.current?.focus({ preventScroll: true });
  }, [xong]);

  async function tha(e: React.FormEvent) {
    e.preventDefault();
    if (dangTha) return;
    const text = loi.normalize("NFC").replace(/\s+/g, " ").trim();
    const nang = dangNangLong(text);
    const chiaSe = chung && moChung !== null && !nang;
    const thieu = text.length < 2 ? chu.loi.ngan : chiaSe && text.length < DAI_CHUNG ? chu.loi.nganChung : "";
    if (thieu) {
      setBao(thieu);
      o.current?.focus();
      return;
    }

    setBao("");
    setDangTha(true);
    let srv: KhoaDen | undefined;
    let ketLoi = nang ? chu.nangLong : chu.xong.rieng;
    let choDuyet = false;
    let nangTuMayChu = false;
    if (chiaSe) {
      try {
        const r = await goi("POST", { type: LOAI_TAM_SU, text, dongY: true });
        const j = await r.json().catch(() => ({}));
        if (j.id && j.khoa) {
          srv = { id: j.id, khoa: j.khoa };
          choDuyet = j.st !== "bay";
          ketLoi = choDuyet ? chu.xong.cho : chu.xong.bay;
        } else if (j.loi === "lien-he" || j.loi === "tu-ngu") {
          // Khách sửa lại được ngay, nên chưa thả vội.
          setBao(chu.loi[j.loi as "lien-he" | "tu-ngu"]);
          setDangTha(false);
          o.current?.focus();
          return;
        } else if (j.loi === "cham-soc") {
          nangTuMayChu = true;
          ketLoi = chu.nangLong;
        } else {
          ketLoi = r.status === 429 ? chu.loi.nhieu : chu.loi.gui;
        }
      } catch {
        ketLoi = chu.loi.gui;
      }
    }

    const kho = layKho();
    const id = kho && themDen(kho, text, Date.now());
    if (!kho || !id) {
      // Không giữ được khóa thì khách không tự xóa được đèn, nên gỡ luôn khỏi bầu trời chung.
      if (srv) await goi("DELETE", srv).catch(() => {});
      setBao(chu.loi.luu);
      setDangTha(false);
      return;
    }
    if (srv) ganKhoa(kho, id, srv, choDuyet ? "review" : "shared");
    track("home_den_tha");
    if (srv) track("home_den_chung");
    const nangLong = nang || nangTuMayChu;
    if (!nangLong) setBay(text);
    setLoi("");
    setChung(false);
    setDangTha(false);
    setXong({ id, srv, loi: ketLoi, nang: nangLong });
  }

  async function xoa() {
    if (!xong) return;
    if (xong.srv) {
      const ok = await goi("DELETE", xong.srv).then((r) => r.ok).catch(() => false);
      if (!ok) {
        setBao(chu.loi.xoa);
        return;
      }
    }
    const kho = layKho();
    if (kho) xoaDen(kho, xong.id);
    setXong(null);
    setBay("");
    setBao(chu.daXoa);
    requestAnimationFrame(() => o.current?.focus({ preventScroll: true }));
  }

  return (
    <div ref={form} className={c.thaDen} data-clarity-mask="true">
      {bay && (
        <div className={c.denBay} aria-hidden="true" onAnimationEnd={() => setBay("")}>
          <span>{bay.length > 60 ? `${bay.slice(0, 58)}…` : bay}</span>
        </div>
      )}
      {xong ? (
        <div className={c.daTha}>
          <p ref={ketQua} tabIndex={-1}>{xong.loi}</p>
          <div className={c.hang}>
            {!xong.nang && <a href={`/vu-tru#den=${xong.id}`} className={c.nutVang}>{chu.xem}</a>}
            <button type="button" className={c.lienKet} onClick={() => { setXong(null); setBao(""); requestAnimationFrame(() => o.current?.focus({ preventScroll: true })); }}>{chu.them}</button>
            <button type="button" className={c.lienKet} onClick={xoa}>{chu.xoa}</button>
          </div>
        </div>
      ) : (
        <form onSubmit={tha}>
          <label htmlFor="loi-den" className={c.nhanO}>{chu.nhanO}</label>
          <textarea
            ref={o}
            id="loi-den"
            rows={3}
            maxLength={DAI_TOI_DA}
            placeholder={chu.goiY}
            autoComplete="off"
            value={loi}
            onChange={(e) => { setLoi(e.target.value); setBao(""); }}
          />
          {moChung && (
            <label className={c.chung}>
              <input type="checkbox" checked={chung} onChange={(e) => setChung(e.target.checked)} aria-describedby="den-chung-giai" />
              <span>{chu.chung}</span>
            </label>
          )}
          {moChung && <p id="den-chung-giai" className={c.giai} hidden={!chung}>{chu.chungGiai[moChung]}</p>}
          <button type="submit" className={c.nutVang} aria-disabled={dangTha}>{dangTha ? chu.dangTha : chu.nut}</button>
        </form>
      )}
      <p className={c.baoDen} role="status">{bao}</p>
      {!xong && <p className={c.ghiChu}>{chu.ghiChu}</p>}
    </div>
  );
}
