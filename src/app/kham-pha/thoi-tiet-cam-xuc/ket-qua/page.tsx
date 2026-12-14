"use client";

import { useEffect, useState } from "react";
import {
  M02_DIMENSIONS, M02_DRAFT_KEY, M02_RESULT_KEY,
  computeOutcome, decodeResponses, encodeResponses, pickTold, validateResult,
} from "@/data/modules/m02";
import { M02_CARE_NOTE, M02_PROFILES, M02_RESULT_TEXT as T, M02_SAME_LEVEL_NOTE, dimensionValue } from "@/data/modules/m02-profiles";
import { postcardNotice } from "@/data/modules/m02-postcard";
import EmotionCheckin from "@/components/shared/EmotionCheckin";
import { getStoredTestResult } from "@/lib/utils";
import { track } from "@/lib/track";

const FONT = "'Be Vietnam Pro', sans-serif";
const SERIF = "'Noto Serif', Georgia, serif";
const TEST_PATH = "/kham-pha/thoi-tiet-cam-xuc";
const FEEDBACK_KEY = "aimind_m02_phan_hoi";

function readStoredCode(): string | null {
  for (const store of ["localStorage", "sessionStorage"] as const) {
    try {
      const raw = window[store].getItem(M02_RESULT_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (validateResult(parsed)) return encodeResponses(parsed.responses);
    } catch {}
  }
  return null;
}

/** Đã làm Bản đồ nội tâm trên máy này chưa (chỉ cần biết có kết quả, không đọc nội dung). */
function hasDoneM01(): boolean {
  const r = getStoredTestResult<{ dominant?: unknown; completedAt?: unknown; answeredAt?: unknown }>();
  return Boolean(r && typeof r.dominant === "string");
}

export default function ResultPage() {
  const [state, setState] = useState<"loading" | "empty" | "ok">("loading");
  const [code, setCode] = useState("");
  const [fromLink, setFromLink] = useState(false);
  const [doneM01, setDoneM01] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [postcardMsg, setPostcardMsg] = useState("");

  useEffect(() => {
    let c: string | null = null;
    try {
      const q = new URLSearchParams(window.location.search).get("r");
      if (q && decodeResponses(q)) { c = q; setFromLink(true); }
    } catch {}
    if (!c) c = readStoredCode();
    setDoneM01(hasDoneM01());
    if (c) {
      setCode(c);
      try { setFeedback((JSON.parse(localStorage.getItem(FEEDBACK_KEY) || "{}") as Record<string, string>)[c] ?? ""); } catch {}
      setState("ok");
      track("m02_result_view");
    } else {
      setState("empty");
    }
  }, []);

  const responses = code ? decodeResponses(code) : null;
  const outcome = responses ? computeOutcome(responses) : null;
  const profile = outcome?.profile ? M02_PROFILES[outcome.profile] : null;

  // Mời nhận kết quả qua email một lần cho mỗi kết quả, khi người đọc đã kéo gần cuối trang (như Bản đồ nội tâm).
  useEffect(() => {
    if (!code || fromLink || !profile) return;
    const promptKey = "aimind_m02_email_prompted";
    try { if (sessionStorage.getItem(promptKey) === code) return; } catch {}
    let done = false;
    const open = () => {
      if (done) return;
      done = true;
      try { sessionStorage.setItem(promptKey, code); } catch {}
      setShowEmail(true);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.85) open();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [code, fromLink, profile]);

  function again() {
    try {
      localStorage.removeItem(M02_RESULT_KEY);
      sessionStorage.removeItem(M02_RESULT_KEY);
      sessionStorage.removeItem(M02_DRAFT_KEY);
    } catch {}
    window.location.href = TEST_PATH;
  }

  function answerFeedback(k: string) {
    setFeedback(k);
    try {
      const all = JSON.parse(localStorage.getItem(FEEDBACK_KEY) || "{}") as Record<string, string>;
      all[code] = k;
      localStorage.setItem(FEEDBACK_KEY, JSON.stringify(all));
    } catch {}
    track("m02_feedback");
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${TEST_PATH}/ket-qua?r=${code}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {}
  }

  async function submitEmail(e: React.FormEvent) {
    e.preventDefault();
    const v = email.trim();
    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(v)) { setEmailError("Vui lòng nhập email hợp lệ"); return; }
    setEmailError(""); setSending(true);
    const controller = new AbortController();
    const t = window.setTimeout(() => controller.abort(), 20_000);
    try {
      const res = await fetch("/api/ket-qua-email", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: v, module: "M02", code }), signal: controller.signal,
      });
      if (res.status === 429) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setEmailError(data?.error ?? "Bạn gửi hơi nhiều, vui lòng thử lại sau ít phút.");
        return;
      }
      if (!res.ok) throw new Error();
      const data = (await res.json().catch(() => ({}))) as { tonight?: boolean; postcard?: boolean };
      setPostcardMsg(data.postcard ? postcardNotice(data.tonight !== false) : "");
      setSent(true);
      track("m02_email_submitted");
    } catch {
      setEmailError("Chưa thể gửi email. Vui lòng thử lại sau.");
    } finally {
      window.clearTimeout(t); setSending(false);
    }
  }

  if (state === "loading") return <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAF9F6" }} />;

  if (!responses || !outcome) {
    return (
      <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAF9F6", padding: "2.5rem 1rem 4rem" }}>
        <div style={{ maxWidth: "560px", margin: "0 auto", textAlign: "center" }}>
          <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.75rem" }}>Chưa có câu trả lời để hiển thị</h1>
          <p style={{ color: "#475569", lineHeight: 1.7, marginBottom: "1.5rem" }}>Có thể bạn đang mở trang này trên máy khác. Nếu đã nhận kết quả qua email, hãy mở link trong thư. Hoặc làm lại, chỉ mất khoảng 3 phút.</p>
          <a href={TEST_PATH} style={btnGold}>Làm Thời tiết cảm xúc</a>
        </div>
      </div>
    );
  }

  const told = pickTold(responses);

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAF9F6" }}>
      <style>{`.kp-btn:focus-visible{outline:3px solid #B99A61;outline-offset:2px}`}</style>

      {/* (1) Tên, hình, câu để nhớ */}
      <section style={{ background: "linear-gradient(160deg,#192B43 0%,#22384F 100%)", padding: "2.5rem 1.25rem 3rem", textAlign: "center" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={T.heroImage} alt={T.heroImageAlt} width={1200} height={800}
            style={{ display: "block", width: "100%", maxWidth: "520px", height: "auto", margin: "0 auto 1.5rem", borderRadius: "16px", background: "#22384F" }} />
          <p style={{ color: "#D8C59A", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>{T.heroLabel}</p>
          <h1 style={{ color: "white", fontFamily: FONT, fontSize: "clamp(1.8rem,5vw,2.6rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: "0.9rem" }}>
            {profile ? profile.name : T.notEnoughTitle}
          </h1>
          <p style={{ color: "#E2E8F0", fontFamily: SERIF, fontSize: "1.1rem", fontStyle: "italic", lineHeight: 1.7, margin: 0 }}>
            {profile ? `“${profile.remember}”` : T.notEnoughBody}
          </p>
          {outcome.sameLevelEverywhere && (
            <p style={{ color: "#CBD5E1", fontSize: "14px", lineHeight: 1.7, margin: "1rem auto 0", maxWidth: "520px" }}>{M02_SAME_LEVEL_NOTE}</p>
          )}
          <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: 1.7, marginTop: "1.25rem", marginBottom: 0 }}>{T.disclaimer}</p>
        </div>
      </section>

      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "2rem 1.25rem 4rem", display: "grid", gap: "1.1rem" }}>
        {/* (2) Bạn đã kể */}
        {told.length > 0 && (
          <section style={card}>
            <h2 style={h2}>{T.toldTitle}</h2>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "10px" }}>
              {told.map((t) => (
                <li key={t.itemId} style={{ color: "#1F3550", fontFamily: SERIF, fontSize: "16px", lineHeight: 1.7, borderLeft: "3px solid #E7DCC3", paddingLeft: "12px" }}>{t.text}</li>
              ))}
            </ul>
          </section>
        )}

        {/* (3) Bốn chiều, mỗi chiều một dòng chữ */}
        <section style={card}>
          <h2 style={h2}>{T.dimensionsTitle}</h2>
          <div style={{ display: "grid", gap: "10px" }}>
            {outcome.dimensions.map((d) => {
              const meta = M02_DIMENSIONS.find((x) => x.key === d.key)!;
              return (
                <div key={d.key}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "15px", marginBottom: "4px" }}>
                    <strong style={{ color: "#192B43" }}>{d.label}</strong>
                    <span style={{ color: "#192B43", fontWeight: 700 }}>{dimensionValue(d.percent)}</span>
                  </div>
                  <div role="img" aria-label={`${d.label}: ${dimensionValue(d.percent)}`} style={{ height: "8px", background: "#EFEBE2", borderRadius: "999px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${d.percent ?? 0}%`, background: "linear-gradient(90deg,#192B43,#B99A61)", borderRadius: "999px" }} />
                  </div>
                  <p style={{ color: "#64748B", fontSize: "13px", margin: "4px 0 0" }}>{meta.hint.charAt(0).toUpperCase() + meta.hint.slice(1)}</p>
                </div>
              );
            })}
          </div>
        </section>

        {profile && (
          <>
            {/* (4) Điểm sáng */}
            <section style={card}>
              <h2 style={h2}>{T.highlightTitle}</h2>
              <p style={pBody}>{profile.highlight}</p>
            </section>

            {/* (5) Điều có thể bạn chưa để ý */}
            <section style={card}>
              <h2 style={h2}>{T.unnoticedTitle}</h2>
              <p style={{ ...pBody, marginBottom: "1rem" }}>{profile.unnoticed}</p>
              <p style={{ color: "#475569", fontSize: "14px", margin: "0 0 8px" }}>{T.feedbackQuestion}</p>
              <div role="group" aria-label={T.feedbackQuestion} style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {T.feedbackOptions.map((o) => (
                  <button key={o.key} type="button" className="kp-btn" aria-pressed={feedback === o.key} onClick={() => answerFeedback(o.key)} style={chip(feedback === o.key)}>{o.label}</button>
                ))}
              </div>
              {feedback && <p role="status" style={{ color: "#64748B", fontSize: "13px", margin: "8px 0 0" }}>{T.feedbackThanks}</p>}
            </section>

            {/* (6) Cái giá đi kèm */}
            <section style={card}>
              <h2 style={h2}>{T.costTitle}</h2>
              <p style={pBody}>{profile.cost}</p>
            </section>

            {/* (7) Một việc thử 7 ngày */}
            <section style={{ ...card, background: "#F1EBDD", borderColor: "#E7DCC3" }}>
              <h2 style={h2}>{T.tryTitle}</h2>
              <p style={{ ...pBody, fontFamily: SERIF }}>{profile.tryWeek}</p>
            </section>
          </>
        )}

        <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.7, margin: "0.25rem 0", textAlign: "center" }}>{M02_CARE_NOTE}</p>

        {/* (8) Bài tiếp: một lời mời chính */}
        {!profile ? (
          <section style={{ ...card, textAlign: "center" }}>
            <button type="button" className="kp-btn" onClick={again} style={{ ...btnGold, cursor: "pointer" }}>{T.again}</button>
          </section>
        ) : doneM01 ? (
          <div id="cam-xuc-hom-nay"><EmotionCheckin /></div>
        ) : (
          <section style={{ ...card, background: "linear-gradient(135deg,#192B43 0%,#22384F 100%)", border: "none" }}>
            <h2 style={{ ...h2, color: "white" }}>{T.nextM01.title}</h2>
            <p style={{ color: "#CBD5E1", fontSize: "15px", lineHeight: 1.7, margin: "0 0 1rem" }}>{T.nextM01.body}</p>
            <a href={T.nextM01.href} className="kp-btn" style={btnGold}>{T.nextM01.button}</a>
          </section>
        )}

        {/* Giữ kết quả: chỉ là liên kết chữ, không cạnh tranh với lời mời chính */}
        <div style={{ textAlign: "center", fontSize: "14px", color: "#64748B", lineHeight: 1.9 }}>
          <p style={{ margin: "0 0 4px" }}>{T.keepNote}</p>
          {profile && <><button type="button" className="kp-btn" onClick={() => { setShowEmail(true); setSent(false); }} style={linkBtn}>Nhận kết quả qua email</button>{" · "}</>}
          <button type="button" className="kp-btn" onClick={copyLink} style={linkBtn}>{copied ? T.copied : T.copyLink}</button>
          {profile && <>{" · "}<button type="button" className="kp-btn" onClick={again} style={linkBtn}>{T.again}</button></>}
        </div>
      </div>

      {/* (9) Popup nhận kết quả qua email; bưu thiếp 20:00 gửi kèm (quyết định 11/12) */}
      {showEmail && profile && (
        <div role="dialog" aria-labelledby="m02-email-title" style={{ position: "fixed", bottom: "1.5rem", left: "1.25rem", right: "1.25rem", maxWidth: "420px", margin: "0 auto", background: "white", borderRadius: "16px", padding: "1.5rem", boxShadow: "0 8px 40px rgba(28,26,62,0.2)", border: "1px solid #E7E2D6", zIndex: 100 }}>
          <button type="button" aria-label="Đóng" onClick={() => setShowEmail(false)} style={{ position: "absolute", top: "10px", right: "12px", background: "none", border: "none", color: "#94A3B8", cursor: "pointer", fontSize: "20px", lineHeight: 1 }}>×</button>
          {sent ? (
            <>
              <h3 id="m02-email-title" style={{ color: "#192B43", fontFamily: FONT, fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>Đã gửi</h3>
              <p style={{ color: "#64748B", fontSize: "13px", lineHeight: 1.6, margin: 0 }}>Kết quả và link mở lại sẽ đến trong vài phút. Nếu không thấy, hãy xem thư mục Quảng cáo hoặc Spam.</p>
              {postcardMsg && <p style={{ color: "#192B43", fontSize: "13px", lineHeight: 1.6, margin: "8px 0 0" }}>{postcardMsg}</p>}
            </>
          ) : (
            <>
              <h3 id="m02-email-title" style={{ color: "#192B43", fontFamily: FONT, fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>Giữ lại kết quả này?</h3>
              <p style={{ color: "#64748B", fontSize: "13px", lineHeight: 1.6, marginBottom: "1rem" }}>
                Nhập email để nhận kết quả “{profile.name}”, việc thử 7 ngày và link mở lại trên mọi thiết bị.
              </p>
              <form onSubmit={submitEmail} noValidate>
                <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email của bạn" aria-label="Email"
                  style={{ width: "100%", padding: "10px 14px", borderRadius: "10px", border: emailError ? "1px solid #E55A5A" : "1px solid #E7E2D6", fontSize: "15px", color: "#192B43", background: "#FAF9F6", marginBottom: emailError ? "4px" : "10px", boxSizing: "border-box" }} />
                {emailError && <p role="alert" style={{ color: "#C53030", fontSize: "12px", marginBottom: "8px" }}>{emailError}</p>}
                <button type="submit" disabled={sending} className="kp-btn" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "none", background: "linear-gradient(135deg,#22384F 0%,#192B43 100%)", color: "white", fontWeight: 700, fontSize: "14px", cursor: sending ? "default" : "pointer", fontFamily: FONT }}>
                  {sending ? "Đang gửi..." : "Gửi kết quả cho tôi"}
                </button>
              </form>
              <p style={{ color: "#64748B", fontSize: "11px", lineHeight: 1.6, marginTop: "10px", marginBottom: 0 }}>Chỉ dùng để gửi kết quả và một tấm bưu thiếp lúc 20:00. Không đưa vào danh sách nhận tin.</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

const card: React.CSSProperties = { background: "white", border: "1px solid #E7E2D6", borderRadius: "16px", padding: "1.25rem 1.4rem" };
const h2: React.CSSProperties = { color: "#192B43", fontFamily: FONT, fontSize: "1.1rem", fontWeight: 800, marginBottom: "0.7rem" };
const pBody: React.CSSProperties = { color: "#1F3550", fontSize: "16px", lineHeight: 1.8, margin: 0 };
const btnGold: React.CSSProperties = { display: "inline-block", background: "linear-gradient(135deg,#D2B67F,#B99A61)", color: "#192B43", padding: "13px 24px", borderRadius: "999px", fontSize: "15px", fontWeight: 700, textDecoration: "none", fontFamily: FONT, border: "none" };
const linkBtn: React.CSSProperties = { background: "none", border: "none", padding: 0, color: "#192B43", textDecoration: "underline", cursor: "pointer", fontSize: "14px", fontFamily: "inherit" };
function chip(on: boolean): React.CSSProperties {
  return { padding: "9px 16px", borderRadius: "999px", border: on ? "2px solid #192B43" : "2px solid #E7E2D6", background: on ? "#F1EBDD" : "white", color: "#192B43", fontSize: "14px", fontWeight: on ? 700 : 500, cursor: "pointer", fontFamily: FONT, minHeight: "44px" };
}
