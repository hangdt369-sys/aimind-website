"use client";

import { useEffect, useState, type ReactNode } from "react";
import { articles } from "@/lib/articles";
import type { ResultModel } from "@/lib/kham-pha/models";

const FONT = "'Be Vietnam Pro', sans-serif";

// Trang kết quả chung theo khuôn bài 20 câu: tên kết quả, mô tả, biểu hiện, điểm mạnh, biểu đồ,
// việc nhỏ 7 ngày, bài viết liên quan, lưu link, popup email (6 giây hoặc cuộn 35%).
export type PostcardInvite = { title: string; body: string; field: string; button: string; note: string; sentTonight: string; sentTomorrow: string };

// Khi có postcard: không bật popup, thay bằng lời mời nằm yên trong trang (bưu thiếp Đảo Tâm).
export default function ResultView({ model, fromUniverse, fromLink, onAgain, details, extra, postcard, postcardNotice }: {
  model: ResultModel; fromUniverse: boolean; fromLink: boolean; onAgain: () => void; details?: ReactNode; extra?: ReactNode; postcard?: PostcardInvite;
  /** Dòng báo trước bưu thiếp hẹn giờ, hiện trong popup sau khi gửi (Thời tiết cảm xúc). */
  postcardNotice?: (tonight: boolean) => string;
}) {
  const { code, profile } = model;
  const promptKey = `aimind_${model.moduleId.toLowerCase()}_email_prompted`;
  const [showEmail, setShowEmail] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState<"" | "result" | "test">("");
  const [tonight, setTonight] = useState(true);
  const [postcardMsg, setPostcardMsg] = useState("");

  useEffect(() => {
    if (!code || fromLink || !profile || postcard) return;
    try { if (sessionStorage.getItem(promptKey) === code) return; } catch {}
    let done = false;
    const open = () => {
      if (done) return;
      done = true;
      try { sessionStorage.setItem(promptKey, code); } catch {}
      setShowEmail(true);
    };
    const timer = window.setTimeout(open, 6_000);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.35) open();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
  }, [code, fromLink, promptKey, profile, postcard]);

  async function copy(kind: "result" | "test") {
    const url = kind === "result" ? `${window.location.origin}${model.path}/ket-qua?r=${code}` : `${window.location.origin}${model.path}`;
    try {
      if (kind === "test" && navigator.share) {
        await navigator.share({ title: `${model.testName} · AIMIND`, text: model.shareText, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(kind); window.setTimeout(() => setCopied(""), 2500);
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
        body: JSON.stringify({ email: v, module: model.moduleId, code }), signal: controller.signal,
      });
      if (!res.ok) throw new Error();
      const data = (await res.json().catch(() => ({}))) as { tonight?: boolean; postcard?: boolean };
      setTonight(data.tonight !== false);
      setPostcardMsg(data.postcard && postcardNotice ? postcardNotice(data.tonight !== false) : "");
      setSent(true);
    } catch {
      setEmailError("Chưa thể gửi email. Vui lòng thử lại sau.");
    } finally {
      window.clearTimeout(t); setSending(false);
    }
  }

  const wrap: React.CSSProperties = { minHeight: "calc(100vh - 64px)", background: "#FAF9F6" };
  const color = profile?.color ?? "#B99A61";
  const related = (profile?.articles ?? []).map((s) => articles.find((a) => a.slug === s)).filter(Boolean) as typeof articles;
  const hasBars = model.barGroups.some((g) => g.bars.some((b) => b.value !== null));

  return (
    <div style={wrap}>
      <style>{`
        @keyframes kpup{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion: reduce){.kp-anim{animation:none!important}.kp-fill{transition:none!important}}
        .kp-btn:focus-visible{outline:3px solid #B99A61;outline-offset:2px}
      `}</style>

      {/* Phần đầu: tên kết quả */}
      <section style={{ background: "linear-gradient(160deg,#192B43 0%,#22384F 100%)", padding: "3.5rem 1.25rem 4rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at 30% 70%, ${color}30 0%, transparent 55%)` }} />
        <div style={{ position: "relative", maxWidth: "640px", margin: "0 auto" }}>
          <div aria-hidden className="kp-anim" style={{ fontSize: "4rem", marginBottom: "1rem", animation: "kpup .5s ease" }}>{profile?.icon ?? model.fallbackIcon}</div>
          <p style={{ display: "inline-block", background: `${color}30`, border: `1px solid ${color}70`, borderRadius: "999px", padding: "4px 16px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", color: "#D8C59A", textTransform: "uppercase", marginBottom: "1rem" }}>
            {model.heroLabel}
          </p>
          <h1 data-clarity-mask="true" style={{ color: "white", fontFamily: FONT, fontSize: "clamp(1.8rem,5vw,2.8rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: "0.75rem" }}>
            {profile ? profile.name : "Chưa đủ thông tin"}
          </h1>
          <p data-clarity-mask="true" style={{ color: "#CBD5E1", fontSize: "1.1rem", fontStyle: "italic", marginBottom: "1.5rem" }}>
            {profile ? `“${profile.tagline}”` : model.emptyTagline}
          </p>
          {model.chips.length > 0 && (
            <div data-clarity-mask="true" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px" }}>
              {model.chips.map((c) => <span key={c.label} style={chip}>{c.label}: <strong style={{ color: "white" }}>{c.value}</strong></span>)}
            </div>
          )}
          <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: 1.7, marginTop: "1.5rem" }}>
            {model.disclaimer}
          </p>
        </div>
      </section>

      <div data-clarity-mask="true" style={{ maxWidth: "720px", margin: "0 auto", padding: "2.5rem 1.25rem 4rem", display: "grid", gap: "1.25rem" }}>
        {profile && (
          <>
            <section style={card}>
              <h2 style={h2}>Nhận ra mình</h2>
              <p style={pBody}>{profile.description}</p>
            </section>

            <section style={card}>
              <h2 style={h2}>Bạn có thể thấy mình ở đây</h2>
              <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: "8px" }}>
                {profile.behaviors.map((b) => <li key={b} style={{ color: "#1F3550", lineHeight: 1.65, fontSize: "15px" }}>{b}</li>)}
              </ul>
            </section>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1.25rem" }}>
              {profile.understanding.map((u) => (
                <section key={u.title} style={card}>
                  <h2 style={{ ...h2, fontSize: "1rem" }}>{u.title}</h2>
                  <p style={{ ...pBody, fontSize: "15px" }}>{u.body}</p>
                </section>
              ))}
            </div>

            <section style={card}>
              <h2 style={h2}>Điều đang có sẵn ở bạn</h2>
              <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "grid", gap: "8px" }}>
                {profile.strengths.map((s) => (
                  <li key={s} style={{ display: "flex", gap: "10px", color: "#1F3550", fontSize: "15px", lineHeight: 1.6 }}><span aria-hidden style={{ color: "#B99A61" }}>✦</span>{s}</li>
                ))}
              </ul>
            </section>
          </>
        )}

        {/* Biểu đồ 4 chiều */}
        {hasBars && (
          <section style={card} aria-labelledby="kp-bars">
            <h2 id="kp-bars" style={h2}>{model.barTitle}</h2>
            {model.barGroups.map((g, gi) => (
              <div key={g.label ?? gi} style={{ marginBottom: "1rem" }}>
                {g.label && <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0.5rem 0 0.75rem" }}>{g.label}</p>}
                {g.bars.map((bar) => (
                  <div key={bar.key} style={{ marginBottom: "14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "14px", marginBottom: "4px" }}>
                      <span style={{ color: "#192B43", fontWeight: 700 }}>{bar.label}</span>
                      <span style={{ color: "#64748B", textAlign: "right" }}>{bar.display}</span>
                    </div>
                    <div role="img" aria-label={`${bar.label}: ${bar.display}`} style={{ height: "10px", background: "#EFEBE2", borderRadius: "999px", overflow: "hidden" }}>
                      <div className="kp-fill" style={{ height: "100%", width: `${bar.value ?? 0}%`, background: `linear-gradient(90deg,${color},#B99A61)`, borderRadius: "999px", transition: "width .8s ease" }} />
                    </div>
                    {bar.hint && <p style={{ color: "#64748B", fontSize: "13px", marginTop: "4px" }}>{bar.hint}</p>}
                  </div>
                ))}
              </div>
            ))}
            <p style={{ color: "#64748B", fontSize: "12px", lineHeight: 1.7, margin: 0 }}>{model.barNote}</p>
          </section>
        )}

        {profile && (
          <section style={{ ...card, background: "#F1EBDD", borderColor: "#E7DCC3" }}>
            <h2 style={h2}>Điều bạn có thể quan sát tiếp</h2>
            <p style={{ ...pBody, marginBottom: "1rem" }}>{profile.observe}</p>
            <p style={{ color: "#192B43", fontWeight: 700, fontSize: "14px", marginBottom: "8px" }}>Thử trong 7 ngày tới, chọn một việc thôi cũng được:</p>
            <ol style={{ margin: 0, paddingLeft: "1.2rem", display: "grid", gap: "6px" }}>
              {profile.practice.map((p) => <li key={p} style={{ color: "#1F3550", fontSize: "15px", lineHeight: 1.6 }}>{p}</li>)}
            </ol>
          </section>
        )}

        {extra}

        {/* Lời mời nhận bưu thiếp: nằm yên sau phần kết quả, không bắt buộc */}
        {postcard && profile && (
          <section aria-labelledby="kp-postcard" style={{ ...card, background: "#FFFDF8", borderColor: "#E7DCC3", padding: "1.5rem 1.4rem" }}>
            <h2 id="kp-postcard" style={h2}>{postcard.title}</h2>
            <p style={{ ...pBody, fontSize: "15px", marginBottom: "1rem" }}>{postcard.body}</p>
            {sent ? (
              <p role="status" style={{ color: "#192B43", fontSize: "15px", lineHeight: 1.7, margin: 0 }}>{tonight ? postcard.sentTonight : postcard.sentTomorrow}</p>
            ) : (
              <form onSubmit={submitEmail} noValidate style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                <label htmlFor="kp-postcard-email" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{postcard.field}</label>
                <input id="kp-postcard-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={postcard.field}
                  style={{ flex: "1 1 220px", padding: "12px 14px", borderRadius: "999px", border: emailError ? "1px solid #E55A5A" : "1px solid #E7E2D6", fontSize: "15px", color: "#192B43", background: "white", boxSizing: "border-box" }} />
                <button type="submit" disabled={sending} className="kp-btn" style={{ ...btnGhost, background: "#192B43", color: "white", borderColor: "#192B43", cursor: sending ? "default" : "pointer" }}>
                  {sending ? "Đang gửi..." : postcard.button}
                </button>
                {emailError && <p role="alert" style={{ color: "#C53030", fontSize: "13px", margin: 0, width: "100%" }}>{emailError}</p>}
              </form>
            )}
            <p style={{ color: "#64748B", fontSize: "12px", lineHeight: 1.6, margin: "12px 0 0" }}>{postcard.note}</p>
          </section>
        )}

        {model.healthNote && (
          <div style={{ ...card, background: "#192B43", border: "none" }}>
            <p style={{ color: "white", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>{model.healthNote}</p>
          </div>
        )}

        {/* Câu trả lời chi tiết */}
        {details && (
          <details style={card}>
            <summary style={{ color: "#192B43", fontWeight: 700, cursor: "pointer", fontFamily: FONT }}>Xem lại từng câu trả lời của bạn</summary>
            <div style={{ marginTop: "12px" }}>{details}</div>
          </details>
        )}

        {/* Lưu kết quả */}
        <section style={card}>
          <h2 style={h2}>Giữ lại kết quả này</h2>
          <p style={{ ...pBody, fontSize: "15px", marginBottom: "1rem" }}>{postcard
            ? "Kết quả chỉ nằm trong trình duyệt này. Để mở lại sau hoặc trên máy khác, hãy lưu link kết quả. Link không chứa email hay tên của bạn."
            : "Kết quả chỉ nằm trong trình duyệt này. Để mở lại sau hoặc trên máy khác, hãy gửi về email hoặc lưu link kết quả. Link không chứa email hay tên của bạn."}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {profile && !postcard && <button type="button" className="kp-btn" onClick={() => { setShowEmail(true); setSent(false); }} style={{ ...btnGold, cursor: "pointer" }}>Gửi kết quả về email</button>}
            <button type="button" className="kp-btn" onClick={() => copy("result")} style={{ ...btnGhost, background: "white", cursor: "pointer" }}>{copied === "result" ? "Đã sao chép link" : "Sao chép link kết quả"}</button>
          </div>
        </section>

        {related.length > 0 && (
          <section>
            <h2 style={{ ...h2, marginBottom: "0.25rem" }}>Đọc thêm</h2>
            <p style={{ color: "#64748B", fontSize: "14px", marginBottom: "1rem" }}>Đọc như một cách để tiếp tục quan sát điều này trong đời sống hằng ngày.</p>
            <div style={{ display: "grid", gap: "12px" }}>
              {related.map((a) => (
                <a key={a.slug} href={`/kien-thuc/bai-viet/${a.slug}`} style={{ ...card, display: "block", textDecoration: "none" }}>
                  <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, marginBottom: "4px" }}>{a.tag} · {a.readTime}</p>
                  <p style={{ color: "#192B43", fontWeight: 700, fontSize: "15px", lineHeight: 1.5 }}>{a.title}</p>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Tìm hiểu thêm */}
        <section style={{ ...card, background: "linear-gradient(135deg,#192B43 0%,#22384F 100%)", border: "none" }}>
          <h2 style={{ ...h2, color: "white" }}>Đi tiếp khi bạn sẵn sàng</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <a href={fromUniverse ? "/khoang-troi-chung" : "/kham-pha"} style={btnGold}>{fromUniverse ? "Về tiểu hành tinh" : "Mở mảnh ghép khác"}</a>
            <a href={fromUniverse ? "/kham-pha" : "/khoang-troi-chung"} style={{ ...btnGhost, color: "white", borderColor: "#475569" }}>{fromUniverse ? "Các bài khám phá" : "Bước vào vũ trụ"}</a>
            <button type="button" className="kp-btn" onClick={onAgain} style={{ ...btnGhost, color: "white", borderColor: "#475569", background: "none", cursor: "pointer" }}>Làm lại</button>
          </div>
        </section>

        <section style={{ textAlign: "center", padding: "0.5rem 0" }}>
          <h2 style={{ ...h2, fontSize: "1rem" }}>Bạn muốn ai đó cùng khám phá?</h2>
          <button type="button" className="kp-btn" onClick={() => copy("test")} style={{ ...btnGhost, background: "white", cursor: "pointer" }}>{copied === "test" ? "Đã sao chép link bài" : "Chia sẻ bài này"}</button>
          <p style={{ color: "#94A3B8", fontSize: "12px", marginTop: "8px" }}>Chỉ chia sẻ link bài, không kèm kết quả của bạn.</p>
        </section>
      </div>

      {/* Popup email */}
      {showEmail && (
        <div role="dialog" aria-labelledby="kp-email-title" style={{ position: "fixed", bottom: "1.5rem", left: "1.5rem", right: "1.5rem", maxWidth: "420px", margin: "0 auto", background: "white", borderRadius: "16px", padding: "1.5rem", boxShadow: "0 8px 40px rgba(28,26,62,0.2)", border: "1px solid #E7E2D6", zIndex: 100 }}>
          <button type="button" aria-label="Đóng" onClick={() => setShowEmail(false)} style={{ position: "absolute", top: "10px", right: "12px", background: "none", border: "none", color: "#94A3B8", cursor: "pointer", fontSize: "20px", lineHeight: 1 }}>×</button>
          {sent ? (
            <>
              <div aria-hidden style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>✅</div>
              <h3 id="kp-email-title" style={{ color: "#192B43", fontFamily: FONT, fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>Đã gửi</h3>
              <p style={{ color: "#64748B", fontSize: "13px", lineHeight: 1.6 }}>Kết quả và link mở lại sẽ đến trong vài phút. Nếu không thấy, hãy xem thư mục Quảng cáo hoặc Spam.</p>
              {postcardMsg && <p style={{ color: "#192B43", fontSize: "13px", lineHeight: 1.6, marginTop: "8px" }}>{postcardMsg}</p>}
            </>
          ) : (
            <>
              <div aria-hidden style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>📬</div>
              <h3 id="kp-email-title" style={{ color: "#192B43", fontFamily: FONT, fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>{model.emailTitle}</h3>
              <p style={{ color: "#64748B", fontSize: "13px", lineHeight: 1.6, marginBottom: "1rem" }}>
                Nhập email để nhận kết quả {profile ? `“${profile.name}”` : ""} kèm vài việc nhỏ cho 7 ngày tới và link mở lại kết quả trên mọi thiết bị.
              </p>
              <form onSubmit={submitEmail} noValidate>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email của bạn *" aria-label="Email"
                  style={{ width: "100%", padding: "10px 14px", borderRadius: "10px", border: emailError ? "1px solid #E55A5A" : "1px solid #E7E2D6", fontSize: "14px", color: "#192B43", background: "#FAF9F6", marginBottom: emailError ? "4px" : "10px", boxSizing: "border-box" }} />
                {emailError && <p role="alert" style={{ color: "#C53030", fontSize: "12px", marginBottom: "8px" }}>{emailError}</p>}
                <button type="submit" disabled={sending} className="kp-btn" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "none", background: "linear-gradient(135deg,#22384F 0%,#192B43 100%)", color: "white", fontWeight: 700, fontSize: "14px", cursor: sending ? "default" : "pointer", fontFamily: FONT }}>
                  {sending ? "Đang gửi..." : "Gửi kết quả cho tôi"}
                </button>
              </form>
              <p style={{ color: "#64748B", fontSize: "11px", lineHeight: 1.6, marginTop: "10px" }}>Chỉ dùng để gửi kết quả và link. Bạn không cần đăng ký tài khoản.</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

const card: React.CSSProperties = { background: "white", border: "1px solid #E7E2D6", borderRadius: "16px", padding: "1.25rem 1.4rem" };
const chip: React.CSSProperties = { display: "inline-block", background: "rgba(255,255,255,0.08)", borderRadius: "999px", padding: "6px 14px", fontSize: "13px", color: "#CBD5E1" };
const h2: React.CSSProperties = { color: "#192B43", fontFamily: FONT, fontSize: "1.15rem", fontWeight: 800, marginBottom: "0.75rem" };
const pBody: React.CSSProperties = { color: "#1F3550", fontSize: "16px", lineHeight: 1.8, margin: 0 };
const btnGold: React.CSSProperties = { display: "inline-block", background: "linear-gradient(135deg,#D2B67F,#B99A61)", color: "#192B43", padding: "13px 24px", borderRadius: "999px", fontSize: "15px", fontWeight: 700, textDecoration: "none", fontFamily: FONT, border: "none" };
const btnGhost: React.CSSProperties = { display: "inline-block", border: "1px solid #CBD5E1", color: "#192B43", padding: "13px 22px", borderRadius: "999px", fontSize: "15px", fontWeight: 600, textDecoration: "none", fontFamily: FONT };
