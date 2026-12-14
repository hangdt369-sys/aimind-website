"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { buildModel } from "@/lib/kham-pha/models";
import { luuManhGhep } from "@/lib/kham-pha/luu-manh-ghep";

// Link "Xem mảnh ghép này trên tiểu hành tinh của bạn" trong email: lưu mảnh ghép vào máy đang mở
// (để mở được trên thiết bị khác), rồi đưa tới đúng mảnh ghép trong vũ trụ 3D.
function MoManhGhep() {
  const params = useSearchParams();
  const [loi, setLoi] = useState(false);
  useEffect(() => {
    const model = buildModel(params.get("bai"), params.get("r"));
    const manh = model ? luuManhGhep(model) : null;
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
