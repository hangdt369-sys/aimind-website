import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getReplyTo, isEmailConfigured, sendEmail } from "@/lib/email";
import { khungEmail } from "@/lib/email-khung";
import { tenManhGhep } from "@/data/manh-ghep";
import { clientIp, isRateLimited, isSameOrigin } from "@/lib/rate-limit";
import { isConsistentSummary, type ResultStatus } from "@/lib/utils";
import { practices, SESSION_PARAM, type PracticeSession } from "@/data/practices";
import { archetypes } from "@/data/archetypes";
import type { ArchetypeKey } from "@/types";
import { M01_NGAY_LAM_LAI, NHAC_LAM_LAI_TEXT } from "@/data/nhac-lam-lai";
import { henNhac, ngayDeDoc, ngayVN } from "@/lib/nhac-lam-lai";

// Chống lợi dụng trang để gửi email hàng loạt tới người lạ.
const IP_LIMIT = 5; // tối đa 5 lần gửi…
const IP_WINDOW_MS = 10 * 60 * 1000; // …trong 10 phút cho mỗi địa chỉ IP
const EMAIL_LIMIT = 3; // tối đa 3 thư…
const EMAIL_WINDOW_MS = 24 * 60 * 60 * 1000; // …mỗi ngày cho mỗi địa chỉ email

// ─── API: Gửi email kết quả ──────────────────────────────────────────────────
// Gửi qua Brevo (BREVO_API_KEY, từ hello@aimind.com.vn); Gmail SMTP
// (GMAIL_USER / GMAIL_PASS) làm dự phòng. Xem src/lib/email.ts.

const ARCHETYPE_LABELS: Record<string, { name: string; desc: string; gift: string; challenge: string }> = {
  "lo-au": {
    name: "Lo Âu",
    desc: "Câu trả lời hiện tại gợi ý rằng bạn có thể nhạy cảm với dấu hiệu xa cách, điều chưa chắc chắn hoặc khả năng một mối quan hệ không còn an toàn như trước.",
    gift: "Bạn có thể chú ý sớm đến những thay đổi trong mối quan hệ và chủ động tìm kiếm kết nối khi cảm thấy bất an.",
    challenge: "Hãy quan sát lúc nhu cầu được trấn an xuất hiện và thử phân biệt điều đang xảy ra với kịch bản bạn đang lo lắng.",
  },
  "ne-tranh": {
    name: "Né Tránh",
    desc: "Câu trả lời hiện tại gợi ý rằng bạn có thể coi trọng không gian cá nhân và có xu hướng tạo khoảng cách hoặc tự xử lý khi cảm thấy áp lực.",
    gift: "Bạn có thể tự chủ, tập trung vào giải pháp và nhận biết khá rõ nhu cầu về không gian riêng.",
    challenge: "Hãy quan sát lúc bạn muốn lùi lại để phân biệt mình đang cần không gian, sự rõ ràng hay một cách kết nối an toàn hơn.",
  },
  "kiem-soat": {
    name: "Kiểm Soát",
    desc: "Câu trả lời hiện tại gợi ý rằng bạn có thể coi trọng sự rõ ràng, kế hoạch và khả năng dự đoán điều sẽ xảy ra.",
    gift: "Bạn có thể lập kế hoạch kỹ, chú ý đến rủi ro và tập trung vào giải pháp khi gặp khó khăn.",
    challenge: "Hãy quan sát khi nào việc chuẩn bị đang hỗ trợ bạn và khi nào nhu cầu chắc chắn khiến bạn khó linh hoạt trước thay đổi.",
  },
  "hy-sinh": {
    name: "Hy Sinh",
    desc: "Câu trả lời hiện tại gợi ý rằng bạn có thể thường chú ý đến nhu cầu của người khác và đôi khi thấy khó nói không hoặc ưu tiên bản thân.",
    gift: "Bạn sẵn sàng quan tâm, hỗ trợ người khác và coi trọng sự gắn kết trong các mối quan hệ.",
    challenge: "Hãy quan sát khi nào bạn giúp vì thật sự muốn và khi nào bạn đồng ý vì cảm thấy có lỗi hoặc lo người khác thất vọng.",
  },
  "tu-huy": {
    name: "Tự Cản Mình",
    desc: "Câu trả lời hiện tại gợi ý rằng bạn có thể trì hoãn, mất đà hoặc làm gián đoạn tiến trình khi điều mình muốn trở nên quan trọng.",
    gift: "Bạn có thể bắt đầu bằng việc nhận ra những thời điểm mình mất đà và nhìn thẳng vào điều mình muốn thay đổi.",
    challenge: "Nguyên nhân có thể khác nhau. Hãy xem những cảm xúc hoặc suy nghĩ xuất hiện trước lúc trì hoãn như giả thuyết để quan sát, không phải kết luận đã được chứng minh.",
  },
  "can-bang": {
    name: "Cân Bằng",
    desc: "Câu trả lời hiện tại cho thấy bạn đã chọn nhiều cách phản ứng tương đối linh hoạt hoặc phù hợp với hoàn cảnh.",
    gift: "Bạn có thể cân nhắc phản hồi, điều chỉnh mục tiêu hoặc giao tiếp rõ ràng trong nhiều tình huống.",
    challenge: "Điểm Cân Bằng không có nghĩa bạn không có xu hướng khác. Hãy tiếp tục quan sát những bối cảnh khiến một phản ứng cụ thể trở nên rõ hơn.",
  },
};

