"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  M03_ID, M03_VERSION, M03_ITEMS, M03_SCALE, M03_NULL_OPTIONS, M03_INSTRUCTION,
  isValidValue, type M03Response, type M03Result, type M03SkipReason, type M03Value,
} from "@/data/modules/m03";
import { track } from "@/lib/track";

const DRAFT_KEY = "aimind_m03_draft";
const RESULT_KEY = "aimind_m03_result";
const FONT = "'Be Vietnam Pro', sans-serif";

type Answer = { value: M03Value; skipReason?: M03SkipReason };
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
    if (d.version !== M03_VERSION || typeof d.sessionId !== "string" || typeof d.index !== "number") return null;
    if (d.index < 0 || d.index >= M03_ITEMS.length) return null;
    const answers: Record<string, Answer> = {};
    for (const item of M03_ITEMS) {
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
  const total = M03_ITEMS.length;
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
    writeDraft({ version: M03_VERSION, sessionId, startedAt, index, answers, entryContext });
  }, [ready, sessionId, startedAt, index, answers, entryContext]);

  const item = M03_ITEMS[index];
  const current = answers[item.id];
  const answered = useMemo(() => Object.keys(answers).length, [answers]);
  const isLast = index === total - 1;

  function choose(a: Answer) {
    if (answered === 0 && !current) track("m03_start");
    setAnswers((prev) => ({ ...prev, [item.id]: a }));
  }

  function restart() {
    try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
    setAnswers({}); setIndex(0); setRestored(false); setSessionId(newId()); setStartedAt(new Date().toISOString());
  }

  function next() {
    if (!current) return;
    if (!isLast) { setIndex(index + 1); return; }
    const responses: M03Response[] = M03_ITEMS.map((i) => {
      const a = answers[i.id];
      return a.value === null ? { itemId: i.id, value: null, skipReason: a.skipReason ?? "skipped" } : { itemId: i.id, value: a.value };
    });
    const result: M03Result = {
      moduleId: M03_ID, version: M03_VERSION, sessionId, startedAt,
      completedAt: new Date().toISOString(), entryContext, responses,
    };
    try {
      sessionStorage.setItem(RESULT_KEY, JSON.stringify(result));
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {}
    track("m03_complete");
    setStage("submitting");
    window.setTimeout(() => router.push("/kham-pha/nhip-co-the/ket-qua"), 1400);
  }

  const exitHref = entryContext === "universe" ? "/khoang-troi-chung" : "/kham-pha";
  const exitLabel = entryContext === "universe" ? "← Về tiểu hành tinh" : "← Tất cả bài khám phá";

  if (!ready) return <div style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6" }} />;
  if (stage === "intro") return <Intro onStart={() => setStage("quiz")} exitHref={exitHref} exitLabel={exitLabel} />;
  if (stage === "submitting") return <Submitting />;

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6", padding: "2rem 1rem 4rem" }}>
      <style>{`
        .m03-card{animation:m03in .3s ease}
        @keyframes m03in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion: reduce){.m03-card{animation:none}.m03-bar{transition:none!important}}
        .m03-opt:focus-visible,.m03-btn:focus-visible{outline:3px solid #B99A61;outline-offset:2px}
      `}</style>
      <div style={{ maxWidth: "640px", margin: "0 auto" }}>
        <a href={exitHref} style={{ color: "#64748B", fontSize: "14px", textDecoration: "none" }}>{exitLabel}</a>

        <header style={{ margin: "1.25rem 0 1.25rem" }}>
          <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.4rem" }}>Đảo Thân · Nhịp cơ thể</p>
          <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.7 }}>{M03_INSTRUCTION}</p>
        </header>

        {restored && (
          <div role="status" style={{ background: "#F1EBDD", border: "1px solid #E7E2D6", borderRadius: "12px", padding: "10px 14px", fontSize: "13px", color: "#192B43", marginBottom: "1rem", display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>Mình đã giữ lại phần bạn đang làm dở trong phiên này.</span>
            <button className="m03-btn" onClick={restart} style={{ background: "none", border: "none", color: "#192B43", textDecoration: "underline", cursor: "pointer", fontSize: "13px", padding: 0 }}>Làm lại từ đầu</button>
          </div>
        )}

        <div data-clarity-mask="true">
          <div style={{ marginBottom: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#64748B", marginBottom: "6px" }}>
              <span>Câu {index + 1}/{total}</span>
              <span>{answered}/{total} đã trả lời</span>
            </div>
            <div role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={index + 1} aria-label="Tiến độ" style={{ height: "6px", background: "#E7E2D6", borderRadius: "999px", overflow: "hidden" }}>
              <div className="m03-bar" style={{ height: "100%", width: `${((index + 1) / total) * 100}%`, background: "linear-gradient(90deg,#192B43,#B99A61)", transition: "width .3s ease" }} />
            </div>
          </div>

          <div key={item.id} className="m03-card" style={{ background: "white", border: "1px solid #E7E2D6", borderRadius: "20px", padding: "clamp(1.25rem,4vw,2rem)", boxShadow: "0 4px 24px rgba(25,43,67,0.08)" }}>
            <p id="m03-q" style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.05rem,2.6vw,1.2rem)", fontWeight: 700, lineHeight: 1.55, marginBottom: "1.25rem" }}>{item.text}</p>

            <div role="radiogroup" aria-labelledby="m03-q" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {M03_SCALE.map((o) => {
                const sel = current?.value === o.value;
                return (
                  <button key={o.value} type="button" role="radio" aria-checked={sel} className="m03-opt" onClick={() => choose({ value: o.value })}
                    style={optStyle(sel)}>
                    <span aria-hidden style={dot(sel)} />{o.label}
                  </button>
                );
              })}
            </div>

            <div role="radiogroup" aria-label="Lựa chọn khác" style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "14px", paddingTop: "14px", borderTop: "1px dashed #E7E2D6" }}>
              {M03_NULL_OPTIONS.map((o) => {
                const sel = current?.value === null && current.skipReason === o.reason;
                return (
                  <button key={o.reason} type="button" role="radio" aria-checked={sel} className="m03-opt" onClick={() => choose({ value: null, skipReason: o.reason })}
                    style={{ ...optStyle(sel), fontSize: "13px", padding: "10px 14px", color: sel ? "#0F1C2E" : "#64748B" }}>
                    <span aria-hidden style={dot(sel)} />{o.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1.25rem", gap: "12px" }}>
          <button type="button" className="m03-btn" onClick={() => setIndex(index - 1)} disabled={index === 0}
            style={{ background: "none", border: "1px solid #CBD5E1", color: index === 0 ? "#CBD5E1" : "#192B43", borderRadius: "999px", padding: "12px 22px", fontSize: "14px", cursor: index === 0 ? "default" : "pointer", fontFamily: FONT }}>← Quay lại</button>
          <button type="button" className="m03-btn" onClick={next} disabled={!current}
            style={{ background: current ? "linear-gradient(135deg,#D2B67F,#B99A61)" : "#E7E2D6", color: current ? "#192B43" : "#94A3B8", border: "none", borderRadius: "999px", padding: "12px 28px", fontSize: "15px", fontWeight: 700, cursor: current ? "pointer" : "default", fontFamily: FONT }}>
            {isLast ? "Xem kết quả" : "Tiếp theo →"}
          </button>
        </div>
        <p style={{ color: "#94A3B8", fontSize: "12px", lineHeight: 1.6, marginTop: "1.5rem" }}>
          Câu trả lời chỉ được giữ tạm trong trình duyệt của bạn ở phiên này và không được gửi đi đâu. Đây là công cụ tự khám phá thử nghiệm, không phải chẩn đoán hay đánh giá sức khỏe.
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
  "Nghĩ về 7 ngày vừa qua, không phải hôm nay",
  "Chọn theo điều đã thật sự xảy ra, không phải điều bạn nghĩ mình nên làm",
  "Không có câu trả lời đúng hay sai, câu nào chưa gặp thì cứ chọn “Chưa gặp”",
  "Khoảng 3–5 phút cho 12 câu",
];

function Intro({ onStart, exitHref, exitLabel }: { onStart: () => void; exitHref: string; exitLabel: string }) {
  return (
    <div style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6", padding: "2rem 1.25rem 4rem" }}>
      <div style={{ maxWidth: "560px", margin: "0 auto" }}>
        <a href={exitHref} style={{ color: "#64748B", fontSize: "14px", textDecoration: "none" }}>{exitLabel}</a>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <div aria-hidden style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>🌿</div>
          <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Đảo Thân</p>
          <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.8rem,5vw,2.4rem)", fontWeight: 800, marginBottom: "1rem" }}>Nhịp cơ thể</h1>
          <p style={{ color: "#475569", fontSize: "16px", lineHeight: 1.75, marginBottom: "1.75rem" }}>
            12 câu về giấc nghỉ, sức lực và cách bạn lắng nghe cơ thể trong 7 ngày qua. Bạn sẽ thấy nhịp cơ thể tuần này của mình, chiều nào đang rõ, chiều nào cần để ý, và một vài việc nhỏ để thử. Đây là điểm khởi đầu để tự quan sát, không phải đánh giá sức khỏe.
          </p>
        </div>
        <div style={{ background: "white", border: "1px solid #E7E2D6", borderRadius: "16px", padding: "1.25rem 1.4rem", marginBottom: "1.75rem" }}>
          <h2 style={{ color: "#192B43", fontFamily: FONT, fontSize: "15px", fontWeight: 700, marginBottom: "0.75rem" }}>Để câu trả lời phản ánh bạn rõ hơn:</h2>
          {TIPS.map((t) => (
            <div key={t} style={{ display: "flex", gap: "10px", marginBottom: "8px" }}>
              <span aria-hidden style={{ color: "#B99A61", flexShrink: 0 }}>✓</span>
              <span style={{ color: "#64748B", fontSize: "14px", lineHeight: 1.6 }}>{t}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <button type="button" className="m03-btn" onClick={onStart}
            style={{ background: "linear-gradient(135deg,#D2B67F,#B99A61)", color: "#192B43", border: "none", borderRadius: "999px", padding: "16px 40px", fontSize: "16px", fontWeight: 700, cursor: "pointer", fontFamily: FONT, marginBottom: "0.75rem" }}>
            Bắt đầu →
          </button>
          <p style={{ color: "#64748B", fontSize: "12px" }}>Miễn phí hoàn toàn · Không cần tài khoản · Kết quả ngay lập tức</p>
        </div>
      </div>
    </div>
  );
}

function Submitting() {
  return (
    <div role="status" style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", textAlign: "center" }}>
      <div aria-hidden style={{ fontSize: "3rem", marginBottom: "1.25rem", animation: "m03pulse 1.6s ease-in-out infinite" }}>🌿</div>
      <h2 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.4rem", fontWeight: 800, marginBottom: "0.5rem" }}>Đang tổng hợp câu trả lời của bạn...</h2>
      <p style={{ color: "#64748B", fontSize: "15px", maxWidth: "420px" }}>Mình đang gom 12 câu trả lời để vẽ nhịp cơ thể tuần này của bạn.</p>
      <style>{`@keyframes m03pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.75;transform:scale(.94)}}@media (prefers-reduced-motion: reduce){[aria-hidden]{animation:none!important}}`}</style>
    </div>
  );
}
