"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CAC_BAI } from "@/data/cac-bai-kham-pha";
import { KE_SACH, choCuaBai } from "@/data/ke-sach";
import { dangNangLong } from "@/lib/loi-nang";
import { timBai, type BaiTim } from "@/lib/tim-bai";
import NganSach, { DanhSach } from "./NganSach";
import c from "./thu-vien.module.css";

const GOI_Y = ["mất ngủ", "từ chối", "trì hoãn", "gia đình"];

export default function ThuVien({ ds, moi }: { ds: BaiTim[]; moi: string[] }) {
  const [loiGo, setLoiGo] = useState("");
  const [ke, setKe] = useState("");
  const [ngan, setNgan] = useState<string[]>([]);
  const daDoc = useRef(false);
  const oTim = useRef<HTMLInputElement>(null);

  // Đọc xong một bài rồi quay lại thì lời tìm vẫn còn, vì nó nằm trên thanh địa chỉ.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    /* eslint-disable react-hooks/set-state-in-effect -- chỉ đọc địa chỉ một lần sau khi trang mở */
    setLoiGo(p.get("tim")?.slice(0, 80) ?? "");
    setKe(KE_SACH.find((x) => x.khoa === p.get("ke"))?.khoa ?? "");
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!daDoc.current) {
      daDoc.current = true;
      return;
    }
    const hen = setTimeout(() => {
      const p = new URLSearchParams();
      // Lời nặng lòng không ghi lại trên thanh địa chỉ.
      if (loiGo.trim() && !dangNangLong(loiGo)) p.set("tim", loiGo.trim());
      if (ke) p.set("ke", ke);
      const s = p.toString();
      window.history.replaceState(null, "", window.location.pathname + (s ? `?${s}` : "") + window.location.hash);
    }, 400);
    return () => clearTimeout(hen);
  }, [loiGo, ke]);

  const { bai, kham } = useMemo(() => timBai(ds, loiGo), [ds, loiGo]);
  const dangTim = loiGo.trim().length > 1;
  const loc = ke ? bai.filter((b) => choCuaBai(b.slug)?.ke.khoa === ke) : bai;
  const nangLong = dangNangLong(loiGo);
  const lienQuan = nangLong ? [] : CAC_BAI.filter((b) => kham.some((k) => b.href.endsWith(k)));
  const tenKe = KE_SACH.find((x) => x.khoa === ke)?.ten;
  const layBai = (slugs: string[]) => slugs.flatMap((s) => ds.filter((b) => b.slug === s));

  const chonLoi = (s: string) => {
    setLoiGo(s);
    setKe("");
  };

  return (
    <div id="tat-ca-bai" className={c.neo}>
      <div className={c.tim}>
        <form role="search" onSubmit={(e) => { e.preventDefault(); oTim.current?.blur(); }}>
          <label htmlFor="tim-bai">Bạn đang nghĩ về chuyện gì?</label>
          <div className={c.o}>
            <input
              ref={oTim}
              id="tim-bai"
              type="search"
              enterKeyHint="search"
              autoComplete="off"
              maxLength={80}
              placeholder="Ví dụ: ranh giới, giấc ngủ"
              value={loiGo}
              onChange={(e) => setLoiGo(e.target.value)}
            />
            {loiGo && (
              <button type="button" onClick={() => { chonLoi(""); oTim.current?.focus(); }}>Xóa</button>
            )}
          </div>
        </form>

        <div className={c.chon} role="group" aria-label="Chọn kệ">
          {[{ khoa: "", ten: "Tất cả", so: ds.length }, ...KE_SACH.map((k) => ({ khoa: k.khoa as string, ten: k.ten, so: k.ngan.flatMap((n) => n.bai).length }))].map((k) => (
            <button key={k.khoa} type="button" aria-pressed={ke === k.khoa} onClick={() => setKe(k.khoa)}>
              {k.ten} <span>{k.so}</span>
            </button>
          ))}
        </div>
      </div>

      {dangTim ? (
        <div className={c.tim}>
          {nangLong && (
            <p className={c.nang}>
              Mình nghe thấy điều này rất nặng. Nếu bạn đang nghĩ đến việc làm hại bản thân, hãy gọi <a href="tel:115">115</a> hoặc
              nhờ một người bạn tin tưởng ở bên bạn ngay bây giờ.
            </p>
          )}
          <h2 className={c.an}>Kết quả tìm</h2>
          <p className={c.dem} role="status">
            {nangLong && !loc.length ? "" : loc.length ? `${loc.length} bài viết` : `Chưa có bài nào khớp với “${loiGo.trim()}”${tenKe ? ` trong kệ ${tenKe}` : ""}.`}
          </p>

          {lienQuan.length > 0 && (
            <ul className={c.lienQuan} aria-label="Bài trắc nghiệm liên quan">
              {lienQuan.map((b) => (
                <li key={b.href}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.anh} alt="" width={1000} height={667} />
                  <div>
                    <Link href={b.href}>{b.ten}</Link>
                    <p>Bài trắc nghiệm ngắn, {b.meta}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {loc.length > 0 ? (
            <ul className={c.ds}>
              {loc.map((b) => {
                const cho = choCuaBai(b.slug);
                return (
                  <li key={b.href}>
                    <div>
                      <Link href={b.href}>{b.title}</Link>
                      <p className={c.tomTat}>{b.tomTat}</p>
                      <p className={c.meta}>{cho && `${cho.ke.ten} · ${cho.ngan.ten} · `}{b.doc} đọc</p>
                    </div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {b.anh && <img src={b.anh} alt="" loading="lazy" width={360} height={240} />}
                  </li>
                );
              })}
            </ul>
          ) : !nangLong && (
            <div className={c.trong}>
              {ke && bai.length > 0 && <button type="button" onClick={() => setKe("")}>Tìm trong cả Thư viện</button>}
              <p>Bạn thử một từ gần nghĩa, chẳng hạn:</p>
              <div className={c.chon}>
                {GOI_Y.map((s) => <button key={s} type="button" onClick={() => chonLoi(s)}>{s}</button>)}
              </div>
            </div>
          )}
        </div>
      ) : (
        <>
          {!ke && (
            <section className={c.moi}>
              <h2>Bài mới</h2>
              <DanhSach bai={layBai(moi)} />
            </section>
          )}
          {KE_SACH.filter((k) => !ke || k.khoa === ke).map((k) => (
            <section key={k.khoa} className={c.ke} id={`ke-${k.khoa}`}>
              <header>
                <h2>{k.ten}</h2>
                <p>{k.moTa}</p>
                <Link href={`/${k.khoa}`}>Mở trang {k.ten}</Link>
              </header>
              <div className={`${c.luoi} ${c.gapHet}`}>
                {k.ngan.map((n) => (
                  <NganSach key={n.id} cap="h3" ten={n.ten} moTa={n.moTa} bai={layBai(n.bai)} dau={ke ? Infinity : 3}
                    gap={{ mo: ngan.includes(n.id), bam: () => setNgan((m) => (m.includes(n.id) ? m.filter((x) => x !== n.id) : [...m, n.id])) }} />
                ))}
              </div>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
