"use client";
import { useState } from "react";
import s from "./blog.module.css";

/** Chia sẻ bài: sao chép link, Facebook, hoặc bảng chia sẻ của điện thoại. */
export default function ChiaSe({ url, tieuDe }: { url: string; tieuDe: string }) {
  const [daChep, setDaChep] = useState(false);
  const chep = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setDaChep(true);
      setTimeout(() => setDaChep(false), 2000);
    } catch {
      window.prompt("Sao chép đường dẫn bài viết:", url);
    }
  };
  return (
    <div className={s.chiaSe}>
      <button type="button" className={s.nutPhu} onClick={chep}>{daChep ? "Đã chép đường dẫn" : "Chép đường dẫn"}</button>
      <a className={s.nutPhu} href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">Chia sẻ lên Facebook</a>
      <button type="button" className={s.nutPhu} onClick={() => ("share" in navigator ? navigator.share({ title: tieuDe, url }).catch(() => {}) : chep())}>Gửi cho ai đó</button>
    </div>
  );
}
