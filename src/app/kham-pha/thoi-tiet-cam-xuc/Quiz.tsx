"use client";

import { useVeDauCau } from "@/lib/use-ve-dau-cau";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  M02_ID, M02_VERSION, M02_DRAFT_KEY, M02_RESULT_KEY, M02_ITEMS, M02_SCALE, M02_NULL_OPTIONS, M02_INSTRUCTION,
  isValidValue, type M02Response, type M02Result, type M02SkipReason, type M02Value,
} from "@/data/modules/m02";
import { track } from "@/lib/track";
import { luuKetQua } from "@/lib/kham-pha/lan-truoc";
import Intro from "@/components/kham-pha/Intro";
import { M02_COVER } from "@/data/modules/m02-postcard";
import Submitting from "@/components/kham-pha/Submitting";

const DRAFT_KEY = M02_DRAFT_KEY;
const RESULT_KEY = M02_RESULT_KEY;
const FONT = "'Be Vietnam Pro', sans-serif";

type Answer = { value: M02Value; skipReason?: M02SkipReason };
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
    if (d.version !== M02_VERSION || typeof d.sessionId !== "string" || typeof d.index !== "number") return null;
    if (d.index < 0 || d.index >= M02_ITEMS.length) return null;
    const answers: Record<string, Answer> = {};
    for (const item of M02_ITEMS) {
      const a = d.answers?.[item.id];
      if (a && isValidValue(a.value)) answers[item.id] = a.value === null ? { value: null, skipReason: a.skipReason === "not_encountered" ? "not_encountered" : "skipped" } : { value: a.value };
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
  const total = M02_ITEMS.length;
  const [ready, setReady] = useState(false);
  const [restored, setRestored] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [sessionId, setSessionId] = useState("");
  const [startedAt, setStartedAt] = useState("");
  const [entryContext, setEntryContext] = useState<"web" | "universe">("web");
  const [stage, setStage] = useState<"intro" | "quiz" | "submitting">("intro");
  // Làm xong thì thôi giữ bản nháp, để lần làm lại bắt đầu từ đầu.
  const [finished, setFinished] = useState(false);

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
    if (!ready || !sessionId || finished) return;
    writeDraft({ version: M02_VERSION, sessionId, startedAt, index, answers, entryContext });
  }, [ready, sessionId, startedAt, index, answers, entryContext, finished]);

  const item = M02_ITEMS[index];
  const current = answers[item.id];
  const answered = useMemo(() => Object.keys(answers).length, [answers]);
  const isLast = index === total - 1;

  function choose(a: Answer) {
    if (answered === 0 && !current) track("m02_start");
    setAnswers((prev) => ({ ...prev, [item.id]: a }));
  }

  function restart() {
    try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
    setAnswers({}); setIndex(0); setRestored(false); setSessionId(newId()); setStartedAt(new Date().toISOString());
  }

  function next() {
    if (!current) return;
    if (!isLast) { setIndex(index + 1); return; }
    const responses: M02Response[] = M02_ITEMS.map((i) => {
      const a = answers[i.id];
      return a.value === null ? { itemId: i.id, value: null, skipReason: a.skipReason ?? "skipped" } : { itemId: i.id, value: a.value };
    });
    const result: M02Result = {
      moduleId: M02_ID, version: M02_VERSION, sessionId, startedAt,
      completedAt: new Date().toISOString(), entryContext, responses,
    };
    setFinished(true);
    try {
      // Giữ lần trước ở RESULT_KEY + "_truoc" để trang kết quả so "lần trước và lần này".
      luuKetQua(RESULT_KEY, { ...result, answeredAt: result.completedAt });
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {}
    track("m02_complete");
    setStage("submitting");
    window.setTimeout(() => router.push("/kham-pha/thoi-tiet-cam-xuc/ket-qua"), 1400);
  }

  const exitHref = entryContext === "universe" ? "/vu-tru" : "/kham-pha";
  const exitLabel = entryContext === "universe" ? "← Về vũ trụ" : "← Tất cả bài khám phá";

  useVeDauCau(stage === "quiz" ? String(index) : null);

  if (!ready) return <div style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6" }} />;
  if (stage === "intro") return (
    <Intro icon="🌤️" island="Đảo Tâm" title="Thời tiết cảm xúc" bai="M02" tips={TIPS} onStart={() => setStage("quiz")} exitHref={exitHref} exitLabel={exitLabel}
      description={M02_COVER.description} image={M02_COVER.image} imageAlt={M02_COVER.imageAlt} buttonLabel={M02_COVER.button} meta={M02_COVER.meta} />
  );
  if (stage === "submitting") return <Submitting icon="🌤️" text="Mình đang gom 12 câu trả lời để vẽ bầu trời cảm xúc của bạn." />;

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6", padding: "2rem 1rem 4rem" }}>
      <style>{`
        .m02-card{animation:m02in .3s ease}
        @keyframes m02in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion: reduce){.m02-card{animation:none}.m02-bar{transition:none!important}}
        .m02-opt:focus-visible,.m02-btn:focus-visible{outline:3px solid #B99A61;outline-offset:2px}
      `}</style>
      <div style={{ maxWidth: "640px", margin: "0 auto" }}>
        <a href={exitHref} style={{ color: "#64748B", fontSize: "14px", textDecoration: "none" }}>{exitLabel}</a>

        <header style={{ margin: "1.25rem 0 1.25rem" }}>
          <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.4rem" }}>Đảo Tâm · Thời tiết cảm xúc</p>
          <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.7 }}>{M02_INSTRUCTION}</p>
        </header>

        {restored && (
          <div role="status" style={{ background: "#F1EBDD", border: "1px solid #E7E2D6", borderRadius: "12px", padding: "10px 14px", fontSize: "13px", color: "#192B43", marginBottom: "1rem", display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>Mình đã giữ lại phần bạn đang làm dở trong phiên này.</span>
            <button className="m02-btn" onClick={restart} style={{ background: "none", border: "none", color: "#192B43", textDecoration: "underline", cursor: "pointer", fontSize: "13px", padding: 0 }}>Làm lại từ đầu</button>
          </div>
        )}

        <div data-clarity-mask="true">
          <div data-dau-cau style={{ marginBottom: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#64748B", marginBottom: "6px" }}>
              <span>Câu {index + 1}/{total}</span>
              <span>{answered}/{total} đã trả lời</span>
            </div>
            <div role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1} aria-label="Tiến độ" style={{ height: "6px", background: "#E7E2D6", borderRadius: "999px", overflow: "hidden" }}>
              <div className="m02-bar" style={{ height: "100%", width: `${((index + 1) / total) * 100}%`, background: "linear-gradient(90deg,#192B43,#B99A61)", transition: "width .3s ease" }} />
            </div>
          </div>

          <div key={item.id} className="m02-card" style={{ background: "white", border: "1px solid #E7E2D6", borderRadius: "20px", padding: "clamp(1.25rem,4vw,2rem)", boxShadow: "0 4px 24px rgba(25,43,67,0.08)" }}>
            <p id="m02-q" style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.05rem,2.6vw,1.2rem)", fontWeight: 700, lineHeight: 1.55, marginBottom: "1.25rem" }}>{item.text}</p>

            <div role="radiogroup" aria-labelledby="m02-q" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {M02_SCALE.map((o) => {
                const sel = current?.value === o.value;
                return (
                  <button key={o.value} type="button" role="radio" aria-checked={sel} className="m02-opt" onClick={() => choose({ value: o.value })}
                    style={optStyle(sel)}>
                    <span aria-hidden style={dot(sel)} />{o.label}
                  </button>
                );
              })}
            </div>

            <div role="radiogroup" aria-label="Lựa chọn khác" style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "14px", paddingTop: "14px", borderTop: "1px dashed #E7E2D6" }}>
              {M02_NULL_OPTIONS.map((o) => {
                const sel = current?.value === null && current.skipReason === o.reason;
                return (
                  <button key={o.reason} type="button" role="radio" aria-checked={sel} className="m02-opt" onClick={() => choose({ value: null, skipReason: o.reason })}
                    style={{ ...optStyle(sel), fontSize: "13px", padding: "10px 14px", color: sel ? "#0F1C2E" : "#64748B" }}>
                    <span aria-hidden style={dot(sel)} />{o.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1.25rem", gap: "12px" }}>
          <button type="button" className="m02-btn" onClick={() => setIndex(index - 1)} disabled={index === 0}
            style={{ background: "none", border: "1px solid #CBD5E1", color: index === 0 ? "#CBD5E1" : "#192B43", borderRadius: "999px", padding: "12px 22px", fontSize: "14px", cursor: index === 0 ? "default" : "pointer", fontFamily: FONT }}>← Quay lại</button>
          <button type="button" className="m02-btn" onClick={next} disabled={!current}
            style={{ background: current ? "linear-gradient(135deg,#D2B67F,#B99A61)" : "#E7E2D6", color: current ? "#192B43" : "#94A3B8", border: "none", borderRadius: "999px", padding: "12px 28px", fontSize: "15px", fontWeight: 700, cursor: current ? "pointer" : "default", fontFamily: FONT }}>
            {isLast ? "Xem kết quả" : "Tiếp theo →"}
          </button>
        </div>
        <p style={{ color: "#94A3B8", fontSize: "12px", lineHeight: 1.6, marginTop: "1.5rem" }}>
          Câu trả lời chỉ được giữ trong trình duyệt trên máy của bạn, không gửi đi đâu. Đây là cách tự nhìn lại, không phải chẩn đoán hay đánh giá.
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

const TIPS = [
  "Nghĩ về 7 ngày gần đây, không chỉ hôm nay",
  "Chọn theo điều đã thật sự xảy ra, không phải điều bạn nghĩ mình nên làm",
  "Câu nào chưa gặp thì cứ chọn “Chưa gặp tình huống này”",
  "Khoảng 3 phút cho 12 câu, không cần email",
];
