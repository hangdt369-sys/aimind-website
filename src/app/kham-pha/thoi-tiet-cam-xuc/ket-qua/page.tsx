"use client";

import { useEffect, useState } from "react";
import {
  M02_DIMENSIONS, M02_DRAFT_KEY, M02_RESULT_KEY,
  computeAround, computeOutcome, decodeResponses, encodeResponses, tenSatBen, validateResult,
} from "@/data/modules/m02";
import { M02_AROUND_TEXT, M02_CARE_NOTE, M02_PROFILES, M02_RESULT_TEXT as T, M02_SAME_LEVEL_NOTE, dimensionValue } from "@/data/modules/m02-profiles";
import { cauSatBen } from "@/data/modules/sat-ben";
import { postcardNotice } from "@/data/modules/m02-postcard";
import KetQuaBonPhan from "@/components/kham-pha/KetQuaBonPhan";
import { docLanTruoc, ngayNgan } from "@/lib/kham-pha/lan-truoc";
import { getStoredTestResult } from "@/lib/utils";
import { track } from "@/lib/track";
import { luuManhGhepM02 } from "@/lib/kham-pha/luu-manh-ghep";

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
  // Mảnh ghép trên tiểu hành tinh chỉ mở khi kết quả được lưu trên máy này.
  const [onDevice, setOnDevice] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [postcardMsg, setPostcardMsg] = useState("");
  const [prevCode, setPrevCode] = useState<string | null>(null);
  const [prevDate, setPrevDate] = useState("");

  useEffect(() => {
    let c: string | null = null;
    try {
      const q = new URLSearchParams(window.location.search).get("r");
      if (q && decodeResponses(q)) { c = q; setFromLink(true); }
    } catch {}
    if (!c) {
      c = readStoredCode();
      // Lần trước trên máy này (chỉ khi mở từ máy, không phải từ link email).
      const prev = docLanTruoc<unknown>(M02_RESULT_KEY);
      if (c && validateResult(prev)) { setPrevCode(encodeResponses(prev.responses)); setPrevDate(ngayNgan(prev.completedAt)); }
    }
    setDoneM01(hasDoneM01());
    setOnDevice(!!readStoredCode());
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

  // Lưu tên kết quả cho mảnh ghép Cảm xúc trên tiểu hành tinh (chỉ khi kết quả này nằm trên máy này).
  useEffect(() => {
    if (code && profile && onDevice && readStoredCode() === code) luuManhGhepM02(code, profile.name);
  }, [code, profile, onDevice]);

  // Mời nhận bản diễn giải chi tiết qua email một lần cho mỗi kết quả.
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
    // Quy tắc chung mọi bài M (Hằng 14/12): popup mở khi cuộn gần cuối trang, một lần mỗi kết quả; nút ở cuối trang mở lại.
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
          <p style={{ color: "#475569", lineHeight: 1.7, marginBottom: "1.5rem" }}>Có thể bạn đang mở trang này trên máy khác. Nếu đã nhận kết quả qua email, hãy mở link trong thư. Hoặc làm lại, chỉ mất khoảng 4 phút.</p>
          <a href={TEST_PATH} style={btnGold}>Làm Thời tiết cảm xúc</a>
        </div>
      </div>
    );
  }

  const satBen = tenSatBen(responses);
  const around = computeAround(responses);
  const prevOutcome = prevCode ? computeOutcome(decodeResponses(prevCode)!) : null;
  const compareRows: { name: string; before: number; now: number; ends?: { lo: string; hi: string } }[] = prevOutcome
    ? outcome.dimensions.flatMap((d, i) => {
        const before = prevOutcome.dimensions[i].percent;
        return d.percent !== null && before !== null ? [{ name: d.label, before, now: d.percent }] : [];
      })
    : [];
  const prevAround = prevCode ? computeAround(decodeResponses(prevCode)!) : null;
  if (around && prevAround && around.percent !== null && prevAround.percent !== null) {
    compareRows.push({ name: M02_AROUND_TEXT.title, before: prevAround.percent, now: around.percent, ends: M02_AROUND_TEXT.ends });
  }

  // Chưa đủ câu trả lời: không gọi tên, mời làm lại.
  if (!profile) {
    return (
      <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAF9F6", padding: "2.5rem 1rem 4rem" }}>
        <div style={{ maxWidth: "560px", margin: "0 auto", textAlign: "center" }}>
          <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.75rem" }}>{T.notEnoughTitle}</h1>
          <p style={{ color: "#475569", lineHeight: 1.7, marginBottom: "1.5rem" }}>{T.notEnoughBody}</p>
          <button type="button" className="kp-btn" onClick={again} style={{ ...btnGold, cursor: "pointer" }}>{T.again}</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{`.kp-btn:focus-visible{outline:3px solid #B99A61;outline-offset:2px}`}</style>
      <KetQuaBonPhan
        bai="M02"
        hero={{ label: T.heroLabel, title: profile.name, tagline: profile.remember, color: "#5B8DB8" }}
        othersLabel={T.othersLabel}
        others={outcome.dimensions.filter((d) => d.percent !== null).map((d) => ({ name: d.label, muc: dimensionValue(d.level) }))}
        today={{
          prompt: profile.tryWeek,
          subtext: T.todaySubtext,
          href: "/cam-xuc-hom-nay",
          cta: T.todayCta,
          note: T.todayNote,
          them: around?.low ? { label: M02_AROUND_TEXT.title, prompt: M02_AROUND_TEXT.lowTask } : undefined,
        }}
        retakeHref={TEST_PATH}
        compare={compareRows.length ? { date: prevDate, rows: compareRows } : null}
        moreTitle={T.moreTitle}
        onEmail={() => { setShowEmail(true); setSent(false); }}
        emailSent={sent}
        links={
          <div style={{ fontSize: "14px", lineHeight: 1.9 }}>
            {onDevice && <><a href={T.universe.href} style={{ color: "#192B43", fontWeight: 600 }}>{T.universe.link}</a><br /></>}
            {!doneM01 && <><a href={T.nextM01.href} style={{ color: "#B99A61", fontWeight: 600 }}>{T.nextM01.link}</a><br /></>}
            <button type="button" className="kp-btn" onClick={copyLink} style={linkBtn}>{copied ? T.copied : T.copyLink}</button>
          </div>
        }
      >
        <div style={{ display: "grid", gap: "1.1rem" }}>
          {outcome.sameLevelEverywhere && <p style={{ ...pBody, fontSize: "15px", color: "#475569" }}>{M02_SAME_LEVEL_NOTE}</p>}
          <section style={card}>
            <h2 style={h2}>{T.dimensionsTitle}</h2>
            <div style={{ display: "grid", gap: "16px" }}>
              {outcome.dimensions.map((d) => {
                const meta = M02_DIMENSIONS.find((x) => x.key === d.key)!;
                return (
                  <div key={d.key}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "14px", marginBottom: "4px" }}>
                      <span style={{ color: "#192B43", fontWeight: 700 }}>{d.label}</span>
                      <span style={{ color: "#192B43", fontWeight: 700, textAlign: "right" }}>{dimensionValue(d.level)}</span>
                    </div>
                    <div role="img" aria-label={`${d.label}: ${dimensionValue(d.level)}`} style={{ height: "10px", background: "#EFEBE2", borderRadius: "999px", overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${d.percent ?? 0}%`, background: "linear-gradient(90deg,#5B8DB8,#B99A61)", borderRadius: "999px" }} />
                    </div>
                    <p style={{ margin: "6px 0 0", color: "#475569", fontSize: "14px", lineHeight: 1.6 }}>{meta.hint.charAt(0).toUpperCase() + meta.hint.slice(1)}.</p>
                  </div>
                );
              })}
            </div>
          </section>
          {around && (
            <section style={card}>
              <h2 style={h2}>{M02_AROUND_TEXT.title}</h2>
              {/* Cùng kiểu thanh hai đầu với Chân dung tính cách. */}
              <div role="img" aria-label={`${M02_AROUND_TEXT.title}: ${dimensionValue(around.level)}, giữa ${M02_AROUND_TEXT.ends.lo} và ${M02_AROUND_TEXT.ends.hi}`} style={{ position: "relative", height: "10px", background: "#EFEBE2", borderRadius: "999px", margin: "0 8px" }}>
                <div style={{ position: "absolute", left: "50%", top: "-2px", bottom: "-2px", width: "1px", background: "#D6CFC0" }} />
                {around.percent !== null && (
                  <div style={{ position: "absolute", top: "50%", left: `${around.percent}%`, width: "16px", height: "16px", marginLeft: "-8px", marginTop: "-8px", borderRadius: "50%", background: "#5B8DB8", border: "2px solid white", boxShadow: "0 1px 4px rgba(25,43,67,.3)" }} />
                )}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", fontSize: "13px", color: "#475569", marginTop: "8px" }}>
                <span>{M02_AROUND_TEXT.ends.lo}</span>
                <span style={{ textAlign: "right" }}>{M02_AROUND_TEXT.ends.hi}</span>
              </div>
              {around.percent === null && <p style={{ margin: "6px 0 0", color: "#475569", fontSize: "14px", lineHeight: 1.6 }}>Phần này chưa đủ câu trả lời.</p>}
            </section>
          )}
          <section style={card}>
            <h2 style={h2}>{T.highlightTitle}</h2>
            <p style={pBody}>{profile.highlight}</p>
          </section>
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
          <section style={card}>
            <h2 style={h2}>{T.costTitle}</h2>
            <p style={pBody}>{profile.cost}</p>
          </section>
          {satBen && <p style={{ ...pBody, fontSize: "15px", color: "#475569" }}>{cauSatBen(M02_PROFILES[satBen].name)}</p>}
          <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>{M02_CARE_NOTE}</p>
        </div>
      </KetQuaBonPhan>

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
                Nhập email để nhận bản giải thích chi tiết cho “{profile.name}”: bốn phần của thời tiết cảm xúc, việc nhỏ hôm nay, điểm sáng, điều có thể chưa để ý, điều có thể làm bạn mệt, việc thử 7 ngày và link mở lại trên mọi thiết bị.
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
    </>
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
