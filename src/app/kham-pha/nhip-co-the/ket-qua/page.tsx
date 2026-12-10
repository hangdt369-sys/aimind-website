"use client";

import { useEffect, useState } from "react";
import {
  M03_HEALTH_NOTE, M03_LAYERS, M03_DIMENSIONS, buildDimensionViews, hasAnyData, validateResult,
  computeScores, profileFor, highlights, encodeResponses, decodeResponses, type M03Response,
} from "@/data/modules/m03";
import { M03_PROFILES, M03_DIMENSION_HINTS } from "@/data/modules/m03-profiles";
import { articles } from "@/lib/articles";
import { track } from "@/lib/track";

const RESULT_KEY = "aimind_m03_result";
const PROMPTED_KEY = "aimind_m03_email_prompted";
const FONT = "'Be Vietnam Pro', sans-serif";
const TEST_URL = "/kham-pha/nhip-co-the";

const dimLabel = (k: string | null) => M03_DIMENSIONS.find((d) => d.key === k)?.label ?? "";

export default function ResultPage() {
  const [state, setState] = useState<"loading" | "empty" | "ok">("loading");
  const [responses, setResponses] = useState<M03Response[] | null>(null);
  const [fromUniverse, setFromUniverse] = useState(false);
  const [fromLink, setFromLink] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState<"" | "result" | "test">("");

  useEffect(() => {
    try {
      const code = new URLSearchParams(window.location.search).get("r");
      const decoded = decodeResponses(code);
      if (decoded) {
        setResponses(decoded); setFromLink(true); setState("ok"); track("m03_result_view");
        return;
      }
      const raw = sessionStorage.getItem(RESULT_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (validateResult(parsed)) {
        setResponses(parsed.responses); setFromUniverse(parsed.entryContext === "universe");
        setState("ok"); track("m03_result_view");
        return;
      }
    } catch {}
    setState("empty");
  }, []);

  const code = responses ? encodeResponses(responses) : "";

  // Popup email giống bài 20 câu: sau 6 giây hoặc khi cuộn qua 35% trang, mỗi kết quả một lần.
  useEffect(() => {
    if (state !== "ok" || !code || fromLink) return;
    try { if (sessionStorage.getItem(PROMPTED_KEY) === code) return; } catch {}
    let done = false;
    const open = () => {
      if (done) return;
      done = true;
      try { sessionStorage.setItem(PROMPTED_KEY, code); } catch {}
      setShowEmail(true);
    };
    const timer = window.setTimeout(open, 6_000);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.35) open();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
  }, [state, code, fromLink]);

  function again() {
    try { sessionStorage.removeItem(RESULT_KEY); sessionStorage.removeItem("aimind_m03_draft"); } catch {}
    window.location.href = TEST_URL;
  }

  async function copy(kind: "result" | "test") {
    const url = kind === "result" ? `${window.location.origin}${TEST_URL}/ket-qua?r=${code}` : `${window.location.origin}${TEST_URL}`;
    try {
      if (kind === "test" && navigator.share) {
        await navigator.share({ title: "Nhịp cơ thể · AIMIND", text: "12 câu để lắng nghe cơ thể mình tuần này", url });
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
        body: JSON.stringify({ email: v, module: "M03", code }), signal: controller.signal,
      });
      if (!res.ok) throw new Error();
      setSent(true);
    } catch {
      setEmailError("Chưa thể gửi email. Vui lòng thử lại sau.");
    } finally {
      window.clearTimeout(t); setSending(false);
    }
  }

  const wrap: React.CSSProperties = { minHeight: "calc(100vh - 64px)", background: "#FAF9F6" };

  if (state === "loading") return <div style={wrap} />;

  if (state === "empty" || !responses) {
    return (
      <div style={{ ...wrap, padding: "2.5rem 1rem 4rem" }}>
        <div style={{ maxWidth: "560px", margin: "0 auto", textAlign: "center" }}>
          <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.75rem" }}>Chưa có câu trả lời để hiển thị</h1>
          <p style={{ color: "#475569", lineHeight: 1.7, marginBottom: "1.5rem" }}>Có thể bạn đã đóng tab hoặc mở trang này trên máy khác. Nếu đã gửi kết quả về email, hãy mở link trong thư. Hoặc làm lại, chỉ mất khoảng 3–5 phút.</p>
          <a href={TEST_URL} style={btnGold}>Làm Nhịp cơ thể</a>
        </div>
      </div>
    );
  }

  const scores = computeScores(responses);
  const key = profileFor(scores);
  const profile = key ? M03_PROFILES[key] : null;
  const hl = highlights(scores);
  const views = buildDimensionViews(responses);
  const any = hasAnyData(responses);
  const color = profile?.color ?? "#B99A61";
  const related = (profile?.articles ?? []).map((s) => articles.find((a) => a.slug === s)).filter(Boolean) as typeof articles;

  return (
    <div style={wrap}>
      <style>{`
        @keyframes m03up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
        @media (prefers-reduced-motion: reduce){.m03-anim{animation:none!important}.m03-fill{transition:none!important}}
        .m03-btn:focus-visible{outline:3px solid #B99A61;outline-offset:2px}
      `}</style>

      {/* Phần đầu: tên kết quả */}
      <section style={{ background: "linear-gradient(160deg,#192B43 0%,#22384F 100%)", padding: "3.5rem 1.25rem 4rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle at 30% 70%, ${color}30 0%, transparent 55%)` }} />
        <div style={{ position: "relative", maxWidth: "640px", margin: "0 auto" }}>
          <div aria-hidden className="m03-anim" style={{ fontSize: "4rem", marginBottom: "1rem", animation: "m03up .5s ease" }}>{profile?.icon ?? "🌿"}</div>
          <p style={{ display: "inline-block", background: `${color}30`, border: `1px solid ${color}70`, borderRadius: "999px", padding: "4px 16px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", color: "#D8C59A", textTransform: "uppercase", marginBottom: "1rem" }}>
            Nhịp cơ thể tuần này của bạn
          </p>
          <h1 data-clarity-mask="true" style={{ color: "white", fontFamily: FONT, fontSize: "clamp(1.8rem,5vw,2.8rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: "0.75rem" }}>
            {profile ? profile.name : "Chưa đủ thông tin"}
          </h1>
          <p data-clarity-mask="true" style={{ color: "#CBD5E1", fontSize: "1.1rem", fontStyle: "italic", marginBottom: "1.5rem" }}>
            {profile ? `“${profile.tagline}”` : "Bạn đã bỏ qua hoặc chưa gặp đủ các câu để mình vẽ được nhịp tuần này."}
          </p>
          {hl.strongest && hl.watch && (
            <div data-clarity-mask="true" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px" }}>
              <span style={chip}>Rõ nhất: <strong style={{ color: "white" }}>{dimLabel(hl.strongest)}</strong></span>
              <span style={chip}>Cần để ý: <strong style={{ color: "white" }}>{dimLabel(hl.watch)}</strong></span>
            </div>
          )}
          <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: 1.7, marginTop: "1.5rem" }}>
            Đây không phải đánh giá sức khỏe. Kết quả phản ánh câu trả lời của bạn về 7 ngày vừa qua và có thể khác đi vào tuần sau. Hãy xem nó như một giả thuyết để tự quan sát.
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
        {any && (
          <section style={card} aria-labelledby="m03-bars">
            <h2 id="m03-bars" style={h2}>Bốn chiều của nhịp cơ thể</h2>
            {M03_LAYERS.map((layer) => (
              <div key={layer.label} style={{ marginBottom: "1rem" }}>
                <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", margin: "0.5rem 0 0.75rem" }}>{layer.label}</p>
                {layer.dimensions.map((d) => {
                  const v = scores.dimensions[d];
                  return (
                    <div key={d} style={{ marginBottom: "14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", marginBottom: "4px" }}>
                        <span style={{ color: "#192B43", fontWeight: 700 }}>{dimLabel(d)}</span>
                        <span style={{ color: "#64748B" }}>{v === null ? "Chưa đủ thông tin" : `${v}/100`}</span>
                      </div>
                      <div role="img" aria-label={`${dimLabel(d)}: ${v === null ? "chưa đủ thông tin" : `${v} trên 100`}`} style={{ height: "10px", background: "#EFEBE2", borderRadius: "999px", overflow: "hidden" }}>
                        <div className="m03-fill" style={{ height: "100%", width: `${v ?? 0}%`, background: `linear-gradient(90deg,${color},#B99A61)`, borderRadius: "999px", transition: "width .8s ease" }} />
                      </div>
                      <p style={{ color: "#64748B", fontSize: "13px", marginTop: "4px" }}>{M03_DIMENSION_HINTS[d]}</p>
                    </div>
                  );
                })}
              </div>
            ))}
            <p style={{ color: "#64748B", fontSize: "12px", lineHeight: 1.7, margin: 0 }}>
              Mỗi thanh là mức trung bình câu trả lời của bạn trong chiều đó, quy về thang 0–100. Với câu nói về khó ngủ, ngủ gián đoạn hay mệt, mình đã đảo chiều để thanh dài hơn luôn là phía dễ chịu hơn. Con số không phải điểm sức khỏe và không so bạn với ai.
            </p>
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

        <div style={{ ...card, background: "#192B43", border: "none" }}>
          <p style={{ color: "white", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>{M03_HEALTH_NOTE}</p>
        </div>

        {/* Câu trả lời chi tiết */}
        {any && (
          <details style={card}>
            <summary style={{ color: "#192B43", fontWeight: 700, cursor: "pointer", fontFamily: FONT }}>Xem lại từng câu trả lời của bạn</summary>
            <div style={{ display: "grid", gap: "12px", marginTop: "12px" }}>
              {views.map((v) => (
                <div key={v.key}>
                  <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" }}>{v.label}</p>
                  <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: "4px" }}>
                    {v.observations.map((o) => <li key={o.itemId} style={{ color: o.hasData ? "#1F3550" : "#94A3B8", fontSize: "14px", lineHeight: 1.6 }}>{o.text}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        )}

        {/* Lưu kết quả */}
        <section style={card}>
          <h2 style={h2}>Giữ lại kết quả này</h2>
          <p style={{ ...pBody, fontSize: "15px", marginBottom: "1rem" }}>Kết quả chỉ nằm trong trình duyệt này. Để mở lại sau hoặc trên máy khác, hãy gửi về email hoặc lưu link kết quả. Link không chứa email hay tên của bạn.</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <button type="button" className="m03-btn" onClick={() => { setShowEmail(true); setSent(false); }} style={{ ...btnGold, cursor: "pointer" }}>Gửi kết quả về email</button>
            <button type="button" className="m03-btn" onClick={() => copy("result")} style={{ ...btnGhost, background: "white", cursor: "pointer" }}>{copied === "result" ? "Đã sao chép link" : "Sao chép link kết quả"}</button>
          </div>
        </section>

        {related.length > 0 && (
          <section>
            <h2 style={{ ...h2, marginBottom: "0.25rem" }}>Đọc thêm</h2>
            <p style={{ color: "#64748B", fontSize: "14px", marginBottom: "1rem" }}>Đọc như một cách để tiếp tục quan sát nhịp cơ thể trong đời sống hằng ngày.</p>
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
            <button type="button" className="m03-btn" onClick={again} style={{ ...btnGhost, color: "white", borderColor: "#475569", background: "none", cursor: "pointer" }}>Làm lại</button>
          </div>
        </section>

        <section style={{ textAlign: "center", padding: "0.5rem 0" }}>
          <h2 style={{ ...h2, fontSize: "1rem" }}>Bạn muốn ai đó cùng lắng nghe cơ thể?</h2>
          <button type="button" className="m03-btn" onClick={() => copy("test")} style={{ ...btnGhost, background: "white", cursor: "pointer" }}>{copied === "test" ? "Đã sao chép link bài" : "Chia sẻ bài này"}</button>
          <p style={{ color: "#94A3B8", fontSize: "12px", marginTop: "8px" }}>Chỉ chia sẻ link bài, không kèm kết quả của bạn.</p>
        </section>
      </div>

      {/* Popup email */}
      {showEmail && (
        <div role="dialog" aria-labelledby="m03-email-title" style={{ position: "fixed", bottom: "1.5rem", left: "1.5rem", right: "1.5rem", maxWidth: "420px", margin: "0 auto", background: "white", borderRadius: "16px", padding: "1.5rem", boxShadow: "0 8px 40px rgba(28,26,62,0.2)", border: "1px solid #E7E2D6", zIndex: 100 }}>
          <button type="button" aria-label="Đóng" onClick={() => setShowEmail(false)} style={{ position: "absolute", top: "10px", right: "12px", background: "none", border: "none", color: "#94A3B8", cursor: "pointer", fontSize: "20px", lineHeight: 1 }}>×</button>
          {sent ? (
            <>
              <div aria-hidden style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>✅</div>
              <h3 id="m03-email-title" style={{ color: "#192B43", fontFamily: FONT, fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>Đã gửi</h3>
              <p style={{ color: "#64748B", fontSize: "13px", lineHeight: 1.6 }}>Kết quả và link mở lại sẽ đến trong vài phút. Nếu không thấy, hãy xem thư mục Quảng cáo hoặc Spam.</p>
            </>
          ) : (
            <>
              <div aria-hidden style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>📬</div>
              <h3 id="m03-email-title" style={{ color: "#192B43", fontFamily: FONT, fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>Giữ nhịp cơ thể tuần này</h3>
              <p style={{ color: "#64748B", fontSize: "13px", lineHeight: 1.6, marginBottom: "1rem" }}>
                Nhập email để nhận kết quả {profile ? `“${profile.name}”` : ""} kèm 3 việc nhỏ cho 7 ngày tới và link mở lại kết quả trên mọi thiết bị.
              </p>
              <form onSubmit={submitEmail} noValidate>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email của bạn *" aria-label="Email"
                  style={{ width: "100%", padding: "10px 14px", borderRadius: "10px", border: emailError ? "1px solid #E55A5A" : "1px solid #E7E2D6", fontSize: "14px", color: "#192B43", background: "#FAF9F6", marginBottom: emailError ? "4px" : "10px", boxSizing: "border-box" }} />
                {emailError && <p role="alert" style={{ color: "#C53030", fontSize: "12px", marginBottom: "8px" }}>{emailError}</p>}
                <button type="submit" disabled={sending} className="m03-btn" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "none", background: "linear-gradient(135deg,#22384F 0%,#192B43 100%)", color: "white", fontWeight: 700, fontSize: "14px", cursor: sending ? "default" : "pointer", fontFamily: FONT }}>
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
