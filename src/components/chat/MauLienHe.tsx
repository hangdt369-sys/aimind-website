"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { CHU_CHAT } from "@/data/chat";
import { NHAN_TOI_DA, SO_LUONG_TOI_DA, kiemLoiNhan, type LoiNhan, type LoiNhap } from "@/lib/nhan-aimind";
import s from "./chat.module.css";

const T = CHU_CHAT.form;

type Props = {
  /** Slug khi khách đang đặt hàng; null khi khách chỉ hỏi. */
  sanPham: string | null;
  /** Lời khách đã nhắn trước đó, không bắt gõ lại. */
  nhan: string;
  /** Gửi đi; trả về câu báo lỗi, hoặc null khi xong. */
  onGui: (tin: LoiNhan) => Promise<string | null>;
};

function O({ ten, nhan, tuyChon, loi, children }: { ten: string; nhan: string; tuyChon?: boolean; loi?: string; children: ReactNode }) {
  return (
    <div className={s.o}>
      <label htmlFor={`chat-${ten}`}>{nhan}{tuyChon && <i> ({T.tuyChon})</i>}</label>
      {children}
      {loi && <p id={`chat-${ten}-loi`} className={s.loi}>{loi}</p>}
    </div>
  );
}

export default function MauLienHe({ sanPham, nhan, onGui }: Props) {
  const [sai, setSai] = useState<LoiNhap[]>([]);
  const [loiChung, setLoiChung] = useState("");
  const [dang, setDang] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const loi = (k: LoiNhap) => (sai.includes(k) ? CHU_CHAT.loi[k] : undefined);
  const thuoc = (k: LoiNhap) => ({
    id: `chat-${k}`,
    name: k,
    "aria-invalid": sai.includes(k) || undefined,
    "aria-describedby": sai.includes(k) ? `chat-${k}-loi` : undefined,
    // Sửa ô nào thì bỏ lỗi ô đó.
    onChange: () => setSai((x) => x.filter((y) => y !== k)),
  });

  async function gui(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (dang) return;
    const f = new FormData(e.currentTarget);
    const kq = kiemLoiNhan(
      { ...Object.fromEntries(f), nhan: sanPham ? f.get("ghiChu") : nhan, dongY: f.get("dongY") === "on", sanPham },
      sanPham ? [sanPham] : [],
    );
    setLoiChung("");
    if (!kq.ok) {
      setSai(kq.loi);
      form.current?.querySelector<HTMLElement>(`[name="${kq.loi[0]}"]`)?.focus();
      return;
    }
    setSai([]);
    setDang(true);
    const cauLoi = await onGui(kq.tin);
    if (cauLoi) {
      setLoiChung(cauLoi);
      setDang(false);
    }
  }

  // Hỏi chuyện thì chỉ email là bắt buộc nên đứng đầu; đặt hàng thì theo thứ tự quen của đơn hàng.
  const oTen = (
    <O ten="ten" nhan={T.ten} tuyChon={!sanPham} loi={loi("ten")}>
      <input {...thuoc("ten")} autoComplete="name" maxLength={80} />
    </O>
  );
  const oDienThoai = (
    <O ten="dienThoai" nhan={T.dienThoai} tuyChon={!sanPham} loi={loi("dienThoai")}>
      <input {...thuoc("dienThoai")} type="tel" autoComplete="tel" maxLength={20} />
    </O>
  );
  const oEmail = (
    <O ten="email" nhan={T.email} loi={loi("email")}>
      <input {...thuoc("email")} type="email" autoComplete="email" maxLength={254} />
    </O>
  );

  return (
    <form ref={form} className={s.mau} onSubmit={gui} noValidate>
      {sanPham && (
        <O ten="soLuong" nhan={T.soLuong}>
          <select id="chat-soLuong" name="soLuong" defaultValue="1">
            {Array.from({ length: SO_LUONG_TOI_DA }, (_, i) => <option key={i}>{i + 1}</option>)}
          </select>
        </O>
      )}
      {sanPham ? <>{oTen}{oDienThoai}{oEmail}</> : <>{oEmail}{oDienThoai}{oTen}</>}
      {sanPham && (
        <O ten="diaChi" nhan={T.diaChi} loi={loi("diaChi")}>
          <input {...thuoc("diaChi")} autoComplete="street-address" maxLength={300} placeholder={T.goiYDiaChi} />
        </O>
      )}
      {sanPham && (
        <O ten="ghiChu" nhan={T.ghiChu} tuyChon>
          <textarea id="chat-ghiChu" name="ghiChu" rows={2} maxLength={NHAN_TOI_DA} />
        </O>
      )}
      <div>
        <label className={s.dongY}>
          <input type="checkbox" {...thuoc("dongY")} />
          <span>{T.dongY} <Link href="/chinh-sach-bao-mat">{T.baoMat}</Link></span>
        </label>
        {loi("dongY") && <p id="chat-dongY-loi" className={s.loi}>{loi("dongY")}</p>}
      </div>
      {loiChung && <p className={s.loi} role="alert">{loiChung}</p>}
      <button type="submit" className={s.gui} disabled={dang}>{dang ? T.dangGui : sanPham ? T.guiDat : T.gui}</button>
      <p className={s.nho}>{sanPham ? T.camKetDat : T.camKet}</p>
    </form>
  );
}
