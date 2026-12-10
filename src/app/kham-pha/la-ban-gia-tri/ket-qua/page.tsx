"use client";

import ResultShell from "@/components/kham-pha/ResultShell";
import { M05_CARDS, buildView, decodeChoices, encodeChoices, validateResult, type M05Result } from "@/data/modules/m05";
import { track } from "@/lib/track";

const FONT = "'Be Vietnam Pro', sans-serif";
const small: React.CSSProperties = { color: "#B99A61", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" };

export default function ResultPage() {
  return (
    <ResultShell<M05Result>
      moduleId="M05" resultKey="aimind_m05_result" draftKey="aimind_m05_draft" testPath="/kham-pha/la-ban-gia-tri" testName="La bàn giá trị"
      validate={validateResult}
      encode={(r) => encodeChoices(r.selected_ids, r.priority_ids?.filter((k) => !k.startsWith("custom:")) ?? [])}
      onView={() => track("m05_result_view")}
      renderExtra={(r) => {
        if (!r) return null;
        const v = buildView(r);
        const custom = v.valued.filter((x) => x.custom);
        const customPrio = (r.priority_ids ?? []).filter((k) => k.startsWith("custom:")).length > 0;
        if (!custom.length && !v.reflections.length) return null;
        return (
          <section style={{ background: "white", border: "1px solid #E7E2D6", borderRadius: "16px", padding: "1.25rem 1.4rem", display: "grid", gap: "12px" }}>
            <h2 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.15rem", fontWeight: 800, margin: 0 }}>Điều bạn tự viết</h2>
            {custom.length > 0 && (
              <div>
                <p style={small}>Thẻ riêng của bạn{customPrio ? " (có trong ưu tiên)" : ""}</p>
                <p style={{ color: "#1F3550", fontSize: "15px", margin: 0 }}>{custom.map((c) => c.label).join(", ")}</p>
              </div>
            )}
            {v.reflections.map((x) => (
              <div key={x.question}>
                <p style={{ color: "#64748B", fontSize: "13px", marginBottom: "4px" }}>{x.question}</p>
                <p style={{ color: "#1F3550", fontSize: "15px", lineHeight: 1.7, margin: 0, whiteSpace: "pre-wrap" }}>{x.answer}</p>
              </div>
            ))}
            <p style={{ color: "#94A3B8", fontSize: "12px", margin: 0 }}>Phần bạn tự viết chỉ nằm trong trình duyệt này, không có trong link kết quả hay email.</p>
          </section>
        );
      }}
      renderDetails={(_, code) => {
        const c = decodeChoices(code);
        if (!c) return null;
        return (
          <div style={{ display: "grid", gap: "8px" }}>
            {M05_CARDS.filter((x) => c.selected.includes(x.id)).map((x) => (
              <p key={x.id} style={{ color: "#1F3550", fontSize: "14px", lineHeight: 1.6, margin: 0 }}>
                <strong>{x.name}</strong>{c.priorities.includes(x.id) ? " ★ ưu tiên" : ""} · <span style={{ color: "#64748B" }}>{x.text}</span>
              </p>
            ))}
            {c.selected.length === 0 && <p style={{ color: "#94A3B8", fontSize: "14px", margin: 0 }}>Bạn chưa chọn thẻ có sẵn nào.</p>}
          </div>
        );
      }}
    />
  );
}
