"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CAC_BAI } from "@/data/cac-bai-kham-pha";
import { dangNangLong } from "@/lib/loi-nang";
import { CHU_DE, timBai, type BaiTim } from "@/lib/tim-bai";
import c from "./thu-vien.module.css";

const SO_BAI_DAU = 12;
const GOI_Y = ["mất ngủ", "từ chối", "trì hoãn", "gia đình"];

export default function ThuVien({ ds }: { ds: BaiTim[] }) {
  const [loiGo, setLoiGo] = useState("");
  const [chuDe, setChuDe] = useState(-1);
  const [moHet, setMoHet] = useState(false);
  const daDoc = useRef(false);
  const danhSach = useRef<HTMLUListElement>(null);
  const oTim = useRef<HTMLInputElement>(null);

  // Đọc xong một bài rồi quay lại thì lời tìm vẫn còn, vì nó nằm trên thanh địa chỉ.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    /* eslint-disable react-hooks/set-state-in-effect -- chỉ đọc địa chỉ một lần sau khi trang mở */
    setLoiGo(p.get("tim")?.slice(0, 80) ?? "");
    setChuDe(CHU_DE.findIndex((x) => x.ten === p.get("chu-de")));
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
      if (chuDe >= 0) p.set("chu-de", CHU_DE[chuDe].ten);
      const s = p.toString();
      window.history.replaceState(null, "", window.location.pathname + (s ? `?${s}` : "") + window.location.hash);
    }, 400);
    return () => clearTimeout(hen);
  }, [loiGo, chuDe]);

  const { bai, kham } = useMemo(() => timBai(ds, loiGo), [ds, loiGo]);
  const loc = chuDe < 0 ? bai : bai.filter((b) => CHU_DE[chuDe].tag.includes(b.tag));
  const dangTim = loiGo.trim().length > 1;
  const gonLai = !dangTim && chuDe < 0 && !moHet;
  const nangLong = dangNangLong(loiGo);
  const lienQuan = nangLong ? [] : CAC_BAI.filter((b) => kham.some((k) => b.href.endsWith(k)));

  const chonLoi = (s: string) => {
    setLoiGo(s);
    setChuDe(-1);
  };
  const moDanhSach = () => {
    setMoHet(true);
    requestAnimationFrame(() => danhSach.current?.querySelectorAll("a")[SO_BAI_DAU]?.focus());
  };

  return (
    <div className={c.tim} id="tat-ca-bai">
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

      <div className={c.chon} role="group" aria-label="Chọn chủ đề">
        {["Tất cả", ...CHU_DE.map((x) => x.ten)].map((ten, i) => (
          <button key={ten} type="button" aria-pressed={chuDe === i - 1} onClick={() => setChuDe(i - 1)}>{ten}</button>
        ))}
      </div>

      {nangLong && (
        <p className={c.nang}>
          Mình nghe thấy điều này rất nặng. Nếu bạn đang nghĩ đến việc làm hại bản thân, hãy gọi <a href="tel:115">115</a> hoặc
          nhờ một người bạn tin tưởng ở bên bạn ngay bây giờ.
        </p>
      )}

      <h2 className={c.an}>Danh sách bài viết</h2>
      <p className={c.dem} role="status">
        {nangLong && !loc.length ? "" : loc.length ? `${loc.length} bài viết` : `Chưa có bài nào khớp với “${loiGo.trim()}”${chuDe >= 0 ? ` trong chủ đề ${CHU_DE[chuDe].ten}` : ""}.`}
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
        <ul className={c.ds} ref={danhSach}>
          {loc.map((b, i) => (
            <li key={b.href} hidden={gonLai && i >= SO_BAI_DAU}>
              <div>
                <Link href={b.href}>{b.title}</Link>
                <p className={c.tomTat}>{b.tomTat}</p>
                <p className={c.meta}>{b.tag}, {b.doc} đọc</p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {b.anh && <img src={b.anh} alt="" loading="lazy" width={360} height={240} />}
            </li>
          ))}
        </ul>
      ) : !nangLong && (
        <div className={c.trong}>
          {chuDe >= 0 && bai.length > 0 && (
            <button type="button" onClick={() => setChuDe(-1)}>Tìm trong mọi chủ đề</button>
          )}
          <p>Bạn thử một từ gần nghĩa, chẳng hạn:</p>
          <div className={c.chon}>
            {GOI_Y.map((s) => <button key={s} type="button" onClick={() => chonLoi(s)}>{s}</button>)}
          </div>
        </div>
      )}

      {gonLai && loc.length > SO_BAI_DAU && (
        <button type="button" className={c.moHet} onClick={moDanhSach}>Xem cả {loc.length} bài</button>
      )}
    </div>
  );
}
