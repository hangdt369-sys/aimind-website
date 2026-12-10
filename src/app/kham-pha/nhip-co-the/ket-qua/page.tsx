"use client";

import { useEffect, useState } from "react";
import {
  M03_HEALTH_NOTE, M03_LAYERS, buildDimensionViews, hasAnyData, validateResult, type M03Result,
} from "@/data/modules/m03";
import { track } from "@/lib/track";

const RESULT_KEY = "aimind_m03_result";
const FONT = "'Be Vietnam Pro', sans-serif";

export default function ResultPage() {
  const [state, setState] = useState<"loading" | "empty" | "ok">("loading");
  const [result, setResult] = useState<M03Result | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(RESULT_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (validateResult(parsed)) {
        setResult(parsed); setState("ok"); track("m03_result_view");
        return;
      }
    } catch {}
    setState("empty");
  }, []);

  function again() {
    try { sessionStorage.removeItem(RESULT_KEY); sessionStorage.removeItem("aimind_m03_draft"); } catch {}
    window.location.href = "/kham-pha/nhip-co-the";
  }

  const wrap: React.CSSProperties = { minHeight: "calc(100vh - 64px)", background: "#FAF9F6", padding: "2.5rem 1rem 4rem" };

  if (state === "loading") return <div style={wrap} />;

  if (state === "empty" || !result) {
    return (
      <div style={wrap}>
        <div style={{ maxWidth: "560px", margin: "0 auto", textAlign: "center" }}>
          <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.75rem" }}>Chưa có câu trả lời để hiển thị</h1>
          <p style={{ color: "#475569", lineHeight: 1.7, marginBottom: "1.5rem" }}>Kết quả chỉ được giữ tạm trong trình duyệt ở phiên này. Bạn có thể bắt đầu lại, chỉ mất khoảng 3–5 phút.</p>
          <a href="/kham-pha/nhip-co-the" style={btnGold}>Làm Nhịp cơ thể</a>
        </div>
      </div>
    );
  }

  const views = buildDimensionViews(result.responses);
  const any = hasAnyData(result.responses);
  const fromUniverse = result.entryContext === "universe";

  return (
    <div style={wrap}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Đảo Thân · Nhịp cơ thể</p>
        <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.5rem,4.5vw,2rem)", fontWeight: 800, lineHeight: 1.3, marginBottom: "0.75rem" }}>
          Đây là điều bạn đã ghi nhận qua các câu trả lời
        </h1>
        <p style={{ color: "#475569", lineHeight: 1.7, marginBottom: "1.75rem", fontSize: "15px" }}>
          Dưới đây là chính lời bạn nói về 7 ngày vừa qua, xếp theo hai lớp: trạng thái bạn cảm nhận và cách bạn tương tác với cơ thể. Không có điểm số, không có khỏe hay yếu, và những điều trái ngược nhau có thể cùng tồn tại.
        </p>

        {!any && (
          <div style={card}>
            <p style={{ color: "#192B43", fontWeight: 700, marginBottom: "6px" }}>Chưa đủ thông tin</p>
            <p style={{ color: "#475569", lineHeight: 1.7, fontSize: "15px" }}>Bạn đã chọn “chưa gặp / không nhớ” hoặc bỏ qua cả 12 câu nên mình chưa có gì để trình bày. Bạn có thể làm lại bất cứ lúc nào.</p>
          </div>
        )}

        {any && (
          <div style={{ display: "grid", gap: "14px" }}>
            {M03_LAYERS.map((layer) => (
              <div key={layer.label} style={{ display: "grid", gap: "14px" }}>
                <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", margin: "6px 0 -4px" }}>{layer.label}</p>
            {views.filter((v) => layer.dimensions.includes(v.key)).map((v) => (
              <section key={v.key} style={card} aria-labelledby={`dim-${v.key}`}>
                <h2 id={`dim-${v.key}`} style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.05rem", fontWeight: 800, marginBottom: "10px" }}>{v.label}</h2>
                {v.enough ? (
                  <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: "8px" }}>
                    {v.observations.map((o) => (
                      <li key={o.itemId} style={{ color: o.hasData ? "#1F3550" : "#94A3B8", lineHeight: 1.65, fontSize: "15px" }}>{o.text}</li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ color: "#94A3B8", fontSize: "15px", margin: 0 }}>Chưa đủ thông tin</p>
                )}
              </section>
            ))}
              </div>
            ))}
          </div>
        )}

        {any && (
          <div style={{ ...card, background: "#192B43", border: "none", marginTop: "14px" }}>
            <p style={{ color: "white", fontSize: "15px", lineHeight: 1.7, margin: 0 }}>{M03_HEALTH_NOTE}</p>
          </div>
        )}

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "1.75rem" }}>
          {fromUniverse ? (
            <a href="/khoang-troi-chung" style={btnGold}>Về tiểu hành tinh</a>
          ) : (
            <a href="/kham-pha" style={btnGold}>Khám phá tiếp</a>
          )}
          <a href={fromUniverse ? "/kham-pha" : "/khoang-troi-chung"} style={btnGhost}>{fromUniverse ? "Các bài khám phá" : "Bước vào vũ trụ"}</a>
          <button type="button" onClick={again} style={{ ...btnGhost, background: "none", cursor: "pointer" }}>Làm lại</button>
        </div>

        <p style={{ color: "#94A3B8", fontSize: "12px", lineHeight: 1.7, marginTop: "1.75rem" }}>
          Kết quả chỉ nằm trong trình duyệt của bạn ở phiên này; đóng tab là mất. Đây là công cụ tự khám phá thử nghiệm: không chẩn đoán, không điểm sức khỏe, không gán nhãn.
        </p>
      </div>
    </div>
  );
}

const card: React.CSSProperties = { background: "white", border: "1px solid #E7E2D6", borderRadius: "16px", padding: "1.25rem 1.4rem" };
const btnGold: React.CSSProperties = { display: "inline-block", background: "linear-gradient(135deg,#D2B67F,#B99A61)", color: "#192B43", padding: "14px 28px", borderRadius: "999px", fontSize: "15px", fontWeight: 700, textDecoration: "none", fontFamily: FONT, border: "none" };
const btnGhost: React.CSSProperties = { display: "inline-block", border: "1px solid #CBD5E1", color: "#192B43", padding: "14px 24px", borderRadius: "999px", fontSize: "15px", fontWeight: 600, textDecoration: "none", fontFamily: FONT };
