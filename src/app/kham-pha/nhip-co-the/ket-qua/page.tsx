"use client";

import ResultShell from "@/components/kham-pha/ResultShell";
import { encodeResponses, validateResult, type M03Result } from "@/data/modules/m03";
import { track } from "@/lib/track";

export default function ResultPage() {
  return (
    <ResultShell<M03Result>
      moduleId="M03" resultKey="aimind_m03_result" draftKey="aimind_m03_draft" testPath="/kham-pha/nhip-co-the" testName="Nhịp cơ thể"
      validate={validateResult} encode={(r) => encodeResponses(r.responses)} onView={() => track("m03_result_view")}
    />
  );
}
