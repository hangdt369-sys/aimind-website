"use client";

import { useEffect, useRef, useState } from "react";
import c from "./trang-chu.module.css";

/** Vũ trụ thật nhìn qua ống kính: đoạn hình lặp, chỉ chạy khi cuộn tới và khi máy không bật giảm chuyển động. */
export default function KinhVuTru({ aria, dung, chay }: { aria: string; dung: string; chay: string }) {
  const video = useRef<HTMLVideoElement>(null);
  /** Người xem đã tự bấm dừng thì cuộn lại cũng không tự chạy. */
  const tuDung = useRef(false);
  const [dangChay, setDangChay] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const theoDoi = new IntersectionObserver(([muc]) => {
      if (!muc.isIntersecting) v.pause();
      else if (!tuDung.current) v.play().catch(() => {});
    }, { threshold: 0.2 });
    theoDoi.observe(v);
    return () => theoDoi.disconnect();
  }, []);

  function doi() {
    const v = video.current;
    if (!v) return;
    tuDung.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <div className={c.ong}>
      <a href="/vu-tru" aria-label={aria}>
        <video
          ref={video}
          src="/anh/trang-chu/vu-tru-trong-kinh_v1.mp4"
          poster="/anh/trang-chu/vu-tru-trong-kinh_v1.jpg"
          width={664}
          height={664}
          preload="none"
          muted
          loop
          playsInline
          onPlay={() => setDangChay(true)}
          onPause={() => setDangChay(false)}
        />
      </a>
      <button type="button" onClick={doi} aria-label={dangChay ? dung : chay}>
        <svg width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d={dangChay ? "M4 3h4v14H4zM12 3h4v14h-4z" : "M6 3l11 7-11 7z"} />
        </svg>
      </button>
    </div>
  );
}