// Thứ tự 6 xu hướng trong link tiểu hành tinh (#n=...). Phải khớp KEYS trong scene.js.
const KEY_ORDER = ["lo-au", "ne-tranh", "kiem-soat", "hy-sinh", "tu-huy", "can-bang"] as const;
const QUESTION_COUNT = 12;
const MAX_PER_KEY = 8;

/** Kết quả bản 12 câu: số lần chọn mỗi xu hướng và các xu hướng được gọi tên. */
interface CountResult {
  counts: number[];
  top: string[];
  status: ResultStatus;
}

function joinNames(keys: string[]): string {
  const names = keys.map((k) => ARCHETYPE_LABELS[k]?.name ?? k);
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} và ${names[names.length - 1]}`;
}

function parseCountResult(body: { counts?: unknown; top?: unknown; status?: unknown }, archetypeKey: string): CountResult | null {
  const { counts, top, status } = body;
  if (
    !Array.isArray(counts) ||
    counts.length !== KEY_ORDER.length ||
    !counts.every((n) => Number.isInteger(n) && n >= 0 && n <= MAX_PER_KEY) ||
    counts.reduce((sum: number, n: number) => sum + n, 0) !== QUESTION_COUNT
  ) {
    return null;
  }
  if (
    !Array.isArray(top) ||
    top.length < 1 ||
    !top.every((k) => typeof k === "string" && (KEY_ORDER as readonly string[]).includes(k)) ||
    new Set(top).size !== top.length ||
    top[0] !== archetypeKey
  ) {
    return null;
  }
  const scores = Object.fromEntries(KEY_ORDER.map((k, i) => [k, counts[i] as number])) as Record<string, number>;
  if (!isConsistentSummary(scores, { status, top })) return null;
  return { counts: counts as number[], top: top as string[], status: status as ResultStatus };
}

const noStoreHeaders = { "Cache-Control": "no-store" };
const MAX_REQUEST_BYTES = 10_000;

function createHannaEmail(
  email: string,
  phone: string,
  archetypeKey: string,
  archetypeName: string,
  timestamp: string
): string {
  const a = ARCHETYPE_LABELS[archetypeKey];
  // archetypeName ở đây do máy chủ ghép từ tên đã biết, không lấy chữ khách gửi lên.
  const name = archetypeName || a?.name || archetypeKey;
  return `
