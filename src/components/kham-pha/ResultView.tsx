"use client";

import { useEffect, useState, type ReactNode } from "react";
import KetQuaBonPhan from "@/components/kham-pha/KetQuaBonPhan";
import { docLanTruoc, luuKetQua, ngayNgan } from "@/lib/kham-pha/lan-truoc";
import { luuManhGhep } from "@/lib/kham-pha/luu-manh-ghep";
import { articles } from "@/lib/articles";
import { buildModel, type ResultModel } from "@/lib/kham-pha/models";

const FONT = "'Be Vietnam Pro', sans-serif";

// Trang kết quả chung, khung 4 phần (chị Hằng duyệt 14/12): tên kết quả và %, một việc nhỏ hôm nay
// + lời hẹn 7 ngày (+ lần trước và lần này), "Đọc thêm" gấp lại, lưu kết quả qua email.
// Popup email tự hiện một lần khi kéo gần cuối trang, giống M01; nút email ở cuối trang mở lại (chị Hằng 14/12).
export default function ResultView({ model, fromLink, onAgain, details, extra }: {
  model: ResultModel; fromUniverse: boolean; fromLink: boolean; onAgain: () => void; details?: ReactNode; extra?: ReactNode;
}) {
  const { code, profile } = model;
  const promptKey = `aimind_${model.moduleId.toLowerCase()}_email_prompted`;
  const [showEmail, setShowEmail] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState<"" | "result" | "test">("");
  const [previous, setPrevious] = useState<{ code: string; answeredAt: string } | null>(null);

  // Lần trước và lần này: chỉ với kết quả vừa làm trên máy này (không phải mở từ link).
  useEffect(() => {
    if (!code || fromLink || !profile) return;
    const key = `aimind_${model.moduleId.toLowerCase()}_lan_lam`;
    try {
      const cur = JSON.parse(localStorage.getItem(key) || "null") as { code?: string } | null;
      if (cur?.code !== code) luuKetQua(key, { code, answeredAt: new Date().toISOString() });
    } catch {}
    // Mở mảnh ghép của bài này trên tiểu hành tinh (vũ trụ 3D đọc từ máy này).
    luuManhGhep(model);
    const prev = docLanTruoc<{ code?: unknown; answeredAt?: unknown }>(key);
    if (prev && typeof prev.code === "string" && prev.code !== code && typeof prev.answeredAt === "string") {
      setPrevious({ code: prev.code, answeredAt: prev.answeredAt });
    }
  }, [code, fromLink, profile, model]);

  useEffect(() => {
    if (!code || fromLink || !profile) return;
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
    return () => { window.removeEventListener("scroll", onScroll); };
  }, [code, fromLink, promptKey, profile]);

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
      const res = await fetch("/api/ket-qua-kham-pha", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: v, module: model.moduleId, code }), signal: controller.signal,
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
  const color = profile?.color ?? "#B99A61";
  const related = (profile?.articles ?? []).map((s) => articles.find((a) => a.slug === s)).filter(Boolean) as typeof articles;
  const hasBars = model.barGroups.some((g) => g.bars.some((b) => b.value !== null));

  const allBars = model.barGroups.flatMap((g) => g.bars);
  const shown = allBars.filter((b) => b.value !== null);
  const prevModel = previous ? buildModel(model.moduleId, previous.code) : null;
  const prevBars = prevModel ? prevModel.barGroups.flatMap((g) => g.bars) : [];
  const compareRows = prevModel
    ? allBars
        .map((b) => {
          const pb = prevBars.find((x) => x.key === b.key);
          const now = b.compareValue !== undefined ? b.compareValue : b.value;
          const before = pb ? (pb.compareValue !== undefined ? pb.compareValue : pb.value) : null;
          return now === null || before === null || before === undefined ? null : { name: b.compareLabel ?? b.label, before, now };
        })
        .filter((r): r is { name: string; before: number; now: number } => r !== null)
    : [];
  const firstPractice = profile?.practice[0];

  return (
    <div style={wrap}>
      <KetQuaBonPhan
        bai={model.moduleId}
        hero={{
          icon: profile?.icon ?? model.fallbackIcon,
          label: model.heroLabel,
          title: profile ? profile.name : model.emptyTitle ?? "Chưa đủ thông tin",
          tagline: profile ? profile.tagline : model.emptyTagline,
          percent: model.heroPercent ? model.heroPercent.value : null,
          percentLabel: model.heroPercent?.label,
          color,
        }}
        othersLabel={model.heroPercent ? "Các chiều khác:" : `${model.barTitle}:`}
        others={shown
          .filter((b) => !(b.ends && b.key === model.heroPercent?.key))
          .map((b) => ({ name: b.display === "Ở giữa" ? `${b.label} ở giữa` : b.display.replace(/\s*\d+%$/, "") || b.label, percent: (b.percent ?? b.value) as number }))
          .filter((o) => o.name !== model.heroPercent?.label)}
        today={{
          prompt: firstPractice ?? "Làm lại bài khi bạn có thêm vài phút.",
          subtext: firstPractice ? "Chọn một việc nhỏ này thôi cũng được." : undefined,
        }}
        retakeHref={model.path}
        compare={previous && compareRows.length ? { date: ngayNgan(previous.answeredAt), rows: compareRows } : null}
        moreTitle="Đọc thêm"
        onEmail={() => { setShowEmail(true); setSent(false); }}
        emailSent={sent}
        ghiChu={model.healthNote}
        links={
          <div style={{ display: "grid", gap: "10px", justifyItems: "center" }}>
            <button type="button" className="kp-btn" onClick={() => copy("result")} style={{ ...btnGhost, background: "white", cursor: "pointer", fontSize: "14px", padding: "10px 18px" }}>
              {copied === "result" ? "Đã sao chép link kết quả" : "Sao chép link kết quả"}
            </button>
            {!fromLink && profile && (
              <a href={`/vu-tru#manh=${model.manh}`} style={{ color: "#B99A61", fontSize: "14px", fontWeight: 600 }}>
                Xem mảnh ghép này trên tiểu hành tinh của bạn →
              </a>
            )}
          </div>
        }
      >
        <div data-clarity-mask="true" style={{ display: "grid", gap: "1.25rem" }}>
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
              {profile.understanding.map((u) => (
                <section key={u.title} style={card}>
                  <h2 style={{ ...h2, fontSize: "1rem" }}>{u.title}</h2>
                  <p style={{ ...pBody, fontSize: "15px" }}>{u.body}</p>
                </section>
              ))}
              <section style={card}>
                <h2 style={h2}>Điều đang có sẵn ở bạn</h2>
                <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "grid", gap: "8px" }}>
                  {profile.strengths.map((st) => (
                    <li key={st} style={{ display: "flex", gap: "10px", color: "#1F3550", fontSize: "15px", lineHeight: 1.6 }}><span aria-hidden style={{ color: "#B99A61" }}>✦</span>{st}</li>
                  ))}
                </ul>
              </section>
            </>
          )}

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
                        <span style={{ color: "#192B43", fontWeight: 700, textAlign: "right" }}>{bar.display}</span>
                      </div>
                      {bar.ends ? (
                        <>
                          <div role="img" aria-label={`${bar.label}: ${bar.display}, giữa ${bar.ends.lo} và ${bar.ends.hi}`} style={{ position: "relative", height: "10px", background: "#EFEBE2", borderRadius: "999px" }}>
                            <div style={{ position: "absolute", left: "50%", top: "-2px", bottom: "-2px", width: "1px", background: "#D6CFC0" }} />
                            {bar.value !== null && (
                              <div style={{ position: "absolute", top: "50%", left: `${bar.value}%`, width: "16px", height: "16px", marginLeft: "-8px", marginTop: "-8px", borderRadius: "50%", background: color, border: "2px solid white", boxShadow: "0 1px 4px rgba(25,43,67,.3)" }} />
                            )}
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", fontSize: "13px", color: "#475569", marginTop: "6px" }}>
                            <span>{bar.ends.lo}</span>
                            <span style={{ textAlign: "right" }}>{bar.ends.hi}</span>
                          </div>
                        </>
                      ) : (
                        <div role="img" aria-label={`${bar.label}: ${bar.display}`} style={{ height: "10px", background: "#EFEBE2", borderRadius: "999px", overflow: "hidden" }}>
                          <div className="kp-fill" style={{ height: "100%", width: `${bar.value ?? 0}%`, background: `linear-gradient(90deg,${color},#B99A61)`, borderRadius: "999px", transition: "width .8s ease" }} />
                        </div>
                      )}
                      {bar.hint && <p style={{ color: "#64748B", fontSize: "13px", marginTop: "4px" }}>{bar.hint}</p>}
                    </div>
                  ))}
                </div>
              ))}
              {model.barNote && <p style={{ color: "#64748B", fontSize: "12px", lineHeight: 1.7, margin: 0 }}>{model.barNote}</p>}
            </section>
          )}

          {profile && (
            <section style={{ ...card, background: "#F1EBDD", borderColor: "#E7DCC3" }}>
              <h2 style={h2}>Điều bạn có thể quan sát tiếp</h2>
              <p style={{ ...pBody, marginBottom: "1rem" }}>{profile.observe}</p>
              <p style={{ color: "#192B43", fontWeight: 700, fontSize: "14px", marginBottom: "8px" }}>Thử trong 7 ngày tới, chọn một việc thôi cũng được:</p>
              <ol style={{ margin: 0, paddingLeft: "1.2rem", display: "grid", gap: "6px" }}>
                {profile.practice.map((pr) => <li key={pr} style={{ color: "#1F3550", fontSize: "15px", lineHeight: 1.6 }}>{pr}</li>)}
              </ol>
            </section>
          )}

          {extra}

          {related.length > 0 && (
            <section>
              <h2 style={{ ...h2, marginBottom: "0.75rem" }}>Bài viết liên quan</h2>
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
        </div>
      </KetQuaBonPhan>

      {/* Popup email */}
      {showEmail && (
        <div role="dialog" aria-labelledby="kp-email-title" style={{ position: "fixed", bottom: "1.5rem", left: "1.5rem", right: "1.5rem", maxWidth: "420px", margin: "0 auto", background: "white", borderRadius: "16px", padding: "1.5rem", boxShadow: "0 8px 40px rgba(28,26,62,0.2)", border: "1px solid #E7E2D6", zIndex: 100 }}>
          <button type="button" aria-label="Đóng" onClick={() => setShowEmail(false)} style={{ position: "absolute", top: "10px", right: "12px", background: "none", border: "none", color: "#94A3B8", cursor: "pointer", fontSize: "20px", lineHeight: 1 }}>×</button>
          {sent ? (
            <>
              <div aria-hidden style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>✅</div>
              <h3 id="kp-email-title" style={{ color: "#192B43", fontFamily: FONT, fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>Đã gửi</h3>
              <p style={{ color: "#64748B", fontSize: "13px", lineHeight: 1.6 }}>Kết quả và link mở lại sẽ đến trong vài phút. Nếu không thấy, hãy xem thư mục Quảng cáo hoặc Spam.</p>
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
