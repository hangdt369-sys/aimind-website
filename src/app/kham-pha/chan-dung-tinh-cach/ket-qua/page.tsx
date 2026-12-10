"use client";

import ResultShell from "@/components/kham-pha/ResultShell";
import { buildTraitViews, decodeResponses, encodeResponses, validateResult, type M04Result } from "@/data/modules/m04";
import { track } from "@/lib/track";

export default function ResultPage() {
  return (
    <ResultShell<M04Result>
      moduleId="M04" resultKey="aimind_m04_result" draftKey="aimind_m04_draft" testPath="/kham-pha/chan-dung-tinh-cach" testName="Chân dung tính cách"
      validate={validateResult} encode={(r) => encodeResponses(r.responses)} onView={() => track("m04_result_view")}
      renderDetails={(_, code) => (
        <div style={{ display: "grid", gap: "12px" }}>
          {buildTraitViews(decodeResponses(code) ?? []).map((t) => (
            <div key={t.key}>
              <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" }}>{t.label}</p>
              <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: "4px" }}>
                {t.answers.map((a) => <li key={a.itemId} style={{ color: "#1F3550", fontSize: "14px", lineHeight: 1.6 }}>{a.text} <span style={{ color: "#64748B" }}>· {a.choice}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
    />
  );
}
