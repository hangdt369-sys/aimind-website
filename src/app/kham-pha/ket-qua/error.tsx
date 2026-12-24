"use client";

import { useEffect } from "react";
import Link from "next/link";
import { DUONG_M01, M01_CHU } from "@/data/m01-chu";
import { useNgonNgu } from "@/lib/use-ngon-ngu";

export default function ErrorKetQua({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const lang = useNgonNgu();
  const T = M01_CHU[lang];
  useEffect(() => {
    console.error("[ket-qua] Error:", error);
  }, [error]);

  return (
    <div
      style={{
        minHeight: "100vh", backgroundColor: "#FAF9F6",
        display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem",
      }}
    >
      <div style={{ maxWidth: "480px", textAlign: "center" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔄</div>
        <h2 style={{ color: "#192B43", fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: "1.4rem", fontWeight: 700, marginBottom: "0.75rem" }}>
          {T.ketQua.loiTieuDe}
        </h2>
        <p style={{ color: "#64748B", fontSize: "15px", lineHeight: 1.7, marginBottom: "2rem" }}>
          {T.ketQua.loiThan}
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={reset}
            style={{ background: "transparent", color: "#64748B", padding: "11px 24px", borderRadius: "999px", border: "1px solid #E7E2D6", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
          >
            {T.loi.thuLai}
          </button>
          <Link
            href={DUONG_M01[lang].bai}
            style={{ background: "linear-gradient(135deg, #22384F 0%, #192B43 100%)", color: "white", padding: "11px 24px", borderRadius: "999px", fontSize: "14px", fontWeight: 600, textDecoration: "none", display: "inline-block" }}
          >
            {T.ketQua.loiMoLai}
          </Link>
        </div>
      </div>
    </div>
  );
}
