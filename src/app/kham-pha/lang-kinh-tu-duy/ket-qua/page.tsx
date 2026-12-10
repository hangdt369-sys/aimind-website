"use client";

import ResultShell from "@/components/kham-pha/ResultShell";
import { buildGroups, decodeResponses, encodeResponses, validateResult, type M06Result } from "@/data/modules/m06";
import { track } from "@/lib/track";

export default function ResultPage() {
  return (
    <ResultShell<M06Result>
      moduleId="M06" resultKey="aimind_m06_result" draftKey="aimind_m06_draft" testPath="/kham-pha/lang-kinh-tu-duy" testName="Lăng kính tư duy"
      validate={validateResult} encode={(r) => encodeResponses(r.responses)} onView={() => track("m06_result_view")}
      renderDetails={(_, code) => (
        <div style={{ display: "grid", gap: "14px" }}>
          {buildGroups(decodeResponses(code) ?? []).map((g) => (
            <div key={g.key}>
              <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "4px" }}>{g.label}</p>
              {g.scenarios.map((s) => (
                <div key={s.id} style={{ marginBottom: "8px" }}>
                  <p style={{ color: "#192B43", fontWeight: 700, fontSize: "14px", margin: "0 0 2px" }}>{s.title}</p>
                  <p style={{ color: "#1F3550", fontSize: "14px", lineHeight: 1.6, margin: 0 }}>Bước 1: {s.choice1}</p>
                  <p style={{ color: "#1F3550", fontSize: "14px", lineHeight: 1.6, margin: 0 }}>Bước 2: {s.choice2}</p>
                  <p style={{ color: "#64748B", fontSize: "13px", fontStyle: "italic", margin: "2px 0 0" }}>Câu hỏi luyện tập: {s.practice}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    />
  );
}
