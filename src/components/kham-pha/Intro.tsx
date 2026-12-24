"use client";

import NghienCuu from "@/components/kham-pha/NghienCuu";
import type { BaiId } from "@/data/nghien-cuu";
import { veDauTrang } from "@/lib/ve-dau-trang";

const FONT = "'Be Vietnam Pro', sans-serif";

// Trang giới thiệu chung theo khuôn bài 20 câu.
// image/buttonLabel/meta là tùy chọn (bìa có hình minh họa, ví dụ Thời tiết cảm xúc).
export default function Intro({ icon, island, title, description, tips, onStart, exitHref, exitLabel, image, imageAlt, buttonLabel, meta, bai }: {
  icon: string; island: string; title: string; description: string; tips: string[]; onStart: () => void; exitHref: string; exitLabel: string;
  image?: string; imageAlt?: string; buttonLabel?: string; meta?: string; bai?: BaiId;
}) {
  return (
    <div style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6", padding: "2rem 1.25rem 4rem" }}>
      <style>{`.kp-btn:focus-visible{outline:3px solid #B99A61;outline-offset:2px}`}</style>
      <div style={{ maxWidth: "560px", margin: "0 auto" }}>
        <a href={exitHref} style={{ color: "#64748B", fontSize: "14px", textDecoration: "none" }}>{exitLabel}</a>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt={imageAlt ?? ""} width={1200} height={800} style={{ display: "block", width: "100%", height: "auto", borderRadius: "16px", marginBottom: "1.5rem", background: "#EFEBE2" }} />
          ) : (
            <div aria-hidden style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>{icon}</div>
          )}
          <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>{island}</p>
          <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.8rem,5vw,2.4rem)", fontWeight: 800, marginBottom: "1rem" }}>{title}</h1>
          {description.split("\n\n").map((para, i, all) => (
            <p key={i} style={{ color: "#475569", fontSize: "16px", lineHeight: 1.75, marginBottom: i === all.length - 1 ? "1.75rem" : "0.75rem" }}>
              {para}
            </p>
          ))}
        </div>
        <div style={{ background: "white", border: "1px solid #E7E2D6", borderRadius: "16px", padding: "1.25rem 1.4rem", marginBottom: "1.75rem" }}>
          <h2 style={{ color: "#192B43", fontFamily: FONT, fontSize: "15px", fontWeight: 700, marginBottom: "0.75rem" }}>Để câu trả lời phản ánh bạn rõ hơn:</h2>
          {tips.map((t) => (
            <div key={t} style={{ display: "flex", gap: "10px", marginBottom: "8px" }}>
              <span aria-hidden style={{ color: "#B99A61", flexShrink: 0 }}>✓</span>
              <span style={{ color: "#64748B", fontSize: "14px", lineHeight: 1.6 }}>{t}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <button type="button" className="kp-btn" onClick={() => { onStart(); veDauTrang(); }}
            style={{ background: "linear-gradient(135deg,#D2B67F,#B99A61)", color: "#192B43", border: "none", borderRadius: "999px", padding: "16px 40px", fontSize: "16px", fontWeight: 700, cursor: "pointer", fontFamily: FONT, marginBottom: "0.75rem" }}>
            {buttonLabel ?? "Bắt đầu →"}
          </button>
          <p style={{ color: "#64748B", fontSize: "12px" }}>{meta ?? "Miễn phí hoàn toàn · Không cần tài khoản · Kết quả ngay lập tức"}</p>
        </div>
        {bai && <NghienCuu bai={bai} style={{ marginTop: "2rem" }} />}
      </div>
    </div>
  );
}
