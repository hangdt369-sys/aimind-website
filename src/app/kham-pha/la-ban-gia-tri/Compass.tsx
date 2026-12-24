"use client";

import { useVeDauCau } from "@/lib/use-ve-dau-cau";
import { HINH_BAI } from "@/data/hinh-bai";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { M05_MIN_CARDS, M05_STEP1_HINT, m05ConThieu,
  M05_ID, M05_VERSION, M05_CARDS, M05_MAX_PRIORITIES, M05_MAX_CUSTOM, M05_MAX_CUSTOM_LEN, M05_MAX_REFLECTION_LEN,
  M05_STEP1_QUESTION, M05_STEP2_QUESTION, M05_REFLECTION_QUESTIONS,
  normalizeCustom, normalizeReflection, orderSelected, priorityOptions,
  type M05Result, type M05Step1Status, type M05PriorityStatus,
} from "@/data/modules/m05";
import { track } from "@/lib/track";
import Intro from "@/components/kham-pha/Intro";
import Submitting from "@/components/kham-pha/Submitting";

const DRAFT_KEY = "aimind_m05_draft";
const RESULT_KEY = "aimind_m05_result";
const FONT = "'Be Vietnam Pro', sans-serif";

type Step = 1 | 2 | 3;
type Draft = {
  version: string; sessionId: string; startedAt: string; step: Step; entryContext: "web" | "universe";
  selected: string[]; custom: string[]; step1Status: M05Step1Status | null;
  priorities: string[]; priorityStatus: M05PriorityStatus | null; reflections: [string, string];
};

