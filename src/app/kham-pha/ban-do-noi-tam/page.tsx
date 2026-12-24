"use client";
import { useVeDauCau } from "@/lib/use-ve-dau-cau";
import { veDauTrang } from "@/lib/ve-dau-trang";
import { HINH_BAI } from "@/data/hinh-bai";

import NghienCuu from "@/components/kham-pha/NghienCuu";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { testQuestions, TOTAL_QUESTIONS, TEST_VERSION } from "@/data/test-config";
import { DUONG_M01, M01_CHU } from "@/data/m01-chu";
import { cauHoiM01 } from "@/data/m01-ngon-ngu";
import { useNgonNgu } from "@/lib/use-ngon-ngu";
import type { ArchetypeKey } from "@/types";
import { track } from "@/lib/track";
import { storeTestResult, summarizeScores } from "@/lib/utils";

// Dùng chung cho /kham-pha/ban-do-noi-tam và /en/explore/inner-map; chữ theo ngôn ngữ, điểm luôn tính từ testQuestions.
// ─── Test Page — Bài Test Bản Đồ Nội Tâm ────────────────────────────────────

type Step = "intro" | "testing" | "submitting";

type AnswerMap = Record<string, number>;

export default function TestPage() {
  const router = useRouter();
  const lang = useNgonNgu();
  const T = M01_CHU[lang];
  const [step, setStep] = useState<Step>("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  // Thứ tự 4 lựa chọn của mỗi câu, xáo một lần lúc bắt đầu (chị Hằng duyệt 14/12).
  // Quay lại câu trước vẫn giữ thứ tự cũ. Giá trị và điểm của từng lựa chọn không đổi.
  const [optionOrder, setOptionOrder] = useState<Record<string, number[]>>({});

  function startTest() {
    const orders: Record<string, number[]> = {};
    testQuestions.forEach((q) => {
      const idx = q.options.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [idx[i], idx[j]] = [idx[j], idx[i]];
      }
      orders[q.id] = idx;
    });
    setOptionOrder(orders);
    track("test_start");
    setStep("testing");
    veDauTrang();
  }

  const progress = Math.round((currentQ / TOTAL_QUESTIONS) * 100);
  const question = cauHoiM01(lang)[currentQ];

  function handleOptionSelect(value: number) {
    setSelectedOption(value);
  }

  function handleNext() {
    if (selectedOption === null) return;

    const newAnswers = { ...answers, [question.id]: selectedOption };
    setAnswers(newAnswers);

    if (currentQ < TOTAL_QUESTIONS - 1) {
      const done = currentQ + 1;
      if (done === 5) track("test_q5_done");
      else if (done === 10) track("test_q10_done");
      else if (done === 15) track("test_q15_done");
      setCurrentQ(currentQ + 1);
      setSelectedOption(null);
    } else {
      // Calculate result
      calculateAndNavigate(newAnswers);
    }
  }

  function handleBack() {
    if (currentQ === 0) {
      setStep("intro");
    } else {
      setCurrentQ(currentQ - 1);
      const prev = answers[testQuestions[currentQ - 1].id];
      setSelectedOption(prev ?? null);
    }
  }

  function calculateAndNavigate(finalAnswers: AnswerMap) {
    setStep("submitting");

    // Aggregate archetype scores
    const scores: Record<ArchetypeKey, number> = {
      "lo-au": 0,
      "ne-tranh": 0,
      "kiem-soat": 0,
      "hy-sinh": 0,
      "tu-huy": 0,
      "can-bang": 0,
    };

    testQuestions.forEach((q) => {
      const chosenValue = finalAnswers[q.id];
      const chosenOption = q.options.find((o) => o.value === chosenValue);
      if (!chosenOption) return;

      Object.entries(chosenOption.archetypeScores).forEach(([key, pts]) => {
        scores[key as ArchetypeKey] = (scores[key as ArchetypeKey] ?? 0) + pts;
      });
    });

    const { status, top } = summarizeScores(scores);
    const dominant = top[0];
    const secondary = top[1];

    const result = {
      version: TEST_VERSION,
      status,
      top,
      dominant,
      secondary,
      scores,
      answeredAt: new Date().toISOString(),
    };

    storeTestResult(result);
    track("test_complete");

    // Navigate to results
    router.push(`${DUONG_M01[lang].ketQua}?pattern=${dominant}`);
  }

  useVeDauCau(step === "testing" ? String(currentQ) : null);

  if (step === "intro") {
    return <IntroScreen onStart={startTest} />;
  }

  if (step === "submitting") {
    return <LoadingScreen />;
  }

  return (
      <div
        style={{
          minHeight: "calc(100vh - 64px)",
          backgroundColor: "#FAF9F6",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "2rem 1.25rem 4rem",
        }}
      >
        {/* Progress bar */}
        <div data-dau-cau style={{ width: "100%", maxWidth: "640px", marginBottom: "2rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "8px",
            }}
          >
            <button
              onClick={handleBack}
              style={{
                background: "none",
                border: "none",
                color: "#94A3B8",
                cursor: "pointer",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                padding: 0,
              }}
            >
              {T.quayLai}
            </button>
            <span style={{ color: "#94A3B8", fontSize: "13px" }}>
              {currentQ + 1} / {TOTAL_QUESTIONS}
            </span>
          </div>

          <div
            style={{
              height: "6px",
              backgroundColor: "#E7E2D6",
              borderRadius: "999px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: "linear-gradient(90deg, #192B43, #B99A61)",
                borderRadius: "999px",
                transition: "width 0.4s ease",
              }}
            />
          </div>
        </div>

        {/* Question card */}
        <div
          key={question.id}
          style={{
            width: "100%",
            maxWidth: "640px",
            backgroundColor: "white",
            borderRadius: "20px",
            padding: "2.5rem",
            boxShadow: "0 4px 24px rgba(28,26,62,0.1)",
            border: "1px solid #E7E2D6",
            animation: "fadeInUp 0.35s ease",
          }}
        >
          <p
            style={{
              color: "#192B43",
              fontFamily: "'Be Vietnam Pro', sans-serif",
              fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
              fontWeight: 700,
              lineHeight: 1.5,
              marginBottom: "0.5rem",
            }}
          >
            {question.text}
          </p>

          {question.subtext && (
            <p style={{ color: "#94A3B8", fontSize: "13px", marginBottom: "1.5rem" }}>
              {question.subtext}
            </p>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "1.5rem" }}>
            {(optionOrder[question.id] ?? question.options.map((_, i) => i)).map((i) => question.options[i]).map((option) => {
              const isSelected = selectedOption === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => handleOptionSelect(option.value)}
                  style={{
                    width: "100%",
                    textAlign: "left" as const,
                    padding: "14px 18px",
                    borderRadius: "12px",
                    border: isSelected ? "2px solid #192B43" : "2px solid #E7E2D6",
                    backgroundColor: isSelected ? "#F1EBDD" : "white",
                    color: isSelected ? "#0F1C2E" : "#1F3550",
                    fontSize: "14px",
                    lineHeight: 1.6,
                    fontWeight: isSelected ? 600 : 400,
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                    fontFamily: "'Inter', sans-serif",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = "#D8C59A";
                      e.currentTarget.style.backgroundColor = "#F8F7FF";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = "#E7E2D6";
                      e.currentTarget.style.backgroundColor = "white";
                    }
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      border: isSelected ? "2px solid #192B43" : "2px solid #CBD5E1",
                      backgroundColor: isSelected ? "#192B43" : "white",
                      marginRight: "12px",
                      verticalAlign: "middle",
                      flexShrink: 0,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {isSelected && (
                      <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "white", display: "block" }} />
                    )}
                  </span>
                  {option.label}
                </button>
              );
            })}
          </div>

          {/* Next button */}
          <div style={{ marginTop: "2rem", display: "flex", justifyContent: "flex-end" }}>
            <button
              onClick={handleNext}
              disabled={selectedOption === null}
              style={{
                background: selectedOption !== null
                  ? "linear-gradient(135deg, #22384F 0%, #192B43 100%)"
                  : "#E7E2D6",
                color: selectedOption !== null ? "white" : "#94A3B8",
                padding: "12px 28px",
                borderRadius: "999px",
                border: "none",
                fontSize: "15px",
                fontWeight: 700,
                cursor: selectedOption !== null ? "pointer" : "not-allowed",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                transition: "all 0.2s ease",
              }}
            >
              {currentQ === TOTAL_QUESTIONS - 1 ? T.xemKetQua : T.cauTiep}
            </button>
          </div>
        </div>

        {/* Privacy note */}
        <p style={{ color: "#CBD5E1", fontSize: "12px", marginTop: "1.5rem", textAlign: "center" }}>
          {T.riengTu}
        </p>
      </div>
  );
}