<div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px">
  <div style="background:#192B43;border-radius:12px;padding:24px;color:white;margin-bottom:24px">
    <p style="color:#D8C59A;font-size:12px;margin:0 0 8px;text-transform:uppercase;letter-spacing:0.1em">AIMIND — Khách mới</p>
    <h2 style="margin:0;font-size:20px">Mô thức: ${name}</h2>
    <p style="color:#94A3B8;font-size:13px;margin:8px 0 0">${timestamp}</p>
  </div>

  <table style="width:100%;border-collapse:collapse;margin-bottom:24px">
    <tr><td style="padding:12px;border:1px solid #E7E2D6;background:#FAF9F6;font-weight:600;width:120px">Email</td><td style="padding:12px;border:1px solid #E7E2D6">${email}</td></tr>
    <tr><td style="padding:12px;border:1px solid #E7E2D6;background:#FAF9F6;font-weight:600">Điện thoại</td><td style="padding:12px;border:1px solid #E7E2D6">${phone || "Chưa cung cấp"}</td></tr>
    <tr><td style="padding:12px;border:1px solid #E7E2D6;background:#FAF9F6;font-weight:600">Mô thức</td><td style="padding:12px;border:1px solid #E7E2D6"><strong>${name}</strong> (${archetypeKey})</td></tr>
  </table>

  <div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:8px;padding:16px;margin-bottom:16px">
    <p style="margin:0;font-size:14px;color:#166534">✅ Chỉ liên hệ để hỗ trợ nội dung khách đã yêu cầu. Không gửi nội dung tiếp thị nếu chưa có sự đồng ý riêng.</p>
  </div>

  <p style="color:#94A3B8;font-size:12px;text-align:center">AIMIND · aimind.hcm@gmail.com</p>
