"use client";

import ResultShell from "@/components/kham-pha/ResultShell";
import Observations from "@/components/kham-pha/Observations";
import { M02_REFLECTION, buildDimensionViews, decodeResponses, encodeResponses, validateResult, type M02Result } from "@/data/modules/m02";
import { track } from "@/lib/track";
import { M02_POSTCARD_INVITE } from "@/data/modules/m02-postcard";

const FONT = "'Be Vietnam Pro', sans-serif";

export default function ResultPage() {
  return (
    <ResultShell<M02Result>
      moduleId="M02" resultKey="aimind_m02_result" draftKey="aimind_m02_draft" testPath="/kham-pha/thoi-tiet-cam-xuc" testName="Thời tiết cảm xúc"
      validate={validateResult} encode={(r) => encodeResponses(r.responses)} onView={() => track("m02_result_view")} postcard={M02_POSTCARD_INVITE}
      renderDetails={(_, code) => <Observations views={buildDimensionViews(decodeResponses(code) ?? [])} />}
      renderExtra={() => (
        <div style={{ background: "#192B43", borderRadius: "16px", padding: "1.25rem 1.4rem" }}>
          <p style={{ color: "#D8C59A", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "6px" }}>Câu hỏi cho bạn</p>
          <p style={{ color: "white", fontFamily: FONT, fontSize: "1.05rem", lineHeight: 1.6, margin: 0 }}>{M02_REFLECTION}</p>
        </div>
      )}
    />
  );
}
