"use client";

import { useEffect, useRef, useState } from "react";
import { VU_TRU_MARKUP } from "./markup";
import "./bo-sung.css";
import { HE_MAT_TROI_BAT, LOI_CHAO, QUY_DAO, THIEN_THE } from "@/data/vu-tru/thien-the";
import { VUON } from "@/data/vu-tru/vuon";
import { GAP_GO, GAP_GO_BAT } from "@/data/vu-tru/gap-go";
import { VONG_HMT } from "@/data/vu-tru/vong-he-mat-troi";
import { DEN } from "@/data/vu-tru/den";
import { DOI_GOC_NHIN, DOI_GOC_NHIN_BAT } from "@/data/vu-tru/doi-goc-nhin";

// Giữ cùng một object để React không ghi lại phần HTML (ghi lại sẽ thay mất canvas đang vẽ).
const MARKUP = { __html: VU_TRU_MARKUP };

// Bắt đầu tải three.js và cảnh 3D ngay khi mã trang được nạp, không chờ React dựng xong,
// để phần tải mạng chạy song song với phần dựng trang.
type SceneOpts = { bodies: typeof THIEN_THE; chao: typeof LOI_CHAO; vuon: typeof VUON; quyDao: typeof QUY_DAO; gap: typeof GAP_GO | null; vong: typeof VONG_HMT; doiGoc: typeof DOI_GOC_NHIN | null; den: typeof DEN };
type SceneModules = [unknown, { startScene: (three: unknown, opts: SceneOpts) => (() => void) | undefined }];
let preload: Promise<SceneModules> | null = null;
function loadScene(): Promise<SceneModules> {
  if (!preload) preload = Promise.all([import("three"), import("./scene")]) as Promise<SceneModules>;
  return preload;
}
if (typeof window !== "undefined" && hasWebGLCheap()) loadScene().catch(() => {});

function hasWebGLCheap(): boolean {
  return typeof window.WebGLRenderingContext !== "undefined";
}

type Status = "loading" | "no-webgl" | "lost";

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Vũ trụ AIMIND (GĐ1a). Giữ nguyên giao diện của /khoang-troi-chung,
 * nhưng three.js được đóng gói cùng trang và chỉ tải khi máy mở được WebGL.
 * Máy không có WebGL thấy bản chữ thay vì một dòng báo lỗi.
 */
export default function VuTru() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;

    if (!hasWebGL()) {
      setStatus("no-webgl");
      return;
    }

    const canvas = rootRef.current?.querySelector<HTMLCanvasElement>("#gl");
    const onLost = (e: Event) => {
      e.preventDefault();
      setStatus("lost");
    };
    canvas?.addEventListener("webglcontextlost", onLost);

    loadScene()
      .then(([THREE, scene]) => {
        if (cancelled) return;
        performance.mark("vu-tru:scene-start");
        stop = scene.startScene(THREE, { bodies: HE_MAT_TROI_BAT ? THIEN_THE : [], chao: LOI_CHAO, vuon: VUON, quyDao: QUY_DAO, gap: GAP_GO_BAT ? GAP_GO : null, vong: VONG_HMT, doiGoc: DOI_GOC_NHIN_BAT ? DOI_GOC_NHIN : null, den: DEN }) || undefined;
        performance.mark("vu-tru:scene-built");
      })
      .catch(() => {
        if (!cancelled) setStatus("no-webgl");
      });

    return () => {
      cancelled = true;
      canvas?.removeEventListener("webglcontextlost", onLost);
      if (stop) stop();
    };
  }, []);

  return (
    <>
      <div
        ref={rootRef}
        data-clarity-mask="true"
        hidden={status === "no-webgl"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={MARKUP}
      />
      {status === "no-webgl" && <KhongCoWebGL />}
      {status === "lost" && <MatKetNoi />}
    </>
  );
}

const overlay: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 50,
  display: "grid",
  placeItems: "center",
  padding: "24px",
  background: "rgba(5,9,24,.86)",
  color: "#eef1ff",
  textAlign: "center",
};
const btn: React.CSSProperties = {
  display: "inline-block",
  margin: "6px",
  padding: "10px 18px",
  borderRadius: "999px",
  background: "linear-gradient(180deg,#ffe3a2,#ffbf6a)",
  color: "#2a1a08",
  fontWeight: 600,
  textDecoration: "none",
  border: 0,
  cursor: "pointer",
  fontSize: "15px",
};
const ghost: React.CSSProperties = { ...btn, background: "transparent", color: "#eef1ff", border: "1px solid rgba(255,255,255,.3)" };

function MatKetNoi() {
  return (
    <div style={overlay} role="alert">
      <div style={{ maxWidth: 420 }}>
        <p style={{ fontSize: 17, lineHeight: 1.6 }}>
          Vũ trụ vừa tạm dừng vì máy cần nghỉ một chút. Bấm tải lại để bước vào lại.
        </p>
        <button type="button" style={btn} onClick={() => window.location.reload()}>
          Tải lại vũ trụ
        </button>
      </div>
    </div>
  );
}

function KhongCoWebGL() {
  return (
    <main style={{ ...overlay, position: "static", minHeight: "100vh", background: "#0a0f2e" }}>
      <div style={{ maxWidth: 520 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, margin: "0 0 12px" }}>Vũ trụ AIMIND</h1>
        <p style={{ fontSize: 16, lineHeight: 1.7, color: "#c9cfea" }}>
          Trình duyệt hoặc máy này chưa mở được không gian 3D. Bạn vẫn có thể đọc các bài viết
          trong Thư viện, hoặc thử lại bằng Chrome, Safari hay Edge bản mới.
        </p>
        {HE_MAT_TROI_BAT && (
          <p style={{ marginTop: 20, fontSize: 15, lineHeight: 1.8 }}>
            Ghé thăm bằng chữ:{" "}
            {THIEN_THE.map((t, i) => (
              <span key={t.id}>
                {i > 0 && " · "}
                <a href={`/vu-tru/${t.id}`} style={{ color: "#ffd27a" }}>{t.ten}</a>
              </span>
            ))}
          </p>
        )}
        <p style={{ marginTop: 20 }}>
          <a href="/thu-vien" style={btn}>Mở Thư viện AIMIND</a>
          <a href="/kham-pha/ban-do-noi-tam" style={ghost}>Làm Bản đồ nội tâm</a>
          <a href="/" style={ghost}>Về trang chủ</a>
        </p>
      </div>
    </main>
  );
}
