"use client";

import { useVeDauCau } from "@/lib/use-ve-dau-cau";
import { HINH_BAI } from "@/data/hinh-bai";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  M06_ID, M06_VERSION, M06_ORDER, M06_FOCUS, M06_SKIP_LABEL,
  feedbackFor, isAnswer, scenarioById,
  type M06Answer, type M06Letter, type M06Response, type M06Result,
} from "@/data/modules/m06";
import { track } from "@/lib/track";
import Intro from "@/components/kham-pha/Intro";
import Submitting from "@/components/kham-pha/Submitting";

const DRAFT_KEY = "aimind_m06_draft";
const RESULT_KEY = "aimind_m06_result";
const FONT = "'Be Vietnam Pro', sans-serif";
const LETTERS: M06Letter[] = ["A", "B", "C", "D"];

type Phase = "q1" | "q2" | "feedback";
type Rec = { response1?: M06Answer; response2?: M06Answer; answeredAt?: string };
type Draft = { version: string; sessionId: string; startedAt: string; entryContext: "web" | "universe"; index: number; phase: Phase; recs: Record<string, Rec> };

function newId(): string {
  try { if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID(); } catch {}
  return `s-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function readDraft(): Draft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw) as Draft;
    if (d.version !== M06_VERSION || typeof d.sessionId !== "string") return null;
    if (typeof d.index !== "number" || d.index < 0 || d.index >= M06_ORDER.length) return null;
    if (!["q1", "q2", "feedback"].includes(d.phase)) return null;
    const recs: Record<string, Rec> = {};
    for (const id of M06_ORDER) {
      const r = d.recs?.[id];
      if (!r) continue;
      recs[id] = {
        ...(r.response1 !== undefined && isAnswer(r.response1) ? { response1: r.response1 } : {}),
        ...(r.response2 !== undefined && isAnswer(r.response2) ? { response2: r.response2 } : {}),
        ...(typeof r.answeredAt === "string" ? { answeredAt: r.answeredAt } : {}),
      };
    }
    return { ...d, recs };
  } catch {
    return null;
  }
}

export default function Lens() {
  const router = useRouter();
  const total = M06_ORDER.length;
  const [ready, setReady] = useState(false);
  const [restored, setRestored] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [startedAt, setStartedAt] = useState("");
  const [entryContext, setEntryContext] = useState<"web" | "universe">("web");
  const [stage, setStage] = useState<"intro" | "quiz" | "submitting">("intro");
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("q1");
  const [recs, setRecs] = useState<Record<string, Rec>>({});
  const [pick, setPick] = useState<M06Answer | undefined>(undefined);

  useEffect(() => {
    let ctx: "web" | "universe" = "web";
    try { if (new URLSearchParams(window.location.search).get("from") === "universe") ctx = "universe"; } catch {}
    const d = readDraft();
    if (d) {
      setSessionId(d.sessionId); setStartedAt(d.startedAt); setIndex(d.index); setPhase(d.phase); setRecs(d.recs);
      setEntryContext(d.entryContext === "universe" ? "universe" : ctx);
      setRestored(Object.keys(d.recs).length > 0);
      if (Object.keys(d.recs).length > 0) setStage("quiz");
    } else {
      setEntryContext(ctx); setSessionId(newId()); setStartedAt(new Date().toISOString());
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !sessionId) return;
    const d: Draft = { version: M06_VERSION, sessionId, startedAt, entryContext, index, phase, recs };
    try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(d)); } catch {}
  }, [ready, sessionId, startedAt, entryContext, index, phase, recs]);

  const sc = scenarioById(M06_ORDER[index]);
  const rec = recs[sc.id] ?? {};
  const focus = M06_FOCUS.find((f) => f.key === sc.focus)!;

  // Lưu đáp án bước 1 trước khi hiện thông tin mới; sau đó không sửa được bước 1.
  function confirm() {
    if (pick === undefined) return;
    if (phase === "q1") {
      if (index === 0 && Object.keys(recs).length === 0) track("m06_start");
      setRecs((p) => ({ ...p, [sc.id]: { response1: pick } }));
      setPhase("q2");
    } else if (phase === "q2") {
      setRecs((p) => ({ ...p, [sc.id]: { ...p[sc.id], response2: pick, answeredAt: new Date().toISOString() } }));
      setPhase("feedback");
    }
    setPick(undefined);
  }

  function nextScenario() {
    if (index < total - 1) { setIndex(index + 1); setPhase("q1"); setPick(undefined); return; }
    const responses: M06Response[] = M06_ORDER.map((id) => ({
      scenarioId: id, response1: recs[id]?.response1 ?? null, response2: recs[id]?.response2 ?? null, answeredAt: recs[id]?.answeredAt ?? new Date().toISOString(),
    }));
    const result: M06Result = { moduleId: M06_ID, version: M06_VERSION, sessionId, startedAt, completedAt: new Date().toISOString(), entryContext, responses };
    try { sessionStorage.setItem(RESULT_KEY, JSON.stringify(result)); sessionStorage.removeItem(DRAFT_KEY); } catch {}
    track("m06_complete");
    setStage("submitting");
    window.setTimeout(() => router.push("/kham-pha/lang-kinh-tu-duy/ket-qua"), 1400);
  }

  function restart() {
    try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
    setRecs({}); setIndex(0); setPhase("q1"); setPick(undefined); setRestored(false); setSessionId(newId()); setStartedAt(new Date().toISOString());
  }

  const exitHref = entryContext === "universe" ? "/vu-tru" : "/kham-pha";
  const exitLabel = entryContext === "universe" ? "← Về vũ trụ" : "← Tất cả bài khám phá";
  useVeDauCau(stage === "quiz" ? `${index}-${phase}` : null);

  if (!ready) return <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAF9F6" }} />;
  if (stage === "intro") return (
    <Intro icon="🔍" island="Đảo Trí" title="Lăng kính tư duy" bai="M06" image={HINH_BAI.M06?.src} imageAlt={HINH_BAI.M06?.alt} onStart={() => setStage("quiz")} exitHref={exitHref} exitLabel={exitLabel}
      tips={["Chọn điều gần với phản ứng thật của bạn, không phải đáp án bạn nghĩ là đúng", "Sau bước 1 bạn sẽ biết thêm một thông tin", "Bỏ qua không phải là sai", "Khoảng 6–8 phút"]}
      description="8 tình huống đời thường, mỗi tình huống hai bước: bạn nghĩ gì lúc đầu, rồi nghĩ gì khi biết thêm một thông tin. Bạn sẽ thấy lăng kính mình hay dùng, thao tác nào đang rõ, thao tác nào cần luyện thêm." />
  );
  if (stage === "submitting") return <Submitting icon="🔍" text="Mình đang xem lại lựa chọn của bạn trong 8 tình huống." />;

  const step = phase === "q1" ? sc.step1 : sc.step2;
  const label = (a: M06Answer | undefined, s: typeof sc.step1) => (a === null || a === undefined ? M06_SKIP_LABEL : `${a}. ${s.options[a]}`);

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6", padding: "2rem 1rem 4rem" }}>
      <style>{`
        .m06-in{animation:m06in .3s ease}
        @keyframes m06in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion: reduce){.m06-in{animation:none}.m06-bar{transition:none!important}}
        .m06-btn:focus-visible{outline:3px solid #B99A61;outline-offset:2px}
      `}</style>
      <div style={{ maxWidth: "640px", margin: "0 auto" }}>
        <a href={exitHref} style={{ color: "#64748B", fontSize: "14px", textDecoration: "none" }}>{exitLabel}</a>

        <header style={{ margin: "1.25rem 0 1.25rem" }}>
          <p style={eyebrow}>Đảo Trí · Lăng kính tư duy</p>
          <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.4rem,4vw,1.8rem)", fontWeight: 800, lineHeight: 1.3, marginBottom: "0.5rem" }}>8 tình huống đời thường, mỗi tình huống hai bước</h1>
          <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.7 }}>
            Khoảng 6–8 phút (ước tính), không cần tài khoản. Chọn điều gần với bạn nhất. Sau bước 1 bạn sẽ biết thêm một thông tin, rồi trả lời bước 2. Bỏ qua không phải là sai.
          </p>
        </header>

        {restored && (
          <div role="status" style={{ background: "#F1EBDD", border: "1px solid #E7E2D6", borderRadius: "12px", padding: "10px 14px", fontSize: "13px", color: "#192B43", marginBottom: "1rem", display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>Mình đã giữ lại phần bạn đang làm dở trong phiên này.</span>
            <button className="m06-btn" onClick={restart} style={{ background: "none", border: "none", color: "#192B43", textDecoration: "underline", cursor: "pointer", fontSize: "13px", padding: 0 }}>Làm lại từ đầu</button>
          </div>
        )}

        <div data-dau-cau style={{ marginBottom: "1rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#64748B", marginBottom: "6px" }}>
            <span>Tình huống {index + 1}/{total}</span>
            <span>{focus.label}</span>
          </div>
          <div role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1} aria-label="Tiến độ" style={{ height: "6px", background: "#E7E2D6", borderRadius: "999px", overflow: "hidden" }}>
            <div className="m06-bar" style={{ height: "100%", width: `${((index + (phase === "feedback" ? 1 : phase === "q2" ? 0.5 : 0)) / total) * 100}%`, background: "linear-gradient(90deg,#192B43,#B99A61)", transition: "width .3s ease" }} />
          </div>
        </div>

        <div data-clarity-mask="true">
          <article key={sc.id} className="m06-in" style={cardBox}>
            <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "6px" }}>{sc.title}</p>
            <p style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.02rem,2.6vw,1.15rem)", fontWeight: 700, lineHeight: 1.55, marginBottom: "1rem" }}>{sc.situation}</p>

            {phase !== "q1" && (
              <>
                <p style={{ fontSize: "13px", color: "#64748B", margin: "0 0 4px" }}>Bước 1 · {sc.step1.question}</p>
                <p style={{ fontSize: "15px", color: "#1F3550", margin: "0 0 1rem", fontWeight: 600 }}>{label(rec.response1, sc.step1)}</p>
                <div style={{ background: "#192B43", color: "white", borderRadius: "12px", padding: "12px 16px", marginBottom: "1rem", lineHeight: 1.6 }}>
                  <span style={{ color: "#D2B67F", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: "4px" }}>Thông tin mới</span>
                  {sc.newInfo}
                </div>
              </>
            )}

            {phase !== "feedback" ? (
              <>
                <p id="m06-q" style={{ color: "#192B43", fontWeight: 700, fontSize: "15px", lineHeight: 1.55, marginBottom: "12px" }}>
                  Bước {phase === "q1" ? 1 : 2} · {step.question}
                </p>
                <div role="radiogroup" aria-labelledby="m06-q" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {LETTERS.map((l) => {
                    const sel = pick === l;
                    return (
                      <button key={l} type="button" role="radio" aria-checked={sel} className="m06-btn" onClick={() => setPick(l)} style={optStyle(sel)}>
                        <span aria-hidden style={letter(sel)}>{l}</span>{step.options[l]}
                      </button>
                    );
                  })}
                  <button type="button" role="radio" aria-checked={pick === null} className="m06-btn" onClick={() => setPick(null)}
                    style={{ ...optStyle(pick === null), fontSize: "13px", color: pick === null ? "#0F1C2E" : "#64748B", marginTop: "4px" }}>
                    <span aria-hidden style={letter(pick === null)}>–</span>{M06_SKIP_LABEL}
                  </button>
                </div>
              </>
            ) : (
              <>
                <p style={{ fontSize: "13px", color: "#64748B", margin: "0 0 4px" }}>Bước 2 · {sc.step2.question}</p>
                <p style={{ fontSize: "15px", color: "#1F3550", margin: "0 0 1rem", fontWeight: 600 }}>{label(rec.response2, sc.step2)}</p>
                <div style={{ background: "#F1EBDD", borderRadius: "12px", padding: "14px 16px", lineHeight: 1.65, color: "#1F3550", fontSize: "15px" }}>
                  <p style={{ margin: "0 0 8px" }}><strong>Bước 1:</strong> {feedbackFor(sc.step1, rec.response1 ?? null)}</p>
                  <p style={{ margin: 0 }}><strong>Bước 2:</strong> {feedbackFor(sc.step2, rec.response2 ?? null)}</p>
                </div>
                <p style={{ margin: "1rem 0 0", color: "#192B43", fontFamily: FONT, fontWeight: 700, lineHeight: 1.6 }}>Câu hỏi để thử: <span style={{ fontWeight: 500 }}>{sc.practice}</span></p>
              </>
            )}
          </article>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "1.25rem" }}>
          {phase !== "feedback" ? (
            <button type="button" className="m06-btn" onClick={confirm} disabled={pick === undefined} style={nextBtn(pick !== undefined)}>
              {phase === "q1" ? "Xem thông tin mới →" : "Xem phản hồi →"}
            </button>
          ) : (
            <button type="button" className="m06-btn" onClick={nextScenario} style={nextBtn(true)}>{index < total - 1 ? "Tình huống tiếp theo →" : "Xem tổng hợp"}</button>
          )}
        </div>
        {phase === "q1" && <p style={{ color: "#94A3B8", fontSize: "12px", marginTop: "10px", textAlign: "right" }}>Sau khi xem thông tin mới, câu trả lời bước 1 được giữ nguyên.</p>}

        <p style={{ color: "#94A3B8", fontSize: "12px", lineHeight: 1.6, marginTop: "1.5rem" }}>
          Lựa chọn chỉ được giữ tạm trong trình duyệt ở phiên này và không được gửi đi đâu. Đây là bài thực hành thử nghiệm, không đo IQ, không xếp hạng tư duy.
        </p>
      </div>
    </div>
  );
}

const eyebrow: React.CSSProperties = { color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" };
const cardBox: React.CSSProperties = { background: "white", border: "1px solid #E7E2D6", borderRadius: "20px", padding: "clamp(1.25rem,4vw,2rem)", boxShadow: "0 4px 24px rgba(25,43,67,0.08)" };
function optStyle(sel: boolean): React.CSSProperties {
  return {
    width: "100%", textAlign: "left", padding: "12px 16px", borderRadius: "12px", minHeight: "48px", cursor: "pointer",
    border: sel ? "2px solid #192B43" : "2px solid #E7E2D6", background: sel ? "#F1EBDD" : "white",
    color: sel ? "#0F1C2E" : "#1F3550", fontSize: "15px", lineHeight: 1.5, fontWeight: sel ? 600 : 400,
    display: "flex", alignItems: "center", gap: "12px", fontFamily: "'Inter', sans-serif",
  };
}
function letter(sel: boolean): React.CSSProperties {
  return {
    width: "26px", height: "26px", borderRadius: "50%", flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center",
    fontSize: "13px", fontWeight: 700, background: sel ? "#192B43" : "#F1EBDD", color: sel ? "white" : "#192B43",
  };
}
function nextBtn(on: boolean): React.CSSProperties {
  return {
    background: on ? "linear-gradient(135deg,#D2B67F,#B99A61)" : "#E7E2D6", color: on ? "#192B43" : "#94A3B8", border: "none",
    borderRadius: "999px", padding: "12px 26px", fontSize: "15px", fontWeight: 700, cursor: on ? "pointer" : "default", fontFamily: FONT,
  };
}
