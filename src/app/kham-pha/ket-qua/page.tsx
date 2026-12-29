"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { archetypeOrder } from "@/data/archetypes";
import { DUONG_M01, M01_CHU } from "@/data/m01-chu";
import { hoSoM01, nhatKy, tenNganM01 } from "@/data/m01-ngon-ngu";
import { useNgonNgu } from "@/lib/use-ngon-ngu";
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
import { sessionForNow, SESSION_PARAM } from "@/data/practices";
import { track } from "@/lib/track";
import { M01_NGAY_LAM_LAI, nhacLamLaiText } from "@/data/nhac-lam-lai";
import KetQuaBonPhan from "@/components/kham-pha/KetQuaBonPhan";
import { docLanTruoc, ngayNgan } from "@/lib/kham-pha/lan-truoc";
import { ngayIsoDeDoc } from "@/lib/ngay";
import type { ArchetypeKey, TestResult } from "@/types";

// ─── Results Page ─────────────────────────────────────────────────────────────

/** Bản 12 câu (version 2) hoặc kết quả bản 20 câu cũ (không có version). */
function isLegacyResult(result: TestResult): boolean {
  return result.version !== TEST_VERSION;
}

/** Độ dài thanh của một xu hướng (chỉ để vẽ, 29/12 không hiện số): bản 12 câu = số lần chọn / 8; bản 20 câu cũ = điểm / điểm tối đa cũ. */
function percentOf(r: TestResult, k: ArchetypeKey): number {
  const max = isLegacyResult(r) ? LEGACY_V1_MAX_SCORE[k] : MAX_SCORE_BY_ARCHETYPE[k];
  return max ? Math.round(((r.scores[k] ?? 0) / max) * 100) : 0;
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
  const lang = useNgonNgu();
  const T = M01_CHU[lang].ketQua;
  const nhac = nhacLamLaiText(lang);
  const archetypes = hoSoM01(lang);
  const practices = nhatKy(lang);
  const shortName = (key: ArchetypeKey) => tenNganM01(key, lang);
  const [result, setResult] = useState<TestResult | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [showEmailCapture, setShowEmailCapture] = useState(false);
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  // Ô "Nhắc mình làm lại sau 30 ngày": mặc định không đánh dấu, người dùng phải tự chọn.
  const [nhacLai, setNhacLai] = useState(false);
  const [ngayHen, setNgayHen] = useState<string | null>(null);
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [focus, setFocus] = useState<ArchetypeKey | null>(null);
  const [previous, setPrevious] = useState<TestResult | null>(null);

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
    // Chị Hằng 14/12: popup phải hiện để người đọc để lại email nhận bản diễn giải chi tiết.
    // Mở một lần khi kéo gần cuối trang (giữ như M01 hiện nay); nút email ở cuối trang mở lại.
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
      router.replace(DUONG_M01[lang].bai);
      return;
    }

    setResult(stored);
    const prev = docLanTruoc<unknown>("aimind_test_result");
    if (isValidCompletedTestResult(prev)) setPrevious(prev);
    setSessionChecked(true);
    track("result_view");
  }, [router, lang]);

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
  // Câu hỏi đầu tiên của Nhật ký quan sát (buổi sáng) cho xu hướng đang đọc.
  const practice = practices[focusKey] ?? practices["can-bang"];
  // Câu đầu tiên của buổi đang diễn ra (sáng / giữa ngày / tối), và link mở đúng buổi đó.
  const nowSession = sessionForNow();
  const firstPrompt = practice[nowSession][0];
  const practiceHref = `${DUONG_M01[lang].nhatKy}?mo-thuc=${focusKey}&buoi=${SESSION_PARAM[nowSession]}`;
  const heroLabel =
    status === "mot" ? T.nhanMot : atTop.length > 1 ? T.ngangNhau(atTop.length) : T.nhanNhieu;
  // Độ dài thanh = số lần chọn / 8 (bản 12 câu); bản 20 câu cũ: điểm / điểm tối đa cũ.
  const pct = (k: ArchetypeKey) => percentOf(result, k);
  // Chữ chỉ mức thay con số (chị Hằng 29/12: "Giữ thanh, bỏ con số").
  const muc = (k: ArchetypeKey) =>
    atTop.includes(k) ? T.muc.nhat : named.includes(k) ? T.muc.kem : (scores[k] ?? 0) > 0 ? T.muc.it : T.muc.khong;
  // Lần trước và lần này (cùng máy), chỉ khi lần trước là một lần làm khác hợp lệ.
  const compare =
    previous && previous.answeredAt !== result.answeredAt
      ? {
          date: ngayNgan(previous.answeredAt, lang),
          rows: [leadKey, ...alsoKeys, ...archetypeOrder.filter((k) => !named.includes(k)).sort((a, b) => pct(b) - pct(a))].map((k) => ({
            name: shortName(k),
            before: percentOf(previous, k),
            now: pct(k),
          })),
        }
      : null;

  // Bài viết liên quan theo mô thức (bài viết chỉ có tiếng Việt nên bản tiếng Anh không hiện mục này)
  const relatedSlugs: Record<string, string[]> = {
    "lo-au": ["gan-bo-lo-lang-khi-yeu-dong-nghia-voi-so-mat", "4-kieu-gan-bo-va-cach-chung-dinh-hinh-moi-quan-he", "tai-sao-ban-cu-thu-hut-cung-mot-kieu-nguoi"],
    "ne-tranh": ["gan-bo-ne-tranh-khi-gan-gui-cam-thay-nguy-hiem", "huong-noi-hay-ne-tranh-su-khac-biet", "ranh-gioi-khong-phai-lanh-lung"],
    "kiem-soat": ["khi-cau-toan-tro-thanh-cai-bay", "burnout-khong-phai-do-lam-nhieu", "y-chi-khong-du-thay-doi-hanh-vi"],
    "hy-sinh": ["enneagram-type-2-cho-di-de-duoc-yeu", "tai-sao-ban-khong-the-noi-khong", "ranh-gioi-khong-phai-lanh-lung"],
    "tu-huy": ["tu-pha-hoai-va-khoa-hoc-dang-sau", "bong-toi-noi-tam-dang-dieu-khien-ban", "biet-type-van-khong-thay-doi-duoc"],
    "can-bang": ["mo-thuc-noi-tam-co-ban", "biet-minh-va-hieu-minh", "hanh-phuc-that-su-den-tu-dau"],
  };
  const relatedArticles = (lang === "en" ? [] : relatedSlugs[focusKey] ?? [])
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter(Boolean);

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    let hasError = false;

    if (!isValidEmail(email)) {
      setEmailError(T.emailSai);
      hasError = true;
    } else {
      setEmailError("");
    }

    if (phone && !/^[0-9\s\+\-]{9,12}$/.test(phone.trim())) {
      setPhoneError(T.dienThoaiSai);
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
          // Bản 12 câu: gửi số lần chọn. Kết quả cũ 20 câu: không gửi số.
          status: isLegacy ? "" : status,
          top: isLegacy ? [] : [leadKey, ...alsoKeys],
          counts: isLegacy ? null : archetypeOrder.map((k) => scores[k] ?? 0),
          nhacLai,
          ngonNgu: lang,
        }),
        signal: controller.signal,
      });

      if (response.status === 429) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        setEmailError(lang === "en" ? T.guiNhieu : data?.error ?? T.guiNhieu);
        return;
      }

      if (!response.ok) {
        throw new Error("Email request failed");
      }

      const data = (await response.json().catch(() => null)) as { ngayHen?: string | null } | null;
      setNgayHen(typeof data?.ngayHen === "string" ? data.ngayHen : null);
      setEmailSubmitted(true);
      track("email_submitted");
      if (nhacLai) track(data?.ngayHen ? "nhac_30_ngay_hen" : "nhac_30_ngay_loi");
    } catch {
      setEmailError(T.guiLoi);
    } finally {
      window.clearTimeout(timeoutId);
      setSubmitting(false);
    }
  }

  return (
    <>
      <KetQuaBonPhan
        bai="M01"
        hero={{
          icon: archetypes[leadKey].icon,
          label: heroLabel,
          title: archetypes[leadKey].name,
          tagline: archetypes[leadKey].tagline,
          color: archetypes[leadKey].color,
        }}
        others={isLegacy ? [] : alsoKeys.map((k) => ({ icon: archetypes[k].icon, name: shortName(k) }))}
        othersNote={
          alsoKeys.length > 0 && !isLegacy
            ? `${alsoKeys.length > 1 ? T.traiNhieu : T.haiCungLuc} ${T.batDauTu(shortName(leadKey))}`
            : undefined
        }
        today={{
          prompt: firstPrompt.prompt,
          subtext: firstPrompt.subtext,
          href: practiceHref,
          cta: T.vietNhatKy,
          note: T.nhatKyGhiChu(shortName(focusKey)),
          onOpen: () => track("practice_open"),
        }}
        retakeHref={DUONG_M01[lang].bai}
        retakeDays={M01_NGAY_LAM_LAI}
        compare={compare}
        moreTitle={T.docThem(shortName(focusKey))}
        onEmail={() => setShowEmailCapture(true)}
        emailSent={emailSubmitted}
        links={
          <Link href="/vu-tru#manh=t1" style={{ color: "#B99A61", fontSize: "14px", fontWeight: 600 }}>
            {T.xemManhGhep}
          </Link>
        }
      >
          {/* Từ hai xu hướng trở lên: chọn xu hướng muốn đọc kỹ */}
          {named.length > 1 && (
            <div style={{ marginBottom: "1.5rem" }}>
              <p style={{ color: "#64748B", fontSize: "13px", marginBottom: "0.75rem" }}>
                {T.docTungXuHuong}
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
              <span style={{ color: archetype.color }}>●</span> {T.goiY}
            </h2>
            <p style={{ color: "#1F3550", lineHeight: 1.8, fontSize: "15px" }}>
              {archetype.description}
            </p>
          </div>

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
              {T.bieuHien}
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
                {T.cachHieu}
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
                {T.coTheXuatHien}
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
              {T.nguonLuc}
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


          {/* Thanh từng xu hướng, không có con số (chị Hằng 29/12) */}
          <div className="card-base" style={{ padding: "2rem", marginBottom: "2rem" }}>
            <h3
              style={{
                color: "#192B43",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "1.1rem",
                fontWeight: 700,
                marginBottom: "1.25rem",
              }}
            >
              {T.cacXuHuong}
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {archetypeOrder
                .slice()
                .sort((a, b) => pct(b) - pct(a))
                .map((key) => {
                  const arch = archetypes[key];
                  const isNamed = named.includes(key);
                  return (
                    <div key={key}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", marginBottom: "4px" }}>
                        <span style={{ color: isNamed ? "#192B43" : "#64748B", fontWeight: isNamed ? 700 : 400 }}>
                          {arch.icon} {shortName(key)}
                        </span>
                        <span style={{ color: isNamed ? "#192B43" : "#64748B", fontWeight: isNamed ? 700 : 400 }}>{muc(key)}</span>
                      </div>
                      <div style={{ height: "8px", borderRadius: "999px", backgroundColor: "#F1EBDD", overflow: "hidden" }}>
                        <div style={{ width: `${pct(key)}%`, height: "100%", backgroundColor: isNamed ? arch.color : "#CBD5E1" }} />
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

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
              {T.quanSatTiep}
            </h3>
            <p style={{ color: "#1F3550", fontSize: "14px", lineHeight: 1.7 }}>
              {archetype.growthEdge}
            </p>
          </div>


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

      </KetQuaBonPhan>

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
              {T.emailTieuDe}
            </h4>
            <p style={{ color: "#64748B", fontSize: "13px", marginBottom: "1rem", lineHeight: 1.6 }}>
              {T.emailMoTa(shortName(leadKey))}
            </p>

            <form onSubmit={handleEmailSubmit} noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={T.emailO}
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
              <label style={{ display: "flex", gap: "8px", alignItems: "flex-start", textAlign: "left", fontSize: "13px", color: "#192B43", lineHeight: 1.5, margin: "0 0 4px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={nhacLai}
                  onChange={(e) => setNhacLai(e.target.checked)}
                  style={{ marginTop: "3px", accentColor: "#192B43" }}
                />
                <span>{nhac.oDanhDau}</span>
              </label>
              <p style={{ color: "#94A3B8", fontSize: "11px", lineHeight: 1.5, textAlign: "left", margin: "0 0 10px 24px" }}>
                {nhac.oDanhDauGhiChu}
              </p>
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
                {submitting ? T.dangGui : T.gui}
              </button>
            </form>
            <p style={{ color: "#CBD5E1", fontSize: "11px", marginTop: "8px", textAlign: "center" as const }}>
              {T.emailGhiChu}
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
              {T.daNhan}
            </p>
            <p style={{ color: "#1C4A48", fontSize: "13px" }}>
              {T.daNhanPhu}
            </p>
            {ngayHen && (
              <p style={{ color: "#1C4A48", fontSize: "13px", marginTop: "4px" }}>
                {T.ngayHen} <strong>{ngayIsoDeDoc(ngayHen, lang)}</strong>. {T.ngayHenPhu}
              </p>
            )}
          </div>
        )}
    </>
  );
}

function LoadingState() {
  const T = M01_CHU[useNgonNgu()].ketQua;
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ color: "#94A3B8" }}>{T.dangTai}</p>
    </div>
  );
}
