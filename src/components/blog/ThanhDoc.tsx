"use client";
import { useEffect, useState } from "react";
import s from "./blog.module.css";

/** Thanh vàng mảnh ở mép trên cho biết đã đọc tới đâu. */
export default function ThanhDoc() {
  const [phan, setPhan] = useState(0);
  useEffect(() => {
    const capNhat = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setPhan(max > 0 ? Math.min(1, h.scrollTop / max) : 0);
    };
    capNhat();
    window.addEventListener("scroll", capNhat, { passive: true });
    window.addEventListener("resize", capNhat);
    return () => {
      window.removeEventListener("scroll", capNhat);
      window.removeEventListener("resize", capNhat);
    };
  }, []);
  return <div className={s.thanhDoc} style={{ width: `${phan * 100}%` }} aria-hidden />;
}