</div>`;
}

function createCustomerEmail(
  archetypeKey: string,
  archetypeName: string,
  appUrl: string,
  secondaryKey = "",
  result: CountResult | null = null,
  ngayHen: string | null = null,
): string {
  // Bản 12 câu: link mang số lần chọn (không phải %) và thứ tự các xu hướng được gọi tên.
  const planetUrl = result
    ? `${appUrl}/vu-tru#n=${result.counts.join("-")}.${result.top.join(".")}&manh=t1`
    : `${appUrl}/vu-tru#r=${archetypeKey}${secondaryKey ? `.${secondaryKey}` : ""}&manh=t1`;
  const a = ARCHETYPE_LABELS[archetypeKey];
  // Một điểm bắt đầu (chị Hằng duyệt 14/12): gọi tên xu hướng đầu, các xu hướng sát nhau chỉ nhắc kèm.
  const also = result ? result.top.slice(1) : [];
  const name = a?.name || archetypeName || archetypeKey;
  const heading =
    result && result.status !== "mot" ? "Điều nổi bật nhất lúc này:" : "Mô thức nổi bật trong câu trả lời:";
  // % = số lần chọn / 8 (chị Hằng duyệt 14/12: giữ %, không kèm câu trả lời đã chọn).
  const pctOf = (k: string) =>
    result ? Math.round((result.counts[KEY_ORDER.indexOf(k as (typeof KEY_ORDER)[number])] / MAX_PER_KEY) * 100) : 0;
  const othersLine =
    result && also.length
      ? `Cũng đang có mặt: ${also.map((k) => `${ARCHETYPE_LABELS[k]?.name ?? k} ${pctOf(k)}%`).join(" · ")}`
      : "";
  // Một việc nhỏ hôm nay: câu đầu của buổi đang diễn ra theo giờ Việt Nam.
  const vnHour = new Date(Date.now() + 7 * 3600_000).getUTCHours();
  const session: PracticeSession = vnHour < 11 ? "morning" : vnHour < 17 ? "pattern" : "evening";
  const practice = practices[archetypeKey] ?? practices["can-bang"];
  const todayPrompt = practice[session][0];
  const journalUrl = `${appUrl}/thuc-hanh?mo-thuc=${archetypeKey}&buoi=${SESSION_PARAM[session]}`;
  const info = ARCHETYPE_LABELS[archetypeKey];
  // Bản diễn giải chi tiết (chị Hằng 14/12: trang kết quả gọn, email là nơi đọc kỹ).
  const prof = archetypes[archetypeKey as ArchetypeKey];
  const li = (items: string[]) =>
    items.map((t) => `<li style="margin:0 0 6px">${t}</li>`).join("");
  const noiDung = `
  <div style="background:linear-gradient(135deg,#1F3550,#192B43);border-radius:16px;padding:32px;color:white;text-align:center;margin-bottom:20px">
    <p style="color:#D8C59A;font-size:12px;margin:0 0 12px;text-transform:uppercase;letter-spacing:0.1em">${tenManhGhep("t1")} · Bản đồ nội tâm</p>
    <h1 style="margin:0;font-size:22px;font-weight:800">${heading}</h1>
    <h2 style="margin:8px 0 0;font-size:30px;font-weight:900;color:#D8C59A">${name}</h2>
    ${result ? `<p style="margin:8px 0 0;font-size:36px;font-weight:900;color:#D8C59A">${pctOf(archetypeKey)}%</p>` : ""}
    ${othersLine ? `<p style="color:#CBD5E1;font-size:14px;margin:14px 0 0">${othersLine}</p>` : ""}
  </div>

  <div style="background:#192B43;border-radius:12px;padding:22px;margin-bottom:16px">
    <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:#D8C59A;text-transform:uppercase;letter-spacing:0.1em">Một việc nhỏ hôm nay</p>
    <p style="margin:0 0 6px;font-size:17px;font-weight:800;color:white;line-height:1.5">${todayPrompt.prompt}</p>
    <p style="margin:0 0 16px;font-size:13px;color:#CBD5E1;line-height:1.6">${todayPrompt.subtext}</p>
    <a href="${journalUrl}" style="display:inline-block;background:#B99A61;color:#192B43;padding:11px 24px;border-radius:999px;text-decoration:none;font-weight:800;font-size:14px">Viết vào nhật ký →</a>
    <p style="margin:14px 0 0;font-size:12px;color:#94A3B8;line-height:1.6">Nhật ký quan sát ${name}: 3 buổi mỗi ngày, dùng miễn phí, câu trả lời chỉ lưu trên máy bạn.</p>
  </div>

  <div style="border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:24px;text-align:center">
    <p style="margin:0 0 8px;font-size:15px;color:#192B43">🗓️ ${M01_NGAY_LAM_LAI} ngày nữa làm lại để xem % của bạn đổi thế nào.</p>
    ${ngayHen ? `<p style="margin:0 0 8px;font-size:13px;color:#64748B">Ngày hẹn: <strong style="color:#192B43">${ngayDeDoc(ngayHen)}</strong>. ${NHAC_LAM_LAI_TEXT.daHen}</p>` : ""}
    <a href="${appUrl}/kham-pha/ban-do-noi-tam" style="color:#B99A61;font-size:14px;font-weight:700">Làm lại Bản đồ nội tâm →</a>
  </div>

  <p style="color:#B99A61;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 10px">Diễn giải chi tiết</p>
  ${info ? `
  <p style="color:#192B43;font-size:15px;line-height:1.8;margin:0 0 16px">${info.desc}</p>
  <div style="border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:12px">
    <p style="color:#192B43;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 8px">Nguồn lực có thể đi cùng xu hướng này</p>
    <p style="color:#192B43;font-size:14px;line-height:1.75;margin:0">${info.gift}</p>
    ${prof ? `<ul style="color:#192B43;font-size:14px;line-height:1.7;margin:10px 0 0;padding-left:18px">${li(prof.strengths)}</ul>` : ""}
  </div>
  <div style="border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:24px">
    <p style="color:#192B43;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 8px">Điều bạn có thể quan sát tiếp</p>
    <p style="color:#192B43;font-size:14px;line-height:1.75;margin:0">${info.challenge}</p>
  </div>` : ""}

  ${prof ? `
  <div style="border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:12px">
    <p style="color:#192B43;font-size:14px;font-weight:700;margin:0 0 10px">Biểu hiện bạn có thể nhận ra trong chính mình</p>
    <ul style="color:#192B43;font-size:14px;line-height:1.7;margin:0;padding-left:18px">${li(prof.behaviorPattern)}</ul>
  </div>
  <div style="border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:12px">
    <p style="color:#192B43;font-size:14px;font-weight:700;margin:0 0 8px">Một cách để hiểu xu hướng này</p>
    <p style="color:#192B43;font-size:14px;line-height:1.75;margin:0 0 12px">${prof.coreWound}</p>
    <p style="color:#192B43;font-size:14px;font-weight:700;margin:0 0 8px">Điều có thể xuất hiện</p>
    <p style="color:#192B43;font-size:14px;line-height:1.75;margin:0">${prof.hiddenFear}</p>
  </div>

