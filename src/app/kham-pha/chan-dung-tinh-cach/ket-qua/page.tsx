"use client";

import { useEffect, useState } from "react";
import { buildTraitViews, formatMean, validateResult, type M04Result } from "@/data/modules/m04";
import { track } from "@/lib/track";

const RESULT_KEY = "aimind_m04_result";
const FONT = "'Be Vietnam Pro', sans-serif";

export default function ResultPage() {
  const [state, setState] = useState<"loading" | "empty" | "ok">("loading");
  const [result, setResult] = useState<M04Result | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(RESULT_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (validateResult(parsed)) { setResult(parsed); setState("ok"); track("m04_result_view"); return; }
    } catch {}
    setState("empty");
  }, []);

  function again() {
    try { sessionStorage.removeItem(RESULT_KEY); sessionStorage.removeItem("aimind_m04_draft"); } catch {}
    window.location.href = "/kham-pha/chan-dung-tinh-cach";
  }

  const wrap: React.CSSProperties = { minHeight: "calc(100vh - 64px)", background: "#FAF9F6", padding: "2.5rem 1rem 4rem" };
  if (state === "loading") return <div style={wrap} />;
  if (state === "empty" || !result) {
    return (
      <div style={wrap}>
        <div style={{ maxWidth: "560px", margin: "0 auto", textAlign: "center" }}>
          <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.75rem" }}>Chưa có câu trả lời để hiển thị</h1>
          <p style={{ color: "#475569", lineHeight: 1.7, marginBottom: "1.5rem" }}>Kết quả chỉ được giữ tạm trong trình duyệt ở phiên này. Bạn có thể bắt đầu lại.</p>
          <a href="/kham-pha/chan-dung-tinh-cach" style={btnGold}>Làm Chân dung tính cách</a>
        </div>
      </div>
    );
  }

  const views = buildTraitViews(result.responses);
  const fromUniverse = result.entryContext === "universe";

  return (
    <div style={wrap}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Đảo Trí · Chân dung tính cách</p>
        <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.5rem,4.5vw,2rem)", fontWeight: 800, lineHeight: 1.3, marginBottom: "0.75rem" }}>Cách bạn đã tự mô tả mình</h1>
        <p style={{ color: "#475569", lineHeight: 1.7, marginBottom: "0.75rem", fontSize: "15px" }}>
          Năm chiều dưới đây độc lập với nhau. Mỗi trục từ 1 đến 5 được tính từ 4 câu của chiều đó, những câu mang nghĩa ngược đã được đảo chiều. Con số chỉ phản ánh câu trả lời của bạn, không so sánh với ai, và không có mức nào tốt hơn mức nào.
        </p>
        <p style={{ color: "#64748B", lineHeight: 1.7, marginBottom: "1.75rem", fontSize: "13px" }}>
          Không nên so các trục với nhau để tìm một “tính cách trội”: mỗi chiều đo một điều khác.
        </p>

        <div style={{ display: "grid", gap: "14px" }}>
          {views.map((v) => (
            <section key={v.key} style={card} aria-labelledby={`m04-${v.key}`}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "10px" }}>
                <h2 id={`m04-${v.key}`} style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.05rem", fontWeight: 800, margin: 0 }}>{v.label}</h2>
                <span style={{ color: v.mean === null ? "#94A3B8" : "#192B43", fontWeight: 700, fontSize: "15px" }}>
                  {v.mean === null ? "Chưa đủ dữ liệu" : `${formatMean(v.mean)} / 5`}
                </span>
              </div>
              {v.mean !== null && (
                <div aria-hidden style={{ position: "relative", height: "8px", background: "#F1EBDD", borderRadius: "999px", marginBottom: "6px" }}>
                  <div style={{ position: "absolute", top: "-4px", left: `calc(${((v.mean - 1) / 4) * 100}% - 8px)`, width: "16px", height: "16px", borderRadius: "50%", background: "#192B43", border: "3px solid white", boxShadow: "0 0 0 1px #192B43" }} />
                </div>
              )}
              {v.mean !== null && (
                <div aria-hidden style={{ display: "flex", justifyContent: "space-between", color: "#94A3B8", fontSize: "11px", marginBottom: "10px" }}><span>1</span><span>5</span></div>
              )}
              {v.mean === null && <p style={{ color: "#64748B", fontSize: "14px", margin: "0 0 10px" }}>Có câu bạn chưa trả lời trong chiều này, nên mình không tính trục. Mình không tự điền thay bạn.</p>}
              <details>
                <summary style={{ cursor: "pointer", color: "#192B43", fontSize: "14px", fontWeight: 600 }}>Trong các câu trả lời, bạn mô tả mình thế này</summary>
                <ul style={{ margin: "10px 0 0", paddingLeft: "1.1rem", display: "grid", gap: "6px" }}>
                  {v.answers.map((a) => (
                    <li key={a.itemId} style={{ color: "#1F3550", fontSize: "14px", lineHeight: 1.6 }}>
                      “{a.text}” <span style={{ color: "#64748B" }}>· {a.choice}</span>
                    </li>
                  ))}
                </ul>
              </details>
              {v.note && <p style={{ color: "#94A3B8", fontSize: "12px", lineHeight: 1.6, margin: "10px 0 0" }}>{v.note}</p>}
            </section>
          ))}
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "1.75rem" }}>
          {fromUniverse ? <a href="/khoang-troi-chung" style={btnGold}>Về tiểu hành tinh</a> : <a href="/kham-pha" style={btnGold}>Khám phá tiếp</a>}
          <a href={fromUniverse ? "/kham-pha" : "/khoang-troi-chung"} style={btnGhost}>{fromUniverse ? "Các bài khám phá" : "Bước vào vũ trụ"}</a>
          <button type="button" onClick={again} style={{ ...btnGhost, background: "none", cursor: "pointer" }}>Làm lại</button>
        </div>

        <p style={{ color: "#94A3B8", fontSize: "12px", lineHeight: 1.7, marginTop: "1.75rem" }}>
          Dựa trên Mini-IPIP (Donnellan và cộng sự, 2006, phạm vi công cộng). Bản tiếng Việt là bản dịch thử nghiệm, chưa được kiểm định. Kết quả chỉ nằm trong trình duyệt ở phiên này; đóng tab là mất. Không phải chẩn đoán hay xếp loại tính cách.
        </p>
      </div>
    </div>
  );
}

const card: React.CSSProperties = { background: "white", border: "1px solid #E7E2D6", borderRadius: "16px", padding: "1.25rem 1.4rem" };
const btnGold: React.CSSProperties = { display: "inline-block", background: "linear-gradient(135deg,#D2B67F,#B99A61)", color: "#192B43", padding: "14px 28px", borderRadius: "999px", fontSize: "15px", fontWeight: 700, textDecoration: "none", fontFamily: FONT, border: "none" };
const btnGhost: React.CSSProperties = { display: "inline-block", border: "1px solid #CBD5E1", color: "#192B43", padding: "14px 24px", borderRadius: "999px", fontSize: "15px", fontWeight: 600, textDecoration: "none", fontFamily: FONT };