function newId(): string {
  try { if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID(); } catch {}
  return `s-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function readDraft(): Draft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw) as Draft;
    if (d.version !== M05_VERSION || typeof d.sessionId !== "string" || ![1, 2, 3].includes(d.step)) return null;
    const ids = new Set(M05_CARDS.map((c) => c.id));
    return {
      ...d,
      selected: Array.isArray(d.selected) ? d.selected.filter((id) => ids.has(id)) : [],
      custom: Array.isArray(d.custom) ? d.custom.filter((v) => typeof v === "string" && v).slice(0, M05_MAX_CUSTOM) : [],
      priorities: Array.isArray(d.priorities) ? d.priorities.slice(0, M05_MAX_PRIORITIES) : [],
      reflections: Array.isArray(d.reflections) && d.reflections.length === 2 ? [String(d.reflections[0] ?? ""), String(d.reflections[1] ?? "")] : ["", ""],
    };
  } catch {
    return null;
  }
}

export default function Compass() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [restored, setRestored] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [startedAt, setStartedAt] = useState("");
  const [entryContext, setEntryContext] = useState<"web" | "universe">("web");
  const [stage, setStage] = useState<"intro" | "quiz" | "submitting">("intro");
  const [step, setStep] = useState<Step>(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [custom, setCustom] = useState<string[]>([]);
  const [customInput, setCustomInput] = useState("");
  const [step1Status, setStep1Status] = useState<M05Step1Status | null>(null);
  const [priorities, setPriorities] = useState<string[]>([]);
  const [priorityStatus, setPriorityStatus] = useState<M05PriorityStatus | null>(null);
  const [limitNote, setLimitNote] = useState(false);
  const [reflections, setReflections] = useState<[string, string]>(["", ""]);

  useEffect(() => {
    let ctx: "web" | "universe" = "web";
    try { if (new URLSearchParams(window.location.search).get("from") === "universe") ctx = "universe"; } catch {}
    const d = readDraft();
    if (d) {
      setSessionId(d.sessionId); setStartedAt(d.startedAt); setStep(d.step);
      setEntryContext(d.entryContext === "universe" ? "universe" : ctx);
      setSelected(d.selected); setCustom(d.custom); setStep1Status(d.step1Status);
      setPriorities(d.priorities); setPriorityStatus(d.priorityStatus); setReflections(d.reflections);
      setRestored(d.selected.length + d.custom.length > 0 || d.step > 1);
      if (d.selected.length + d.custom.length > 0 || d.step > 1) setStage("quiz");
    } else {
      setEntryContext(ctx); setSessionId(newId()); setStartedAt(new Date().toISOString());
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !sessionId) return;
    const d: Draft = { version: M05_VERSION, sessionId, startedAt, step, entryContext, selected, custom, step1Status, priorities, priorityStatus, reflections };
    try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify(d)); } catch {}
  }, [ready, sessionId, startedAt, step, entryContext, selected, custom, step1Status, priorities, priorityStatus, reflections]);

  const hasChoice = selected.length + custom.length > 0;
  const duThe = selected.length >= M05_MIN_CARDS;

  function started() {
    if (!hasChoice && step1Status === null) track("m05_start");
  }

  function toggleCard(id: string) {
    started();
    setStep1Status("selected");
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function addCustom() {
    const v = normalizeCustom(customInput);
    if (!v || custom.length >= M05_MAX_CUSTOM || custom.includes(v)) return;
    started();
    setStep1Status("selected");
    setCustom((prev) => [...prev, v]);
    setCustomInput("");
  }

  function removeCustom(i: number) {
    setCustom((prev) => prev.filter((_, j) => j !== i));
    // Chỉ số thẻ riêng thay đổi nên bỏ các ưu tiên là thẻ riêng để tránh trỏ sai.
    setPriorities((prev) => prev.filter((k) => !k.startsWith("custom:")));
  }

  function chooseStep1Alt(s: "unsure" | "skipped") {
    started();
    setSelected([]); setCustom([]); setStep1Status(s); setPriorities([]); setPriorityStatus(null);
  }

  function goStep2() {
    if (step1Status === null) return;
    if (step1Status === "selected" && !duThe) return;
    // Bỏ các ưu tiên không còn nằm trong danh sách đã chọn.
    const allowed = new Set(priorityOptions(selected, custom).map((o) => o.key));
    setPriorities((prev) => prev.filter((k) => allowed.has(k)));
    setLimitNote(false);
    setStep(step1Status === "selected" ? 2 : 3);
  }

  function togglePriority(key: string) {
    setPriorityStatus("set");
    if (priorities.includes(key)) { setLimitNote(false); setPriorities(priorities.filter((k) => k !== key)); return; }
    if (priorities.length >= M05_MAX_PRIORITIES) { setLimitNote(true); return; }
    setPriorities([...priorities, key]);
  }

  function chooseStep2Alt(s: "undetermined" | "skipped") {
    setPriorities([]); setPriorityStatus(s); setLimitNote(false);
  }

  function finish() {
    const opts = priorityOptions(selected, custom).map((o) => o.key);
    const pStatus: M05PriorityStatus =
      step1Status !== "selected" ? "skipped" : priorityStatus === "set" && priorities.length > 0 ? "set" : priorityStatus === "undetermined" ? "undetermined" : priorityStatus === "skipped" ? "skipped" : "undetermined";
    const result: M05Result = {
      moduleId: M05_ID, version: M05_VERSION, sessionId, startedAt, completedAt: new Date().toISOString(), entryContext,
      step1Status: step1Status ?? "skipped",
      selected_ids: step1Status === "selected" ? orderSelected(selected) : [],
      custom_values: step1Status === "selected" ? custom : [],
      priorityStatus: pStatus,
      // Thứ tự ưu tiên theo thứ tự thẻ, không theo thứ tự bấm: không có hạng nhất, hạng nhì.
      priority_ids: pStatus === "set" ? opts.filter((k) => priorities.includes(k)) : null,
      reflections: [normalizeReflection(reflections[0]), normalizeReflection(reflections[1])],
    };
    try {
      sessionStorage.setItem(RESULT_KEY, JSON.stringify(result));
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {}
    track("m05_complete");
    setStage("submitting");
    window.setTimeout(() => router.push("/kham-pha/la-ban-gia-tri/ket-qua"), 1400);
  }

  function restart() {
    try { sessionStorage.removeItem(DRAFT_KEY); } catch {}
    setSelected([]); setCustom([]); setStep1Status(null); setPriorities([]); setPriorityStatus(null);
    setReflections(["", ""]); setStep(1); setRestored(false); setSessionId(newId()); setStartedAt(new Date().toISOString());
  }

  const exitHref = entryContext === "universe" ? "/vu-tru" : "/kham-pha";
  const exitLabel = entryContext === "universe" ? "← Về vũ trụ" : "← Tất cả bài khám phá";
  const totalSteps = step1Status === "selected" || step1Status === null ? 3 : 2;
  const stepNo = step === 3 && totalSteps === 2 ? 2 : step;
  const canNext1 = step1Status !== null && (step1Status !== "selected" || duThe);
  const canNext2 = priorityStatus !== null && (priorityStatus !== "set" || priorities.length > 0);

  useVeDauCau(stage === "quiz" ? String(step) : null);

  if (!ready) return <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAF9F6" }} />;
  if (stage === "intro") return (
    <Intro icon="🧭" island="Đảo Trí" title="La bàn giá trị" bai="M05" image={HINH_BAI.M05?.src} imageAlt={HINH_BAI.M05?.alt} onStart={() => setStage("quiz")} exitHref={exitHref} exitLabel={exitLabel}
      tips={["Chọn theo điều quan trọng với bạn lúc này, không phải điều người khác mong", "Không thẻ nào tốt hơn thẻ nào", "Có thể tự thêm thẻ riêng nếu chưa thấy điều mình cần", "Khoảng 3–5 phút"]}
      description="Chọn những thẻ giá trị quan trọng với bạn lúc này, rồi chọn tối đa 3 điều muốn ưu tiên. Bạn sẽ thấy la bàn của mình đang chỉ về hướng nào, và vài việc nhỏ để sống gần hơn với điều mình chọn." />
  );
  if (stage === "submitting") return <Submitting icon="🧭" text="Mình đang đặt các thẻ bạn chọn lên la bàn." />;

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", backgroundColor: "#FAF9F6", padding: "2rem 1rem 4rem" }}>
      <style>{`
        .m05-in{animation:m05in .3s ease}
        @keyframes m05in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion: reduce){.m05-in{animation:none}}
        .m05-btn:focus-visible{outline:3px solid #B99A61;outline-offset:2px}
      `}</style>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <a href={exitHref} style={{ color: "#64748B", fontSize: "14px", textDecoration: "none" }}>{exitLabel}</a>

        <header style={{ margin: "1.25rem 0 1.25rem" }}>
          <p style={eyebrow}>Đảo Trí · La bàn giá trị</p>
          <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.4rem,4vw,1.8rem)", fontWeight: 800, lineHeight: 1.3, marginBottom: "0.5rem" }}>
            Điều gì đang dẫn hướng bạn lúc này
          </h1>
          <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.7 }}>
            10 thẻ và 2 câu hỏi tùy chọn, khoảng 3–5 phút (ước tính), không cần tài khoản. Không có lựa chọn đúng hay sai, và không thẻ nào tốt hơn thẻ nào.
          </p>
        </header>

        {restored && (
          <div role="status" style={{ background: "#F1EBDD", border: "1px solid #E7E2D6", borderRadius: "12px", padding: "10px 14px", fontSize: "13px", color: "#192B43", marginBottom: "1rem", display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
            <span>Mình đã giữ lại phần bạn đang làm dở trong phiên này.</span>
            <button className="m05-btn" onClick={restart} style={{ background: "none", border: "none", color: "#192B43", textDecoration: "underline", cursor: "pointer", fontSize: "13px", padding: 0 }}>Làm lại từ đầu</button>
          </div>
        )}

        <p data-dau-cau style={{ fontSize: "13px", color: "#64748B", marginBottom: "10px" }}>Bước {stepNo}/{totalSteps}</p>

        <div data-clarity-mask="true">
          {step === 1 && (
            <section className="m05-in" aria-labelledby="m05-s1">
              <h2 id="m05-s1" style={qStyle}>{M05_STEP1_QUESTION}</h2>
              <p style={hint}>{M05_STEP1_HINT}</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: "10px" }}>
                {M05_CARDS.map((c) => {
                  const sel = selected.includes(c.id);
                  return (
                    <button key={c.id} type="button" className="m05-btn" aria-pressed={sel} onClick={() => toggleCard(c.id)} style={cardStyle(sel)}>
                      <span style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: FONT, fontWeight: 700, fontSize: "15px", color: "#192B43", marginBottom: "4px" }}>
                        <span aria-hidden style={check(sel)}>{sel ? "✓" : ""}</span>{c.name}
                      </span>
                      <span style={{ fontSize: "14px", lineHeight: 1.55, color: "#475569" }}>{c.text}</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ marginTop: "1rem", background: "white", border: "1px dashed #CBD5E1", borderRadius: "14px", padding: "14px" }}>
                <label htmlFor="m05-custom" style={{ display: "block", fontSize: "14px", fontWeight: 600, color: "#192B43", marginBottom: "8px" }}>Thêm một điều của riêng bạn (tùy chọn)</label>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <input id="m05-custom" value={customInput} maxLength={M05_MAX_CUSTOM_LEN} onChange={(e) => setCustomInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustom(); } }}
                    placeholder="Ví dụ: Sự tĩnh lặng" disabled={custom.length >= M05_MAX_CUSTOM}
                    style={{ flex: "1 1 200px", padding: "11px 14px", borderRadius: "10px", border: "1px solid #E7E2D6", fontSize: "15px", background: "#FAF9F6", color: "#192B43" }} />
                  <button type="button" className="m05-btn" onClick={addCustom} disabled={!normalizeCustom(customInput) || custom.length >= M05_MAX_CUSTOM} style={smallBtn}>Thêm</button>
                </div>
                {custom.length > 0 && (
                  <ul style={{ listStyle: "none", padding: 0, margin: "10px 0 0", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {custom.map((v, i) => (
                      <li key={v} style={{ background: "#F1EBDD", borderRadius: "999px", padding: "6px 8px 6px 14px", fontSize: "14px", color: "#192B43", display: "flex", alignItems: "center", gap: "6px" }}>
                        {v}
                        <button type="button" className="m05-btn" aria-label={`Bỏ ${v}`} onClick={() => removeCustom(i)} style={{ background: "none", border: "none", cursor: "pointer", color: "#64748B", fontSize: "16px", lineHeight: 1 }}>×</button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {step1Status === "selected" && !duThe && (
                <p role="status" style={{ ...hint, marginTop: "1rem", color: "#7A5B1E" }}>{m05ConThieu(M05_MIN_CARDS - selected.length)}</p>
              )}
              <div style={altRow}>
                <button type="button" className="m05-btn" aria-pressed={step1Status === "unsure"} onClick={() => chooseStep1Alt("unsure")} style={altBtn(step1Status === "unsure")}>Mình chưa chắc</button>
                <button type="button" className="m05-btn" aria-pressed={step1Status === "skipped"} onClick={() => chooseStep1Alt("skipped")} style={altBtn(step1Status === "skipped")}>Bỏ qua bước này</button>
              </div>
            </section>
          )}

          {step === 2 && (
            <section className="m05-in" aria-labelledby="m05-s2">
              <h2 id="m05-s2" style={qStyle}>{M05_STEP2_QUESTION}</h2>
              <p style={hint}>Chọn tối đa {M05_MAX_PRIORITIES} điều từ những gì bạn vừa chọn. Ít hơn cũng được, và các điều bạn chọn ngang hàng nhau.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {priorityOptions(selected, custom).map((o) => {
                  const sel = priorities.includes(o.key);
                  return (
                    <button key={o.key} type="button" className="m05-btn" aria-pressed={sel} onClick={() => togglePriority(o.key)} style={chipStyle(sel)}>
                      <span aria-hidden style={check(sel)}>{sel ? "✓" : ""}</span>{o.label}
                    </button>
                  );
                })}
              </div>
              {limitNote && (
                <p role="status" style={{ marginTop: "12px", background: "#F1EBDD", borderRadius: "10px", padding: "10px 14px", fontSize: "14px", color: "#192B43", lineHeight: 1.6 }}>
                  Giới hạn {M05_MAX_PRIORITIES} điều chỉ để giúp bạn cân nhắc, không phải thang đo. Những điều bạn đã chọn ở bước trước vẫn được giữ nguyên. Muốn đổi, bạn bỏ chọn một điều rồi chọn điều khác.
                </p>
              )}
              <div style={altRow}>
                <button type="button" className="m05-btn" aria-pressed={priorityStatus === "undetermined"} onClick={() => chooseStep2Alt("undetermined")} style={altBtn(priorityStatus === "undetermined")}>Chưa xác định được</button>
                <button type="button" className="m05-btn" aria-pressed={priorityStatus === "skipped"} onClick={() => chooseStep2Alt("skipped")} style={altBtn(priorityStatus === "skipped")}>Bỏ qua bước này</button>
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="m05-in" aria-label="Hai câu hỏi tùy chọn">
              <h2 style={qStyle}>Hai câu hỏi để viết, nếu bạn muốn</h2>
              <p style={hint}>Không bắt buộc. Bạn có thể để trống và xem kết quả ngay. Điều bạn viết chỉ nằm trong trình duyệt của bạn, không được gửi đi đâu.</p>
              {M05_REFLECTION_QUESTIONS.map((q, i) => (
                <div key={q} style={{ marginBottom: "1rem" }}>
                  <label htmlFor={`m05-r${i}`} style={{ display: "block", color: "#192B43", fontSize: "15px", fontWeight: 600, lineHeight: 1.6, marginBottom: "8px" }}>{q}</label>
                  <textarea id={`m05-r${i}`} rows={4} maxLength={M05_MAX_REFLECTION_LEN} value={reflections[i]}
                    onChange={(e) => setReflections((prev) => (i === 0 ? [e.target.value, prev[1]] : [prev[0], e.target.value]))}
                    style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: "12px", border: "1px solid #E7E2D6", fontSize: "15px", lineHeight: 1.6, background: "white", color: "#192B43", fontFamily: "inherit", resize: "vertical" }} />
                </div>
              ))}
            </section>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1.25rem", gap: "12px" }}>
          <button type="button" className="m05-btn" disabled={step === 1}
            onClick={() => setStep(step === 3 && step1Status !== "selected" ? 1 : ((step - 1) as Step))}
            style={{ background: "none", border: "1px solid #CBD5E1", color: step === 1 ? "#CBD5E1" : "#192B43", borderRadius: "999px", padding: "12px 22px", fontSize: "14px", cursor: step === 1 ? "default" : "pointer", fontFamily: FONT }}>← Quay lại</button>
          {step === 1 && <button type="button" className="m05-btn" onClick={goStep2} disabled={!canNext1} style={nextBtn(canNext1)}>Tiếp theo →</button>}
          {step === 2 && <button type="button" className="m05-btn" onClick={() => setStep(3)} disabled={!canNext2} style={nextBtn(canNext2)}>Tiếp theo →</button>}
          {step === 3 && <button type="button" className="m05-btn" onClick={finish} style={nextBtn(true)}>Xem kết quả</button>}
        </div>

        <p style={{ color: "#94A3B8", fontSize: "12px", lineHeight: 1.6, marginTop: "1.5rem" }}>
          Lựa chọn của bạn chỉ được giữ tạm trong trình duyệt ở phiên này và không được gửi đi đâu. Đây là công cụ tự phản tư thử nghiệm, không phải thang đo hay đánh giá con người.
        </p>
      </div>
    </div>
  );
}

const eyebrow: React.CSSProperties = { color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" };
const qStyle: React.CSSProperties = { color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.05rem,2.6vw,1.2rem)", fontWeight: 700, lineHeight: 1.55, marginBottom: "0.4rem" };
const hint: React.CSSProperties = { color: "#64748B", fontSize: "14px", lineHeight: 1.6, marginBottom: "1rem" };
const altRow: React.CSSProperties = { display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "14px", paddingTop: "14px", borderTop: "1px dashed #E7E2D6" };
const smallBtn: React.CSSProperties = { background: "#192B43", color: "white", border: "none", borderRadius: "10px", padding: "11px 18px", fontSize: "14px", fontWeight: 600, cursor: "pointer", fontFamily: FONT };

function cardStyle(sel: boolean): React.CSSProperties {
  return {
    textAlign: "left", padding: "14px 16px", borderRadius: "14px", cursor: "pointer", minHeight: "48px",
    border: sel ? "2px solid #192B43" : "2px solid #E7E2D6", background: sel ? "#F1EBDD" : "white",
    display: "flex", flexDirection: "column", fontFamily: "'Inter', sans-serif",
  };
}
function chipStyle(sel: boolean): React.CSSProperties {
  return {
    display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 16px", borderRadius: "999px", cursor: "pointer", minHeight: "48px",
    border: sel ? "2px solid #192B43" : "2px solid #E7E2D6", background: sel ? "#F1EBDD" : "white",
    color: "#192B43", fontSize: "15px", fontWeight: sel ? 700 : 500, fontFamily: FONT,
  };
}
function check(sel: boolean): React.CSSProperties {
  return {
    width: "20px", height: "20px", borderRadius: "6px", flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center",
    border: sel ? "none" : "2px solid #CBD5E1", background: sel ? "#192B43" : "white", color: "white", fontSize: "13px", boxSizing: "border-box",
  };
}
function altBtn(sel: boolean): React.CSSProperties {
  return {
    padding: "10px 16px", borderRadius: "999px", cursor: "pointer", fontSize: "13px", minHeight: "44px",
    border: sel ? "2px solid #192B43" : "1px solid #CBD5E1", background: sel ? "#F1EBDD" : "white", color: sel ? "#192B43" : "#64748B",
  };
}
function nextBtn(on: boolean): React.CSSProperties {
  return {
    background: on ? "linear-gradient(135deg,#D2B67F,#B99A61)" : "#E7E2D6", color: on ? "#192B43" : "#94A3B8", border: "none",
    borderRadius: "999px", padding: "12px 28px", fontSize: "15px", fontWeight: 700, cursor: on ? "pointer" : "default", fontFamily: FONT,
  };
}
