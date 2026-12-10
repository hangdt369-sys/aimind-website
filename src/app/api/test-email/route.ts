import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getReplyTo, isEmailConfigured, sendEmail } from "@/lib/email";

export const dynamic = "force-dynamic";

const noStoreHeaders = { "Cache-Control": "no-store" };

// ─── PROTECTED: Debug endpoint — chỉ dùng nội bộ ────────────────────────────
// Yêu cầu header: x-admin-secret = ADMIN_SECRET env var
// Nếu không có header đúng → trả về 404 (không lộ endpoint tồn tại)

export async function GET(request: NextRequest) {
  // Guard: kiểm tra secret header trước
  const adminSecret = process.env.ADMIN_SECRET;
  const providedSecret = request.headers.get("x-admin-secret");

  if (!adminSecret || providedSecret !== adminSecret) {
    return NextResponse.json(
      { error: "Not found" },
      { status: 404, headers: noStoreHeaders },
    );
  }

  if (!isEmailConfigured()) {
    return NextResponse.json(
      { error: "Email test unavailable" },
      { status: 500, headers: noStoreHeaders },
    );
  }

  try {
    const provider = await sendEmail({
      fromName: "AIMIND Test",
      to: getReplyTo(),
      subject: "✅ AIMIND Email Test",
      html: "<p>Email đang hoạt động đúng!</p>",
      tag: "kiem-tra",
    });

    return NextResponse.json(
      { success: true, provider },
      { headers: noStoreHeaders },
    );
  } catch {
    return NextResponse.json(
      { error: "Email test failed" },
      { status: 500, headers: noStoreHeaders },
    );
  }
}
