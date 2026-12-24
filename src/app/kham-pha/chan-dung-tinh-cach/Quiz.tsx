"use client";

import { useVeDauCau } from "@/lib/use-ve-dau-cau";
import { HINH_BAI } from "@/data/hinh-bai";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  M04_ID, M04_VERSION, M04_ITEMS, M04_SCALE, M04_NULL_LABEL, M04_INSTRUCTION,
  isValidValue, type M04Response, type M04Result, type M04Value,
} from "@/data/modules/m04";
import { track } from "@/lib/track";
import Intro from "@/components/kham-pha/Intro";
import Submitting from "@/components/kham-pha/Submitting";

const DRAFT_KEY = "aimind_m04_draft";
const RESULT_KEY = "aimind_m04_result";
const FONT = "'Be Vietnam Pro', sans-serif";

type Answer = { value: M04Value };
type Draft = { version: string; sessionId: string; startedAt: string; index: number; answers: Record<string, Answer>; entryContext: "web" | "universe" };

function newId(): string {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  } catch {}
  return `s-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function readDraft(): Draft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw) as Draft;
    if (d.version !== M04_VERSION || typeof d.sessionId !== "string" || typeof d.index !== "number") return null;
    if (d.index < 0 || d.index >= M04_ITEMS.length) return null;
    const answers: Record<string, Answer> = {};
    for (const item of M04_ITEMS) {
      const a = d.answers?.[item.id];
      if (a && isValidValue(a.value)) answers[item.id] = { value: a.value };
    }
    return { ...d, answers };
  } catch {
    return null;
  }
}
function writeDraft(d: Draft) {
  try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(d)); } catch {}
}

export default function Quiz() {
  const router = useRouter();
  const total = M04_ITEMS.length;
  const [ready, setReady] = useState(false);
  const [restored, setRestored] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [sessionId, setSessionId] = useState("");
  const [startedAt, setStartedAt] = useState("");
  const [entryContext, setEntryContext] = useState<"web" | "universe">("web");
  const [stage, setStage] = useState<"intro" | "quiz" | "submitting">("intro");

  useEffect(() => {
    let ctx: "web" | "universe" = "web";
    try { if (new URLSearchParams(window.location.search).get("from") === "universe") ctx = "universe"; } catch {}
    setEntryContext(ctx);
    const d = readDraft();
    if (d) {
      setSessionId(d.sessionId); setStartedAt(d.startedAt); setIndex(d.index); setAnswers(d.answers);
      setEntryContext(d.entryContext === "universe" ? "universe" : ctx);
      setRestored(Object.keys(d.answers).length > 0);
      if (Object.keys(d.answers).length > 0) setStage("quiz");
    } else {
      setSessionId(newId()); setStartedAt(new Date().toISOString());
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !sessionId) return;
    writeDraft({ version: M04_VERSION, sessionId, startedAt, index, answers, entryContext });
  }, [ready, sessionId, startedAt, index, answers, entryContext]);

  const item = M04_ITEMS[index];
  const current = answers[item.id];
  const answered = useMemo(() => Object.keys(answers).length, [answers]);
  const isLast = index === total - 1;

  function choose(a: Answer) {
    if (answered === 0 && !current) track("m04_start");
    setAnswers((prev) => ({ ...prev, [item.id]: a }));
  }

  function restart() {
    try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
    setAnswers({}); setIndex(0); setRestored(false); setSessionId(newId()); setStartedAt(new Date().toISOString());
  }

  function next() {
    if (!current) return;
    if (!isLast) { setIndex(index + 1); return; }
    const responses: M04Response[] = M04_ITEMS.map((i) => ({ itemId: i.id, value: answers[i.id].value }));
    const result: M04Result = {
      moduleId: M04_ID, version: M04_VERSION, sessionId, startedAt,
      completedAt: new Date().toISOString(), entryContext, responses,
    };
    try {
      sessionStorage.setItem(RESULT_KEY, JSON.stringify(result));
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {}
    track("m04_complete");
    setStage("submitting");
    window.setTimeout(() => router.push("/kham-pha/chan-dung-tinh-cach/ket-qua"), 1400);
  }

  const exitHref = entryContext === "universe" ? "/vu-tru" : "/kham-pha";
  const exitLabel = entryContext === "universe" ? "← Về vũ trụ" : "← Tất cả bài khám phá";

  useVeDauCau(stage === "quiz" ? String(index) : null);

  if (!ready) return <div style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6" }} />;
  if (stage === "intro") return (
    <Intro icon="🪞" island="Đảo Trí" title="Chân dung tính cách" bai="M04" image={HINH_BAI.M04?.src} imageAlt={HINH_BAI.M04?.alt} onStart={() => setStage("quiz")} exitHref={exitHref} exitLabel={exitLabel}
      tips={["Nghĩ về cách bạn thường cư xử trong nhiều hoàn cảnh, không chỉ hôm nay", "Chọn theo con người bạn hiện tại, không phải người bạn muốn trở thành", "Không có câu trả lời đúng hay sai", "Khoảng 4–6 phút cho 20 câu"]}
      description="20 phát biểu ngắn để tự mô tả mình nói chung. Bạn sẽ thấy chiều tính cách mình nghiêng rõ nhất, 5 trục từ 1 đến 5, và vài việc nhỏ để quan sát tiếp. Đây là điểm khởi đầu để hiểu mình, không phải kiểu người cố định." />
  );
  if (stage === "submitting") return <Submitting icon="🪞" text="Mình đang gom 20 câu trả lời để vẽ chân dung tính cách của bạn." />;

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6", padding: "2rem 1rem 4rem" }}>
      <style>{`
        .m04-card{animation:m04in .3s ease}
        @keyframes m04in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion: reduce){.m04-card{animation:none}.m04-bar{transition:none!important}}
        .m04-opt:focus-visible,.m04-btn:focus-visible{outline:3px solid #B99A61;outline-offset:2px}
      `}</style>
      <div style={{ maxWidth: "640px", margin: "0 auto" }}>
        <a href={exitHref} style={{ color: "#64748B", fontSize: "14px", textDecoration: "none" }}>{exitLabel}</a>

        <header style={{ margin: "1.25rem 0 1.5rem" }}>
          <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Đảo Trí · Chân dung tính cách</p>
          <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.4rem,4vw,1.8rem)", fontWeight: 800, lineHeight: 1.3, marginBottom: "0.5rem" }}>20 phát biểu để tự mô tả mình</h1>
          <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.7 }}>
            Khoảng 4–6 phút (ước tính), không cần tài khoản. {M04_INSTRUCTION}
          </p>
        </header>

        {restored && (
          <div role="status" style={{ background: "#F1EBDD", border: "1px solid #E7E2D6", borderRadius: "12px", padding: "10px 14px", fontSize: "13px", color: "#192B43", marginBottom: "1rem", display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>Mình đã giữ lại phần bạn đang làm dở trong phiên này.</span>
            <button className="m04-btn" onClick={restart} style={{ background: "none", border: "none", color: "#192B43", textDecoration: "underline", cursor: "pointer", fontSize: "13px", padding: 0 }}>Làm lại từ đầu</button>
          </div>
        )}

        <div data-clarity-mask="true">
          <div data-dau-cau style={{ marginBottom: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#64748B", marginBottom: "6px" }}>
              <span>Câu {index + 1}/{total}</span>
              <span>{answered}/{total} đã trả lời</span>
            </div>
            <div role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1} aria-label="Tiến độ" style={{ height: "6px", background: "#E7E2D6", borderRadius: "999px", overflow: "hidden" }}>
              <div className="m04-bar" style={{ height: "100%", width: `${((index + 1) / total) * 100}%`, background: "linear-gradient(90deg,#192B43,#B99A61)", transition: "width .3s ease" }} />
            </div>
          </div>

          <div key={item.id} className="m04-card" style={{ background: "white", border: "1px solid #E7E2D6", borderRadius: "20px", padding: "clamp(1.25rem,4vw,2rem)", boxShadow: "0 4px 24px rgba(25,43,67,0.08)" }}>
            <p id="m04-q" style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.05rem,2.6vw,1.2rem)", fontWeight: 700, lineHeight: 1.55, marginBottom: "1.25rem" }}>{item.text}</p>

            <div role="radiogroup" aria-labelledby="m04-q" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {M04_SCALE.map((o) => {
                const sel = current?.value === o.value;
                return (
                  <button key={o.value} type="button" role="radio" aria-checked={sel} className="m04-opt" onClick={() => choose({ value: o.value })}
                    style={optStyle(sel)}>
                    <span aria-hidden style={dot(sel)} />{o.label}
                  </button>
                );
              })}
            </div>

            <div role="radiogroup" aria-label="Lựa chọn khác" style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "14px", paddingTop: "14px", borderTop: "1px dashed #E7E2D6" }}>
              {(() => {
                const sel = current?.value === null;
                return (
                  <button type="button" role="radio" aria-checked={sel} className="m04-opt" onClick={() => choose({ value: null })}
                    style={{ ...optStyle(sel), fontSize: "13px", padding: "10px 14px", color: sel ? "#0F1C2E" : "#64748B" }}>
                    <span aria-hidden style={dot(sel)} />{M04_NULL_LABEL}
                  </button>
                );
              })()}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1.25rem", gap: "12px" }}>
          <button type="button" className="m04-btn" onClick={() => setIndex(index - 1)} disabled={index === 0}
            style={{ background: "none", border: "1px solid #CBD5E1", color: index === 0 ? "#CBD5E1" : "#192B43", borderRadius: "999px", padding: "12px 22px", fontSize: "14px", cursor: index === 0 ? "default" : "pointer", fontFamily: FONT }}>← Quay lại</button>
          <button type="button" className="m04-btn" onClick={next} disabled={!current}
            style={{ background: current ? "linear-gradient(135deg,#D2B67F,#B99A61)" : "#E7E2D6", color: current ? "#192B43" : "#94A3B8", border: "none", borderRadius: "999px", padding: "12px 28px", fontSize: "15px", fontWeight: 700, cursor: current ? "pointer" : "default", fontFamily: FONT }}>
            {isLast ? "Xem kết quả" : "Tiếp theo →"}
          </button>
        </div>
        <p style={{ color: "#94A3B8", fontSize: "12px", lineHeight: 1.6, marginTop: "1.5rem" }}>
          Câu trả lời chỉ được giữ tạm trong trình duyệt của bạn ở phiên này và không được gửi đi đâu. Đây không phải chẩn đoán hay xếp loại tính cách.
        </p>
      </div>
    </div>
  );
}

function optStyle(sel: boolean): React.CSSProperties {
  return {
    width: "100%", textAlign: "left", padding: "14px 18px", borderRadius: "12px",
    border: sel ? "2px solid #192B43" : "2px solid #E7E2D6", background: sel ? "#F1EBDD" : "white",
    color: sel ? "#0F1C2E" : "#1F3550", fontSize: "15px", lineHeight: 1.5, fontWeight: sel ? 600 : 400,
    cursor: "pointer", display: "flex", alignItems: "center", gap: "12px", fontFamily: "'Inter', sans-serif", minHeight: "48px",
  };
}
function dot(sel: boolean): React.CSSProperties {
  return {
    width: "20px", height: "20px", borderRadius: "50%", flexShrink: 0,
    border: sel ? "6px solid #192B43" : "2px solid #CBD5E1", background: "white", boxSizing: "border-box",
  };
}
