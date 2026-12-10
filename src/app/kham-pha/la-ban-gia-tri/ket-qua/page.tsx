"use client";

import { useEffect, useState } from "react";
import { buildView, validateResult, type M05Result } from "@/data/modules/m05";
import { track } from "@/lib/track";

const RESULT_KEY = "aimind_m05_result";
const FONT = "'Be Vietnam Pro', sans-serif";

export default function ResultPage() {
  const [state, setState] = useState<"loading" | "empty" | "ok">("loading");
  const [result, setResult] = useState<M05Result | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(RESULT_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (validateResult(parsed)) { setResult(parsed); setState("ok"); track("m05_result_view"); return; }
    } catch {}
    setState("empty");
  }, []);

  function again() {
    try { sessionStorage.removeItem(RESULT_KEY); sessionStorage.removeItem("aimind_m05_draft"); } catch {}
    window.location.href = "/kham-pha/la-ban-gia-tri";
  }

  function forget() {
    try { sessionStorage.removeItem(RESULT_KEY); } catch {}
    setResult(null); setState("empty");
  }

  const wrap: React.CSSProperties = { minHeight: "calc(100vh - 64px)", background: "#FAF9F6", padding: "2.5rem 1rem 4rem" };
  if (state === "loading") return <div style={wrap} />;

  if (state === "empty" || !result) {
    return (
      <div style={wrap}>
        <div style={{ maxWidth: "560px", margin: "0 auto", textAlign: "center" }}>
          <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.75rem" }}>Chưa có lựa chọn để hiển thị</h1>
          <p style={{ color: "#475569", lineHeight: 1.7, marginBottom: "1.5rem" }}>Kết quả chỉ được giữ tạm trong trình duyệt ở phiên này. Bạn có thể bắt đầu lại, chỉ mất vài phút.</p>
          <a href="/kham-pha/la-ban-gia-tri" style={btnGold}>Mở La bàn giá trị</a>
        </div>
      </div>
    );
  }

  const v = buildView(result);
  const fromUniverse = result.entryContext === "universe";

  return (
    <div style={wrap}>
      <div style={{ maxWidth: "680px", margin: "0 auto" }}>
        <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Đảo Trí · La bàn giá trị</p>
        <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.5rem,4.5vw,2rem)", fontWeight: 800, lineHeight: 1.3, marginBottom: "0.75rem" }}>
          Đây là điều bạn đã chọn và ghi lại
        </h1>
        <p style={{ color: "#475569", lineHeight: 1.7, marginBottom: "1.75rem", fontSize: "15px" }}>
          Trang này chỉ nhắc lại lựa chọn của chính bạn ở thời điểm này. Không có điểm, không có xếp loại. Một giá trị bạn không chọn không có nghĩa là nó không quan trọng với bạn.
        </p>

        <section style={card} aria-labelledby="m05-valued">
          <h2 id="m05-valued" style={h2}>Những điều bạn coi trọng</h2>
          {v.valuedNote ? (
            <p style={{ color: "#64748B", fontSize: "15px", margin: 0 }}>{v.valuedNote}</p>
          ) : (
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "10px" }}>
              {v.valued.map((x) => (
                <li key={x.label} style={{ lineHeight: 1.6 }}>
                  <strong style={{ color: "#192B43" }}>{x.label}</strong>
                  {x.text ? <span style={{ color: "#475569" }}>: {x.text}</span> : <span style={{ color: "#94A3B8", fontSize: "13px" }}> (điều bạn tự đặt tên)</span>}
                </li>
              ))}
            </ul>
          )}
        </section>

        {(v.priorities.length > 0 || v.priorityNote) && (
          <section style={{ ...card, marginTop: "14px" }} aria-labelledby="m05-prio">
            <h2 id="m05-prio" style={h2}>Ưu tiên hiện tại</h2>
            {v.priorities.length > 0 ? (
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {v.priorities.map((p) => (
                  <li key={p} style={{ background: "#F1EBDD", borderRadius: "999px", padding: "8px 16px", color: "#192B43", fontWeight: 700, fontSize: "15px" }}>{p}</li>
                ))}
              </ul>
            ) : (
              <p style={{ color: "#64748B", fontSize: "15px", margin: 0 }}>{v.priorityNote}</p>
            )}
            {v.priorities.length > 1 && <p style={{ color: "#94A3B8", fontSize: "13px", margin: "10px 0 0" }}>Các ưu tiên được xếp theo thứ tự thẻ, không theo mức quan trọng.</p>}
          </section>
        )}

        {v.reflections.length > 0 && (
          <section style={{ ...card, marginTop: "14px" }} aria-labelledby="m05-refl">
            <h2 id="m05-refl" style={h2}>Điều bạn muốn suy ngẫm thêm</h2>
            {v.reflections.map((r) => (
              <div key={r.question} style={{ marginBottom: "12px" }}>
                <p style={{ color: "#64748B", fontSize: "13px", lineHeight: 1.6, margin: "0 0 4px" }}>{r.question}</p>
                <p style={{ color: "#1F3550", fontSize: "15px", lineHeight: 1.7, margin: 0, whiteSpace: "pre-wrap" }}>{r.answer}</p>
              </div>
            ))}
          </section>
        )}

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "1.75rem" }}>
          {fromUniverse ? <a href="/khoang-troi-chung" style={btnGold}>Về tiểu hành tinh</a> : <a href="/kham-pha" style={btnGold}>Khám phá tiếp</a>}
          <a href={fromUniverse ? "/kham-pha" : "/khoang-troi-chung"} style={btnGhost}>{fromUniverse ? "Các bài khám phá" : "Bước vào vũ trụ"}</a>
          <button type="button" onClick={again} style={{ ...btnGhost, background: "none", cursor: "pointer" }}>Làm lại</button>
        </div>

        <p style={{ color: "#94A3B8", fontSize: "12px", lineHeight: 1.7, marginTop: "1.75rem" }}>
          Lựa chọn và ghi chú của bạn chỉ nằm trong trình duyệt ở phiên này; đóng tab là mất.{" "}
          <button type="button" onClick={forget} style={{ background: "none", border: "none", padding: 0, color: "#64748B", textDecoration: "underline", cursor: "pointer", fontSize: "12px" }}>Xóa ngay</button>
        </p>
      </div>
    </div>
  );
}

const card: React.CSSProperties = { background: "white", border: "1px solid #E7E2D6", borderRadius: "16px", padding: "1.25rem 1.4rem" };
const h2: React.CSSProperties = { color: "#192B43", fontFamily: FONT, fontSize: "1.05rem", fontWeight: 800, marginBottom: "10px" };
const btnGold: React.CSSProperties = { display: "inline-block", background: "linear-gradient(135deg,#D2B67F,#B99A61)", color: "#192B43", padding: "14px 28px", borderRadius: "999px", fontSize: "15px", fontWeight: 700, textDecoration: "none", fontFamily: FONT, border: "none" };
const btnGhost: React.CSSProperties = { display: "inline-block", border: "1px solid #CBD5E1", color: "#192B43", padding: "14px 24px", borderRadius: "999px", fontSize: "15px", fontWeight: 600, textDecoration: "none", fontFamily: FONT };
