"use client";

import { useEffect, useState, type ReactNode } from "react";
import ResultView, { type PostcardInvite } from "@/components/kham-pha/ResultView";
import { buildModel, type ModuleId } from "@/lib/kham-pha/models";

const FONT = "'Be Vietnam Pro', sans-serif";

// Đọc kết quả từ link (?r=mã) hoặc từ phiên trình duyệt, rồi hiển thị theo khuôn chung.
export default function ResultShell<T>({ moduleId, resultKey, draftKey, testPath, testName, validate, encode, renderDetails, renderExtra, onView, postcard, postcardNotice }: {
  moduleId: ModuleId;
  resultKey: string;
  draftKey: string;
  testPath: string;
  testName: string;
  validate: (raw: unknown) => raw is T;
  encode: (r: T) => string;
  renderDetails?: (r: T | null, code: string) => ReactNode;
  renderExtra?: (r: T | null, code: string) => ReactNode;
  onView: () => void;
  postcard?: PostcardInvite;
  postcardNotice?: (tonight: boolean) => string;
}) {
  const [state, setState] = useState<"loading" | "empty" | "ok">("loading");
  const [code, setCode] = useState("");
  const [stored, setStored] = useState<T | null>(null);
  const [fromLink, setFromLink] = useState(false);
  const [fromUniverse, setFromUniverse] = useState(false);

  useEffect(() => {
    try {
      const c = new URLSearchParams(window.location.search).get("r");
      if (c && buildModel(moduleId, c)) {
        setCode(c); setFromLink(true); setState("ok"); onView();
        return;
      }
      const raw = sessionStorage.getItem(resultKey);
      const parsed = raw ? JSON.parse(raw) : null;
      if (validate(parsed)) {
        setStored(parsed); setCode(encode(parsed));
        setFromUniverse((parsed as { entryContext?: string }).entryContext === "universe");
        setState("ok"); onView();
        return;
      }
    } catch {}
    setState("empty");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function again() {
    try { sessionStorage.removeItem(resultKey); sessionStorage.removeItem(draftKey); } catch {}
    window.location.href = testPath;
  }

  if (state === "loading") return <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAF9F6" }} />;
  const model = state === "ok" ? buildModel(moduleId, code) : null;
  if (!model) {
    return (
      <div style={{ minHeight: "calc(100vh - 64px)", background: "#FAF9F6", padding: "2.5rem 1rem 4rem" }}>
        <div style={{ maxWidth: "560px", margin: "0 auto", textAlign: "center" }}>
          <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.75rem" }}>Chưa có câu trả lời để hiển thị</h1>
          <p style={{ color: "#475569", lineHeight: 1.7, marginBottom: "1.5rem" }}>Có thể bạn đã đóng tab hoặc mở trang này trên máy khác. Nếu đã gửi kết quả về email, hãy mở link trong thư. Hoặc làm lại, chỉ mất vài phút.</p>
          <a href={testPath} style={{ display: "inline-block", background: "linear-gradient(135deg,#D2B67F,#B99A61)", color: "#192B43", padding: "13px 24px", borderRadius: "999px", fontSize: "15px", fontWeight: 700, textDecoration: "none", fontFamily: FONT }}>Làm {testName}</a>
        </div>
      </div>
    );
  }
  return <ResultView model={model} fromUniverse={fromUniverse} fromLink={fromLink} onAgain={again} details={renderDetails?.(stored, code)} extra={renderExtra?.(stored, code)} postcard={postcard} postcardNotice={postcardNotice} />;
}
