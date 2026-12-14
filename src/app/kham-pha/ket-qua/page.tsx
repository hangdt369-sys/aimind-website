"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { archetypes, archetypeOrder } from "@/data/archetypes";
import {
  LEGACY_V1_MAX_SCORE,
  MAX_SCORE_BY_ARCHETYPE,
  TEST_VERSION,
  TOTAL_QUESTIONS,
} from "@/data/test-config";
import {
  getStoredTestResult,
  isConsistentSummary,
  isValidEmail,
} from "@/lib/utils";
import { articles } from "@/lib/articles";
import { practices, sessionForNow, SESSION_PARAM } from "@/data/practices";
import { track } from "@/lib/track";
import type { ArchetypeKey, TestResult } from "@/types";

// ─── Results Page ─────────────────────────────────────────────────────────────

const scoreDisplayLabels: Record<ArchetypeKey, string> = {
  "lo-au": "Xu hướng Lo Âu",
  "ne-tranh": "Xu hướng Né Tránh",
  "kiem-soat": "Xu hướng Kiểm Soát",
  "hy-sinh": "Xu hướng Hy Sinh",
  "tu-huy": "Xu hướng Tự Cản Mình",
  "can-bang": "Xu hướng Cân Bằng",
};

function shortName(key: ArchetypeKey): string {
  return archetypes[key].name.replace(/^Xu hướng\s+/, "");
}