` : ""}

  <div style="background:#192B43;border-radius:12px;padding:20px;margin-bottom:20px">
    <p style="color:#CBD5E1;font-size:13px;font-weight:700;margin:0 0 8px">📖 Cách dùng nhật ký quan sát</p>
    <ul style="color:#94A3B8;font-size:13px;line-height:1.8;margin:0;padding-left:18px">
      <li>Dùng <strong style="color:white">3 lần mỗi ngày</strong>: sáng – giữa ngày – tối</li>
      <li>Viết thật, không cần hoàn hảo — không ai đọc câu trả lời của bạn</li>
      <li>Viết mỗi ngày một chút; <strong style="color:white">${M01_NGAY_LAM_LAI} ngày</strong> sau làm lại Bản đồ nội tâm để xem % đổi thế nào</li>
      <li>Câu trả lời tự lưu trên máy bạn dùng để viết, không gửi đi đâu</li>
    </ul>
    <a href="${journalUrl}" style="display:inline-block;margin-top:12px;background:#B99A61;color:#192B43;padding:9px 20px;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px">Mở nhật ký thực hành →</a>
  </div>

  <div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:20px;text-align:center">
    <p style="margin:0 0 10px;font-size:13px;color:#192B43">Tiểu hành tinh của bạn, mở được trên mọi thiết bị:</p>
    <a href="${planetUrl}" style="display:inline-block;background:#192B43;color:white;padding:10px 22px;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px">Xem mảnh ghép này trên tiểu hành tinh của bạn →</a>
  </div>

  <p style="color:#64748B;font-size:12px;line-height:1.7;text-align:center;margin:0 0 12px">Đây không phải chẩn đoán. Kết quả phản ánh câu trả lời của bạn tại thời điểm làm bài; hãy xem nó như một giả thuyết để tự quan sát, không phải nhãn cố định về bạn.</p>
`;
  return khungEmail({
    appUrl,
    manh: "t1",
    noiDung,
    xemTruoc: `${tenManhGhep("t1")}: điều nổi bật nhất lúc này là ${name}.`,
  });
}

