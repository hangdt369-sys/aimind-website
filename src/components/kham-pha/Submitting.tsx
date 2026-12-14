"use client";

const FONT = "'Be Vietnam Pro', sans-serif";

// Màn chờ "Đang tổng hợp" giống bài 20 câu.
export default function Submitting({ icon, text }: { icon: string; text: string }) {
  return (
    <div role="status" style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", textAlign: "center" }}>
      <div aria-hidden style={{ fontSize: "3rem", marginBottom: "1.25rem", animation: "kppulse 1.6s ease-in-out infinite" }}>{icon}</div>
      <h2 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.4rem", fontWeight: 800, marginBottom: "0.5rem" }}>Đang tổng hợp câu trả lời của bạn...</h2>
      <p style={{ color: "#64748B", fontSize: "15px", maxWidth: "420px" }}>{text}</p>
      <style>{`@keyframes kppulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.75;transform:scale(.94)}}@media (prefers-reduced-motion: reduce){[aria-hidden]{animation:none!important}}`}</style>
    </div>
  );
}