/* ─── Intro Screen ─── */
function IntroScreen({ onStart }: { onStart: () => void }) {
  const lang = useNgonNgu();
  const T = M01_CHU[lang];
  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        backgroundColor: "#FAF9F6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem 1.25rem",
      }}
    >
      <div
        style={{
          maxWidth: "560px",
          textAlign: "center",
        }}
      >
        {/* Hình minh họa (Hằng duyệt 14/12) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HINH_BAI.M01?.src}
          alt={T.hinhAlt}
          width={1200}
          height={800}
          style={{ display: "block", width: "100%", height: "auto", borderRadius: "16px", margin: "0 auto 2rem", background: "#EFEBE2" }}
        />

        <h1
          style={{
            color: "#192B43",
            fontFamily: "'Be Vietnam Pro', sans-serif",
            fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
            fontWeight: 800,
            marginBottom: "1rem",
            lineHeight: 1.2,
          }}
        >
          {T.ten}
        </h1>

        <p
          style={{
            color: "#64748B",
            fontSize: "16px",
            lineHeight: 1.75,
            marginBottom: "2rem",
          }}
        >
          {T.gioiThieu}
        </p>

        {/* How to */}
        <div
          style={{
            backgroundColor: "white",
            border: "1px solid #E7E2D6",
            borderRadius: "16px",
            padding: "1.5rem",
            marginBottom: "2rem",
            textAlign: "left" as const,
          }}
        >
          <h3
            style={{
              color: "#192B43",
              fontFamily: "'Be Vietnam Pro', sans-serif",
              fontSize: "14px",
              fontWeight: 700,
              marginBottom: "1rem",
              textTransform: "uppercase" as const,
              letterSpacing: "0.08em",
            }}
          >
            {T.meoTieuDe}
          </h3>
          {T.meo.map((tip) => (
            <div
              key={tip}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                marginBottom: "8px",
              }}
            >
              <span style={{ color: "#B99A61", marginTop: "2px", flexShrink: 0 }}>✓</span>
              <span style={{ color: "#64748B", fontSize: "14px" }}>{tip}</span>
            </div>
          ))}
        </div>

        <button
          onClick={onStart}
          style={{
            width: "100%",
            background: "linear-gradient(135deg, #22384F 0%, #192B43 100%)",
            color: "white",
            padding: "16px 32px",
            borderRadius: "999px",
            border: "none",
            fontSize: "16px",
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "'Be Vietnam Pro', sans-serif",
            boxShadow: "0 4px 20px rgba(124,111,247,0.35)",
            marginBottom: "1rem",
          }}
        >
          {T.batDau}
        </button>

        <p style={{ color: "#64748B", fontSize: "12px" }}>
          {T.duoiNut}
        </p>
        <NghienCuu bai="M01" lang={lang} style={{ marginTop: "2rem" }} />
      </div>
    </div>
  );
}

/* ─── Loading Screen ─── */
function LoadingScreen() {
  const T = M01_CHU[useNgonNgu()];
  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      {/* Animated logo */}
      <div
        style={{
          width: "72px",
          height: "72px",
          borderRadius: "20px",
          background: "linear-gradient(135deg, #192B43 0%, #B99A61 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "2rem",
          marginBottom: "2rem",
          animation: "pulse 1.5s ease-in-out infinite",
        }}
      >
        🧭
      </div>

      <h2
        style={{
          color: "#192B43",
          fontFamily: "'Be Vietnam Pro', sans-serif",
          fontSize: "1.5rem",
          fontWeight: 700,
          marginBottom: "0.75rem",
        }}
      >
        {T.dangTongHop}
      </h2>
      <p style={{ color: "#94A3B8", fontSize: "15px" }}>
        {T.dangTongHopPhu}
      </p>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(0.95); }
        }
      `}</style>
    </div>
  );
}
