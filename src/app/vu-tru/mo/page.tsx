"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { buildModel } from "@/lib/kham-pha/models";
import { luuManhGhep, luuManhGhepM02 } from "@/lib/kham-pha/luu-manh-ghep";
import { M02_PROFILES } from "@/data/modules/m02-profiles";
import { luuKetQua } from "@/lib/kham-pha/lan-truoc";
import { M02_RESULT_KEY, M02_VERSION, computeOutcome, decodeResponses, validateResult } from "@/data/modules/m02";

// Thời tiết cảm xúc (M02) giữ kết quả theo khuôn riêng (aimind_m02_result), vũ trụ đọc khuôn đó cho mảnh ghép Cảm xúc.
function luuM02(code: string | null): boolean {
  const responses = decodeResponses(code);
  if (!responses) return false;
  const now = new Date().toISOString();
  const rec = { moduleId: "M02" as const, version: M02_VERSION, sessionId: "email", startedAt: now, completedAt: now, entryContext: "web" as const, responses };
  if (!validateResult(rec)) return false;
  try {
    const cur = JSON.parse(localStorage.getItem(M02_RESULT_KEY) || "null") as unknown;
    // Chỉ ghi khi máy này chưa có kết quả M02 hoặc có kết quả khác, để "lần trước" vẫn đúng.
    if (!validateResult(cur) || JSON.stringify(cur.responses) !== JSON.stringify(responses)) {
      luuKetQua(M02_RESULT_KEY, { ...rec, answeredAt: rec.completedAt });
    }
  } catch {}
  const outcome = computeOutcome(responses);
  if (outcome.profile && code) luuManhGhepM02(code, M02_PROFILES[outcome.profile].name);
  return true;
}

// Link "Xem mảnh ghép này trên tiểu hành tinh của bạn" trong email: lưu mảnh ghép vào máy đang mở
// (để mở được trên thiết bị khác), rồi đưa tới đúng mảnh ghép trong vũ trụ 3D.
function MoManhGhep() {
  const params = useSearchParams();
  const [loi, setLoi] = useState(false);
  useEffect(() => {
    const bai = params.get("bai");
    const model = bai === "M02" ? null : buildModel(bai, params.get("r"));
    const manh = bai === "M02" ? (luuM02(params.get("r")) ? "t4" : null) : model ? luuManhGhep(model) : null;
    if (!manh) {
      setLoi(true);
      return;
    }
    window.location.replace(`/vu-tru#manh=${manh}`);
  }, [params]);
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#060A1B", color: "#F1F0FF", padding: "2rem", textAlign: "center", fontFamily: "'Be Vietnam Pro', sans-serif" }}>
      {loi ? (
        <p>
          Link này chưa mở được mảnh ghép. <a href="/vu-tru#tieu-hanh-tinh" style={{ color: "#F4D69A" }}>Về tiểu hành tinh của bạn →</a>
        </p>
      ) : (
        <p>Đang mở mảnh ghép trên tiểu hành tinh của bạn…</p>
      )}
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <MoManhGhep />
    </Suspense>
  );
}