function joinNames(keys: ArchetypeKey[]): string {
  const names = keys.map(shortName);
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} và ${names[names.length - 1]}`;
}

/** Bản 12 câu (version 2) hoặc kết quả bản 20 câu cũ (không có version). */
function isLegacyResult(result: TestResult): boolean {
  return result.version !== TEST_VERSION;
}

function isValidCompletedTestResult(value: unknown): value is TestResult {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Partial<TestResult>;
  if (!archetypeOrder.includes(candidate.dominant as ArchetypeKey)) return false;
  if (!candidate.scores || typeof candidate.scores !== "object") return false;
  if (typeof candidate.answeredAt !== "string" || Number.isNaN(Date.parse(candidate.answeredAt))) {
    return false;
  }

  const scoreKeys = Object.keys(candidate.scores);
  if (
    scoreKeys.length !== archetypeOrder.length ||
    !scoreKeys.every((key) => archetypeOrder.includes(key as ArchetypeKey))
  ) {
    return false;
  }

  // Kết quả cũ (bản 20 câu) vẫn mở được, chỉ kiểm điểm nằm trong giới hạn cũ.
  const isLegacy = candidate.version === undefined;
  if (!isLegacy && candidate.version !== TEST_VERSION) return false;
  const maxScores = isLegacy ? LEGACY_V1_MAX_SCORE : MAX_SCORE_BY_ARCHETYPE;

  const scoresAreValid = archetypeOrder.every((key) => {
    const score = candidate.scores?.[key];
    return (
      typeof score === "number" &&
      Number.isInteger(score) &&
      score >= 0 &&
      score <= maxScores[key]
    );
  });
  if (!scoresAreValid) return false;

  const scores = candidate.scores as Record<ArchetypeKey, number>;
  if (Object.values(scores).every((score) => score === 0)) return false;
  if (isLegacy) return true;

  const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
  if (total !== TOTAL_QUESTIONS) return false;
  if (!isConsistentSummary(scores, candidate)) return false;
  return candidate.top?.[0] === candidate.dominant;
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <ResultsContent />
    </Suspense>
  );
}

function ResultsContent() {
  const router = useRouter();
  const [result, setResult] = useState<TestResult | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [showEmailCapture, setShowEmailCapture] = useState(false);
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [focus, setFocus] = useState<ArchetypeKey | null>(null);

  // Tự mời nhập email một lần cho mỗi kết quả, chỉ khi người đọc đã kéo gần cuối trang
  // (chị Hằng duyệt 14/12: không bật lên khi người ta còn đang đọc kết quả).
  useEffect(() => {
    if (!result) return;
    try {
      if (sessionStorage.getItem("aimind_email_prompted") === result.answeredAt) return;
    } catch {}
    let done = false;
    const open = () => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem("aimind_email_prompted", result.answeredAt);
      } catch {}
      setShowEmailCapture(true);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.85) open();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [result]);

  useEffect(() => {
    const stored = getStoredTestResult<unknown>();
    if (!isValidCompletedTestResult(stored)) {
      router.replace("/kham-pha/ban-do-noi-tam");
      return;
    }

    setResult(stored);
    setSessionChecked(true);
    track("result_view");
  }, [router]);

  if (!sessionChecked || !result) {
    return <LoadingState />;
  }

  const isLegacy = isLegacyResult(result);
  const status = isLegacy ? "mot" : result.status ?? "mot";
  // Các xu hướng được gọi tên, cao trước thấp sau.
  const named: ArchetypeKey[] = isLegacy ? [result.dominant] : result.top ?? [result.dominant];
  const dominantKey = named[0];
  const scores = result.scores;
  // Một điểm bắt đầu rõ ràng (chị Hằng 14/12: kết quả nhiều xu hướng quá chung chung).
  // Lấy xu hướng nhiều lựa chọn nhất; nếu hòa, ưu tiên xu hướng cần quan sát hơn Cân Bằng.
  const leadScore = Math.max(...named.map((k) => scores[k] ?? 0));
  const atTop = named.filter((k) => (scores[k] ?? 0) === leadScore);
  const leadKey: ArchetypeKey = atTop.find((k) => k !== "can-bang") ?? atTop[0] ?? dominantKey;
  const alsoKeys = named.filter((k) => k !== leadKey);
  // Khi có từ hai xu hướng trở lên, người đọc chọn xu hướng muốn đọc kỹ.
  const focusKey = focus && named.includes(focus) ? focus : leadKey;
  const archetype = archetypes[focusKey];
  const secondaryKey = isLegacy ? result.secondary : named[1];
  const secondaryArchetype = isLegacy && secondaryKey ? archetypes[secondaryKey] : null;
  const namedLabel = joinNames(named);
  // Câu hỏi đầu tiên của Nhật ký quan sát (buổi sáng) cho xu hướng đang đọc.
  const practice = practices[focusKey] ?? practices["can-bang"];
  // Câu đầu tiên của buổi đang diễn ra (sáng / giữa ngày / tối), và link mở đúng buổi đó.
  const nowSession = sessionForNow();
  const firstPrompt = practice[nowSession][0];
  const practiceHref = `/thuc-hanh?mo-thuc=${focusKey}&buoi=${SESSION_PARAM[nowSession]}`;
  const heroLabel =
    status === "mot" ? "Mô thức nổi bật trong câu trả lời của bạn" : "Điều nổi bật nhất lúc này";
  const countsLine = isLegacy
    ? ""
    : `${scores[leadKey]} trên ${TOTAL_QUESTIONS} lựa chọn của bạn nghiêng về ${shortName(leadKey)}.`;

  // Bài viết liên quan theo mô thức
  const relatedSlugs: Record<string, string[]> = {
    "lo-au": ["gan-bo-lo-lang-khi-yeu-dong-nghia-voi-so-mat", "4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he", "tai-sao-ban-cu-thu-hut-cung-mot-kieu-nguoi"],
    "ne-tranh": ["gan-bo-ne-tranh-khi-gan-gui-cam-thay-nguy-hiem", "huong-noi-hay-ne-tranh-su-khac-biet", "ranh-gioi-khong-phai-lanh-lung"],
    "kiem-soat": ["khi-cau-toan-tro-thanh-cai-bay", "burnout-khong-phai-do-lam-nhieu", "y-chi-khong-du-thay-doi-hanh-vi"],
    "hy-sinh": ["enneagram-type-2-cho-di-de-duoc-yeu", "tai-sao-ban-khong-the-noi-khong", "ranh-gioi-khong-phai-lanh-lung"],
    "tu-huy": ["tu-pha-hoai-va-khoa-hoc-dang-sau", "bong-toi-noi-tam-dang-dieu-khien-ban", "biet-type-van-khong-thay-doi-duoc"],
    "can-bang": ["mo-thuc-noi-tam-co-ban", "biet-minh-va-hieu-minh", "hanh-phuc-that-su-den-tu-dau"],
  };
  const relatedArticles = (relatedSlugs[focusKey] ?? [])
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter(Boolean);

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    let hasError = false;

    if (!isValidEmail(email)) {
      setEmailError("Vui lòng nhập email hợp lệ");
      hasError = true;
    } else {
      setEmailError("");
    }

    if (phone && !/^[0-9\s\+\-]{9,12}$/.test(phone.trim())) {
      setPhoneError("Số điện thoại không hợp lệ");
      hasError = true;
    } else {
      setPhoneError("");
    }

    if (hasError) return;
    setSubmitting(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 20_000);

    try {
      // Gửi qua API route Next.js → Gmail SMTP
      const response = await fetch("/api/submit-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          phone: phone || "",
          archetypeKey: leadKey,
          archetypeName: archetypes[leadKey].name,
          secondaryKey: (isLegacy ? secondaryKey : alsoKeys[0]) ?? "",
          // Bản 12 câu: gửi số lần chọn (không gửi %). Kết quả cũ 20 câu: không gửi số.
          status: isLegacy ? "" : status,
          top: isLegacy ? [] : [leadKey, ...alsoKeys],
          counts: isLegacy ? null : archetypeOrder.map((k) => scores[k] ?? 0),
        }),
        signal: controller.signal,
      });

      if (response.status === 429) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        setEmailError(data?.error ?? "Bạn gửi hơi nhiều, vui lòng thử lại sau ít phút.");
        return;
      }

      if (!response.ok) {
        throw new Error("Email request failed");
      }

      setEmailSubmitted(true);
      track("email_submitted");
    } catch {
      setEmailError("Chưa thể gửi email. Vui lòng thử lại sau.");
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  }

  return (
    <>
      <main style={{ flex: 1, backgroundColor: "#FAF9F6" }}>
        {/* Hero result */}
        <section
          style={{
            background: `linear-gradient(160deg, #192B43 0%, #22384F 100%)`,
            padding: "4rem 0 5rem",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `radial-gradient(circle at 30% 70%, ${archetype.color}20 0%, transparent 50%)`,
            }}
          />

          <div className="container-main" style={{ position: "relative" }}>
            {/* Archetype icon */}
            <div
              style={{
                fontSize: "4rem",
                marginBottom: "1rem",
                animation: "fadeInUp 0.5s ease",
              }}
            >
              {archetypes[leadKey].icon}
            </div>

            <div
              style={{
                display: "inline-block",
                backgroundColor: `${archetype.color}25`,
                border: `1px solid ${archetype.color}50`,
                borderRadius: "999px",
                padding: "4px 16px",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: "#D8C59A",
                textTransform: "uppercase" as const,
                marginBottom: "1rem",
              }}
            >
              {heroLabel}
            </div>

            <h1
              style={{
                color: "white",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "clamp(1.8rem, 5vw, 3rem)",
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: "0.75rem",
              }}
            >
              {archetypes[leadKey].name}
            </h1>

            {(
              <p
                style={{
                  color: "#CBD5E1",
                  fontSize: "1.1rem",
                  fontStyle: "italic",
                  marginBottom: "1.5rem",
                }}
              >
                &ldquo;{archetypes[leadKey].tagline}&rdquo;
              </p>
            )}

            {countsLine && (
              <p style={{ color: "#D8C59A", fontSize: "14px", marginBottom: "1.25rem" }}>
                {countsLine}
              </p>
            )}

            {!isLegacy && alsoKeys.length > 0 && (
              <div
                style={{
                  maxWidth: "560px",
                  margin: "0 auto 1.5rem",
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "14px",
                  padding: "12px 16px",
                }}
              >
                <p style={{ color: "#CBD5E1", fontSize: "13px", marginBottom: "6px" }}>
                  Cũng đang có mặt trong câu trả lời của bạn:
                </p>
                <p style={{ color: "white", fontSize: "14px", fontWeight: 600, marginBottom: "8px" }}>
                  {alsoKeys.map((k) => `${archetypes[k].icon} ${shortName(k)} ${scores[k]}`).join("  ·  ")}
                </p>
                <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: 1.6 }}>
                  {alsoKeys.length > 1 ? "Câu trả lời trải ra trên nhiều xu hướng là chuyện thường gặp." : "Hai xu hướng đang đi cùng nhau là chuyện thường gặp."} Bắt đầu quan sát từ một điều sẽ dễ hơn, nên AIMIND gợi ý bạn bắt đầu từ {shortName(leadKey)}.
                </p>
              </div>
            )}

            {secondaryArchetype && (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: "rgba(255,255,255,0.08)",
                  borderRadius: "999px",
                  padding: "6px 16px",
                  fontSize: "13px",
                  color: "#94A3B8",
                }}
              >
                <span>Xu hướng khác cũng xuất hiện:</span>
                <span style={{ color: "white", fontWeight: 600 }}>
                  {secondaryArchetype.icon} {secondaryArchetype.name}
                </span>
              </div>
            )}
            <p
              style={{
                color: "#94A3B8",
                fontSize: "13px",
                lineHeight: 1.7,
                maxWidth: "680px",
                margin: secondaryArchetype ? "1.25rem auto 0" : "0 auto",
              }}
            >
              Bản đồ này không phải chẩn đoán tâm lý. Kết quả phản ánh những xu hướng nổi bật trong câu trả lời của bạn tại thời điểm làm bài. Hãy xem chúng như những giả thuyết để tự quan sát, không phải một nhãn cố định về con người bạn.
            </p>
          </div>
        </section>

        {/* Main content */}
        <div className="container-main" style={{ paddingTop: "3rem", paddingBottom: "4rem" }}>
          {/* Kết quả cũ bản 20 câu vẫn mở được, chỉ không hiện số lần chọn (chị Hằng bỏ lời nhắn về bản cũ, 14/12). */}

          {/* Từ hai xu hướng trở lên: chọn xu hướng muốn đọc kỹ */}
          {named.length > 1 && (
            <div style={{ marginBottom: "1.5rem" }}>
              <p style={{ color: "#64748B", fontSize: "13px", marginBottom: "0.75rem" }}>
                Bạn cũng có thể đọc từng xu hướng khác:
              </p>
              <div role="tablist" style={{ display: "flex", flexWrap: "wrap" as const, gap: "8px" }}>
                {[leadKey, ...alsoKeys].map((k) => {
                  const active = k === focusKey;
                  return (
                    <button
                      key={k}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFocus(k)}
                      style={{
                        border: `1px solid ${active ? archetypes[k].color : "#E7E2D6"}`,
                        backgroundColor: active ? `${archetypes[k].color}18` : "white",
                        color: "#192B43",
                        padding: "8px 16px",
                        borderRadius: "999px",
                        fontSize: "14px",
                        fontWeight: active ? 700 : 500,
                        cursor: "pointer",
                        fontFamily: "inherit",
                      }}
                    >
                      {archetypes[k].icon} {shortName(k)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Self-recognition */}
          <div className="card-base" style={{ padding: "2rem", marginBottom: "1.5rem" }}>
            <h2
              style={{
                color: "#192B43",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "1.1rem",
                fontWeight: 700,
                marginBottom: "1rem",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span style={{ color: archetype.color }}>●</span> Kết quả hiện tại gợi ý
            </h2>
            <p style={{ color: "#1F3550", lineHeight: 1.8, fontSize: "15px" }}>
              {archetype.description}
            </p>
          </div>

          {/* Bước tiếp theo rõ ràng: bắt đầu thực hành ngay hôm nay */}
          <div
            style={{
              background: "linear-gradient(135deg, #192B43 0%, #22384F 100%)",
              borderRadius: "20px",
              padding: "2rem",
              marginBottom: "1.5rem",
              color: "white",
            }}
          >
            <p style={{ color: "#D8C59A", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "0.75rem" }}>
              Bắt đầu từ hôm nay
            </p>
            <h2
              style={{
                color: "white",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "1.25rem",
                fontWeight: 800,
                lineHeight: 1.4,
                marginBottom: "0.5rem",
              }}
            >
              {firstPrompt.prompt}
            </h2>
            <p style={{ color: "#CBD5E1", fontSize: "14px", lineHeight: 1.6, marginBottom: "1.25rem" }}>
              {firstPrompt.subtext}
            </p>
            <Link
              href={practiceHref}
              onClick={() => track("practice_open")}
              style={{
                display: "block",
                textAlign: "center",
                backgroundColor: "#B99A61",
                color: "#192B43",
                padding: "14px 20px",
                borderRadius: "12px",
                fontSize: "15px",
                fontWeight: 800,
                textDecoration: "none",
                marginBottom: "0.75rem",
              }}
            >
              Viết câu trả lời đầu tiên →
            </Link>
            <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: 1.6, textAlign: "center" }}>
              Nhật ký quan sát {shortName(focusKey)}: 3 buổi mỗi ngày, câu hỏi riêng cho xu hướng này. Dùng miễn phí, không cần đăng ký.
            </p>
          </div>

          {/* Phần đọc kỹ: gọn lại để trang ngắn, ai muốn thì mở */}
          <details className="ket-qua-doc-ky" style={{ marginBottom: "2rem" }}>
            <summary
              style={{
                cursor: "pointer",
                listStyle: "none",
                padding: "1rem 1.25rem",
                borderRadius: "14px",
                border: "1px solid #E7E2D6",
                backgroundColor: "white",
                color: "#192B43",
                fontWeight: 700,
                fontSize: "15px",
                marginBottom: "1.5rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>Đọc kỹ hơn về {shortName(focusKey)}</span>
              <span aria-hidden style={{ color: "#B99A61" }}>＋</span>
            </summary>

          {/* Behavior patterns */}
          <div className="card-base" style={{ padding: "2rem", marginBottom: "1.5rem" }}>
            <h2
              style={{
                color: "#192B43",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "1.1rem",
                fontWeight: 700,
                marginBottom: "1.25rem",
              }}
            >
              🔄 Biểu hiện bạn có thể nhận ra trong chính mình
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {archetype.behaviorPattern.map((pattern) => (
                <div
                  key={pattern}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "10px 14px",
                    backgroundColor: "#FAF9F6",
                    borderRadius: "8px",
                  }}
                >
                  <span style={{ color: archetype.color, fontWeight: 700, flexShrink: 0 }}>→</span>
                  <span style={{ color: "#1F3550", fontSize: "14px", lineHeight: 1.6 }}>{pattern}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Understanding */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
              marginBottom: "1.5rem",
            }}
          >
            <div className="card-base" style={{ padding: "2rem" }}>
              <h3
                style={{
                  color: "#192B43",
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 700,
                  marginBottom: "1rem",
                }}
              >
                ● Một cách để hiểu xu hướng này
              </h3>
              <p style={{ color: "#1F3550", lineHeight: 1.8, fontSize: "15px" }}>
                {archetype.coreWound}
              </p>
            </div>

            <div
              className="card-base"
              style={{
                padding: "2rem",
                borderLeft: `4px solid ${archetype.color}`,
                backgroundColor: `${archetype.color}08`,
              }}
            >
              <h3
                style={{
                  color: "#192B43",
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                  fontSize: "1rem",
                  fontWeight: 700,
                  marginBottom: "1rem",
                }}
              >
                ● Điều có thể xuất hiện
              </h3>
              <p style={{ color: "#1F3550", fontSize: "15px", lineHeight: 1.8 }}>
                {archetype.hiddenFear}
              </p>
            </div>
          </div>

          {/* Strengths */}
          <div className="card-base" style={{ padding: "2rem", marginBottom: "2rem", backgroundColor: "#E4F8F7" }}>
            <h3
              style={{
                color: "#0A7B78",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "1rem",
                fontWeight: 700,
                marginBottom: "1rem",
              }}
            >
              💪 Nguồn lực có thể đi cùng xu hướng này
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {archetype.strengths.map((strength) => (
                <div key={strength} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ color: "#B99A61", fontWeight: 700, flexShrink: 0 }}>✓</span>
                  <span style={{ color: "#1C4A48", fontSize: "14px" }}>{strength}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Số lần chọn (bản 12 câu). Không hiện %, không so với người khác. */}
          {!isLegacy && (
            <div className="card-base" style={{ padding: "2rem", marginBottom: "2rem" }}>
              <h3
                style={{
                  color: "#192B43",
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  marginBottom: "1.5rem",
                }}
              >
                Bạn đã chọn gì trong {TOTAL_QUESTIONS} câu
              </h3>
              <p
                style={{
                  color: "#64748B",
                  fontSize: "13px",
                  lineHeight: 1.6,
                  marginTop: "-0.75rem",
                  marginBottom: "1.25rem",
                }}
              >
                Mỗi câu bạn chọn một cách phản ứng. Đây là số lần mỗi xu hướng xuất hiện trong lựa chọn của bạn, không so với người khác và không phải chẩn đoán.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[...named, ...archetypeOrder.filter((k) => !named.includes(k)).sort((a, b) => (scores[b] ?? 0) - (scores[a] ?? 0))].map((key) => {
                  const arch = archetypes[key];
                  const isNamed = named.includes(key);
                  return (
                    <div
                      key={key}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        gap: "12px",
                        padding: "8px 12px",
                        borderRadius: "8px",
                        backgroundColor: isNamed ? `${arch.color}12` : "transparent",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "14px",
                          color: isNamed ? "#192B43" : "#64748B",
                          fontWeight: isNamed ? 700 : 400,
                        }}
                      >
                        {arch.icon} {shortName(key)}
                      </span>
                      <span style={{ fontSize: "13px", color: isNamed ? "#192B43" : "#94A3B8", whiteSpace: "nowrap" as const }}>
                        {scores[key] ?? 0} trên {TOTAL_QUESTIONS} lựa chọn
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Observation */}
          <div className="card-base" style={{ padding: "2rem", marginBottom: "2rem", backgroundColor: "#F1EBDD" }}>
            <h3
              style={{
                color: "#0F1C2E",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "1rem",
                fontWeight: 700,
                marginBottom: "1rem",
              }}
            >
              🌱 Điều bạn có thể quan sát tiếp
            </h3>
            <p style={{ color: "#1F3550", fontSize: "14px", lineHeight: 1.7 }}>
              {archetype.growthEdge}
            </p>
          </div>

          </details>

          {/* Related articles */}
          {relatedArticles.length > 0 && (
            <div className="card-base" style={{ padding: "2rem", marginBottom: "1.5rem" }}>
              <h3
                style={{
                  color: "#192B43",
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                }}
              >
                📚 Bài viết liên quan đến {archetype.name}
              </h3>
              <p style={{ color: "#94A3B8", fontSize: "13px", marginBottom: "1.5rem" }}>
                Đọc như một cách để tiếp tục quan sát xu hướng này trong những bối cảnh đời sống cụ thể.
              </p>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "0.75rem" }}>
                {relatedArticles.map((article) => article && (
                  <Link
                    key={article.slug}
                    href={`/kien-thuc/bai-viet/${article.slug}`}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "1rem",
                      padding: "1rem 1.25rem",
                      backgroundColor: "#FAF9F6",
                      borderRadius: "12px",
                      textDecoration: "none",
                      border: "1px solid #E7E2D6",
                      transition: "border-color 0.2s",
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: `${archetype.color}15`,
                        border: `1px solid ${archetype.color}30`,
                        borderRadius: "8px",
                        padding: "4px 10px",
                        fontSize: "11px",
                        fontWeight: 700,
                        color: archetype.color,
                        flexShrink: 0,
                        whiteSpace: "nowrap" as const,
                      }}
                    >
                      {article.readTime}
                    </div>
                    <div>
                      <p style={{ color: "#192B43", fontWeight: 600, fontSize: "14px", lineHeight: 1.4, marginBottom: "4px" }}>
                        {article.title}
                      </p>
                      <p style={{ color: "#94A3B8", fontSize: "12px", lineHeight: 1.5 }}>
                        {article.excerpt.slice(0, 80)}...
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              <Link
                href="/thu-vien"
                style={{
                  display: "inline-block",
                  marginTop: "1rem",
                  color: archetype.color,
                  fontSize: "13px",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Vào thư viện →
              </Link>
            </div>
          )}

          {/* Tìm hiểu thêm khi phù hợp */}
          <div
            style={{
              background: "linear-gradient(135deg, #192B43 0%, #22384F 100%)",
              borderRadius: "20px",
              padding: "2.5rem",
              marginBottom: "2rem",
              color: "white",
            }}
          >
            <p style={{ color: "#D8C59A", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "0.75rem" }}>
              Tìm hiểu thêm khi phù hợp
            </p>
            <h3
              style={{
                color: "white",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "1.3rem",
                fontWeight: 800,
                marginBottom: "0.5rem",
              }}
            >
              Bạn có thể lưu kết quả hoặc đi sâu hơn khi sẵn sàng
            </h3>
            <p style={{ color: "#94A3B8", fontSize: "14px", marginBottom: "2rem" }}>
              {archetype.nextStep}
            </p>

            <button
              type="button"
              onClick={() => setShowEmailCapture(true)}
              style={{
                width: "100%",
                background: "linear-gradient(135deg, #22384F 0%, #192B43 100%)",
                color: "white",
                padding: "12px 20px",
                borderRadius: "12px",
                border: "none",
                fontSize: "14px",
                fontWeight: 700,
                cursor: "pointer",
                marginBottom: "1.5rem",
              }}
            >
              📬 Nhận kết quả và nội dung quan sát qua email
            </button>

            <div style={{ display: "flex", flexDirection: "column" as const, gap: "1rem", marginBottom: "2rem" }}>
              {[
                {
                  step: "01",
                  title: "Thực hành mỗi ngày",
                  desc: `Nhật ký quan sát ${shortName(focusKey)}: sáng, giữa ngày và tối, mỗi buổi vài câu hỏi ngắn.`,
                  href: practiceHref,
                  label: "Mở nhật ký thực hành →",
                  color: "#B99A61",
                },
                {
                  step: "02",
                  title: "Xem tiểu hành tinh của bạn",
                  desc: "Bước vào vũ trụ AIMIND, nơi kết quả này nằm cùng tiểu hành tinh của bạn. Bạn cũng có thể thả và nhận đèn ẩn danh.",
                  href: "/vu-tru#tieu-hanh-tinh",
                  label: "Bước vào vũ trụ →",
                  color: "#B99A61",
                },
                {
                  step: "03",
                  title: "Đọc thêm bài viết về mô thức của bạn",
                  desc: "Các bài có nguồn tham khảo, giúp bạn hiểu thêm và tự quan sát.",
                  href: "/thu-vien",
                  label: "Vào thư viện →",
                  color: "#192B43",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  style={{
                    display: "flex",
                    gap: "1.25rem",
                    alignItems: "flex-start",
                    backgroundColor: "rgba(255,255,255,0.06)",
                    borderRadius: "14px",
                    padding: "1.25rem",
                  }}
                >
                  <div
                    style={{
                      color: item.color,
                      fontFamily: "'Be Vietnam Pro', sans-serif",
                      fontWeight: 800,
                      fontSize: "1.4rem",
                      lineHeight: 1,
                      flexShrink: 0,
                      opacity: 0.5,
                      minWidth: "36px",
                    }}
                  >
                    {item.step}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ color: "white", fontWeight: 700, fontSize: "15px", marginBottom: "4px" }}>{item.title}</p>
                    <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: 1.6, marginBottom: "10px" }}>{item.desc}</p>
                    <Link
                      href={item.href}
                      style={{
                        display: "inline-block",
                        backgroundColor: item.color,
                        color: "white",
                        padding: "7px 18px",
                        borderRadius: "999px",
                        fontSize: "13px",
                        fontWeight: 700,
                        textDecoration: "none",
                      }}
                    >
                      {item.label}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Share */}
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "#94A3B8", fontSize: "14px", marginBottom: "1rem" }}>
              Bạn muốn ai đó cùng khám phá?
            </p>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(window.location.origin + "/kham-pha/ban-do-noi-tam");
              }}
              style={{
                border: "1px solid #E7E2D6",
                backgroundColor: "white",
                color: "#1F3550",
                padding: "10px 24px",
                borderRadius: "999px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
                marginRight: "12px",
              }}
            >
              📋 Sao chép link bản đồ nội tâm
            </button>
            <Link
              href="/kham-pha/ban-do-noi-tam"
              style={{
                display: "inline-block",
                border: "1px solid #E7E2D6",
                backgroundColor: "white",
                color: "#1F3550",
                padding: "10px 24px",
                borderRadius: "999px",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              🔄 Mở lại bản đồ nội tâm
            </Link>
          </div>
        </div>

        {/* Email capture modal */}
        {showEmailCapture && !emailSubmitted && (
          <div
            style={{
              position: "fixed",
              bottom: "1.5rem",
              right: "1.5rem",
              left: "1.5rem",
              maxWidth: "420px",
              margin: "0 auto",
              backgroundColor: "white",
              borderRadius: "16px",
              padding: "1.5rem",
              boxShadow: "0 8px 40px rgba(28,26,62,0.2)",
              border: "1px solid #E7E2D6",
              zIndex: 100,
              animation: "slideInRight 0.4s ease",
            }}
          >
            <button
              onClick={() => setShowEmailCapture(false)}
              style={{
                position: "absolute" as const,
                top: "12px",
                right: "12px",
                background: "none",
                border: "none",
                color: "#94A3B8",
                cursor: "pointer",
                fontSize: "18px",
                lineHeight: 1,
              }}
            >
              ×
            </button>

            <div style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>📬</div>
            <h4
              style={{
                color: "#192B43",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontWeight: 700,
                marginBottom: "0.5rem",
                fontSize: "1rem",
              }}
            >
              Giữ tiểu hành tinh của bạn
            </h4>
            <p style={{ color: "#64748B", fontSize: "13px", marginBottom: "1rem", lineHeight: 1.6 }}>
              Nhập email để nhận kết quả về {namedLabel} kèm link mở lại tiểu hành tinh của bạn trên mọi thiết bị.
            </p>

            <form onSubmit={handleEmailSubmit} noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email của bạn *"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: "10px",
                  border: emailError ? "1px solid #E55A5A" : "1px solid #E7E2D6",
                  fontSize: "14px",
                  color: "#192B43",
                  backgroundColor: "#FAF9F6",
                  marginBottom: emailError ? "4px" : "10px",
                  outline: "none",
                  boxSizing: "border-box" as const,
                }}
              />
              {emailError && (
                <p style={{ color: "#E55A5A", fontSize: "12px", marginBottom: "8px" }}>
                  {emailError}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                style={{
                  width: "100%",
                  background: "linear-gradient(135deg, #22384F 0%, #192B43 100%)",
                  color: "white",
                  padding: "11px 0",
                  borderRadius: "10px",
                  border: "none",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: submitting ? "wait" : "pointer",
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                }}
              >
                {submitting ? "Đang gửi..." : "Gửi link và kết quả →"}
              </button>
            </form>
            <p style={{ color: "#CBD5E1", fontSize: "11px", marginTop: "8px", textAlign: "center" as const }}>
              Chỉ dùng để gửi kết quả và link. Bạn không cần đăng ký tài khoản.
            </p>
          </div>
        )}

        {emailSubmitted && (
          <div
            style={{
              position: "fixed",
              bottom: "1.5rem",
              right: "1.5rem",
              left: "1.5rem",
              maxWidth: "380px",
              margin: "0 auto",
              backgroundColor: "#E4F8F7",
              border: "1px solid #B99A61",
              borderRadius: "14px",
              padding: "1.25rem 1.5rem",
              zIndex: 100,
              animation: "fadeIn 0.3s ease",
            }}
          >
            <p style={{ color: "#0A7B78", fontWeight: 700, marginBottom: "4px" }}>
              ✓ Đã nhận! Kiểm tra email của bạn.
            </p>
            <p style={{ color: "#1C4A48", fontSize: "13px" }}>
              Kết quả và ứng dụng thực hành sẽ đến trong vài phút.
            </p>
          </div>
        )}
      </main>
    </>
  );
}

function LoadingState() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ color: "#94A3B8" }}>Đang tải kết quả...</p>
    </div>
  );
}
