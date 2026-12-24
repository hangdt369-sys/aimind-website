"use client";
// Next.js App Router: hiện khi page throw error phía client

import { useEffect } from "react";
import { M01_CHU } from "@/data/m01-chu";
import { useNgonNgu } from "@/lib/use-ngon-ngu";

export default function ErrorBanDoNoiTam({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const T = M01_CHU[useNgonNgu()].loi;
  useEffect(() => {
    console.error("[ban-do-noi-tam] Error:", error);
  }, [error]);

  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        backgroundColor: "#FAF9F6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      <div style={{ maxWidth: "480px", textAlign: "center" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>⚠️</div>
        <h2
          style={{
            color: "#192B43",
            fontFamily: "'Be Vietnam Pro', sans-serif",
            fontSize: "1.4rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
          }}
        >
          {T.tieuDe}
        </h2>
        <p style={{ color: "#64748B", fontSize: "15px", lineHeight: 1.7, marginBottom: "2rem" }}>
          {T.than}
        </p>
        <button
          onClick={reset}
          style={{
            background: "linear-gradient(135deg, #22384F 0%, #192B43 100%)",
            color: "white",
            padding: "12px 28px",
            borderRadius: "999px",
            border: "none",
            fontSize: "15px",
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "'Be Vietnam Pro', sans-serif",
          }}
        >
          {T.thuLai}
        </button>
      </div>
    </div>
  );
}