export async function POST(request: NextRequest) {
  try {
    if (!isSameOrigin(request.headers, request.nextUrl.host)) {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403, headers: noStoreHeaders },
      );
    }

    if (isRateLimited(`ip:${clientIp(request.headers)}`, IP_LIMIT, IP_WINDOW_MS)) {
      return NextResponse.json(
        { error: "Bạn gửi hơi nhiều, vui lòng thử lại sau ít phút." },
        { status: 429, headers: { ...noStoreHeaders, "Retry-After": "600" } },
      );
    }

    if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
      return NextResponse.json(
        { error: "Unsupported media type" },
        { status: 415, headers: noStoreHeaders },
      );
    }

    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
      return NextResponse.json(
        { error: "Request too large" },
        { status: 413, headers: noStoreHeaders },
      );
    }

    const body = await request.json() as {
      email: string;
      phone?: string;
      archetypeKey: string;
      archetypeName?: string;
      secondaryKey?: string;
      counts?: unknown;
      top?: unknown;
      status?: unknown;
      /** Người dùng tự đánh dấu ô "Nhắc mình làm lại sau 30 ngày". */
      nhacLai?: unknown;
    };

    const { email, phone, archetypeKey, archetypeName = "" } = body;
    // Bản 12 câu gửi kèm số lần chọn; kết quả cũ 20 câu không có số (link chỉ mang tên xu hướng).
    const countResult = parseCountResult(body, archetypeKey);
    const secondaryKey =
      typeof body.secondaryKey === "string" &&
      Object.prototype.hasOwnProperty.call(ARCHETYPE_LABELS, body.secondaryKey)
        ? body.secondaryKey
        : "";

    const normalizedEmail = typeof email === "string" ? email.trim() : "";
    const normalizedPhone = typeof phone === "string" ? phone.trim() : "";
    const hasKnownArchetype = Object.prototype.hasOwnProperty.call(
      ARCHETYPE_LABELS,
      archetypeKey,
    );
    const validEmail =
      normalizedEmail.length <= 254 &&
      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(normalizedEmail);
    const validPhone =
      !normalizedPhone || /^[0-9 +\-]{9,12}$/.test(normalizedPhone);

    if (!validEmail || !validPhone || !hasKnownArchetype) {
      return NextResponse.json(
        { error: "Thông tin không hợp lệ" },
        { status: 400, headers: noStoreHeaders },
      );
    }

    if (isRateLimited(`email:${normalizedEmail.toLowerCase()}`, EMAIL_LIMIT, EMAIL_WINDOW_MS)) {
      return NextResponse.json(
        { error: "Email này đã nhận đủ thư hôm nay, vui lòng thử lại vào ngày mai." },
        { status: 429, headers: noStoreHeaders },
      );
    }

    if (!isEmailConfigured()) {
      console.warn("BREVO_API_KEY hoặc GMAIL_USER / GMAIL_PASS chưa được cấu hình trong Vercel");
      return NextResponse.json(
        { error: "Email service unavailable" },
        { status: 503, headers: noStoreHeaders },
      );
    }

    const timestamp = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
    const configuredAppUrl = process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "");
    const appUrl = configuredAppUrl || request.nextUrl.origin;

    const replyTo = getReplyTo();

    // 0. Hẹn email nhắc làm lại sau 30 ngày, chỉ khi người dùng tự đánh dấu ô.
    // Lỗi ở bước này không chặn thư kết quả; khi đó thư không ghi ngày hẹn.
    let ngayHen: string | null = null;
    const brevoKey = process.env.BREVO_API_KEY?.trim();
    if (body.nhacLai === true && brevoKey && process.env.CRON_SECRET?.trim()) {
      const ngay = ngayVN(new Date(), M01_NGAY_LAM_LAI);
      try {
        await henNhac(brevoKey, normalizedEmail, ngay);
        ngayHen = ngay;
      } catch {
        console.error("Reminder scheduling failed");
      }
    }

    // 1. Email kết quả cho khách (gửi trước, vì đây là thư người dùng đang chờ)
    const provider = await sendEmail({
      fromName: "Hanna Dang — AIMIND",
      to: normalizedEmail,
      replyTo,
      subject: `Kết quả Bản Đồ Nội Tâm: ${ARCHETYPE_LABELS[archetypeKey].name}`,
      html: createCustomerEmail(archetypeKey, archetypeName, appUrl, secondaryKey, countResult, ngayHen),
      tag: "ket-qua-ban-do",
    });

    // 2. Thông báo cho Hanna (lỗi ở bước này không làm hỏng thư của khách)
    try {
      await sendEmail({
        fromName: "AIMIND Website",
        to: replyTo,
        subject: `[AIMIND] Khách mới: ${countResult ? joinNames(countResult.top) : ARCHETYPE_LABELS[archetypeKey].name} — ${normalizedEmail}`,
        html: createHannaEmail(normalizedEmail, normalizedPhone, archetypeKey, countResult ? joinNames(countResult.top) : ARCHETYPE_LABELS[archetypeKey].name, timestamp),
        tag: "thong-bao-noi-bo",
      });
    } catch {
      console.error("Internal notification email failed");
    }

    console.info(`Result email sent via ${provider}`);
    return NextResponse.json({ success: true, ngayHen }, { headers: noStoreHeaders });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Thông tin không hợp lệ" },
        { status: 400, headers: noStoreHeaders },
      );
    }

    console.error("Email send failed");
    return NextResponse.json(
      { error: "Lỗi gửi email" },
      { status: 500, headers: noStoreHeaders },
    );
  }
}
