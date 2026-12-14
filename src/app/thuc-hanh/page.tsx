"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { practices } from "@/data/practices";


type Session = "morning" | "pattern" | "evening";

function PracticeContent() {
  const searchParams = useSearchParams();
  const moThuc = searchParams.get("mo-thuc") ?? "can-bang";
  const practice = practices[moThuc] ?? practices["can-bang"];
  const [session, setSession] = useState<Session>("morning");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showGuide, setShowGuide] = useState(false);

  const sessionData = {
    morning: { label: "Buổi Sáng", emoji: "🌅", prompts: practice.morning },
    pattern: { label: "Quan Sát Mô Thức", emoji: "🔍", prompts: practice.pattern },
    evening: { label: "Buổi Tối", emoji: "🌙", prompts: practice.evening },
  };

  const currentSession = sessionData[session];

  return (
    <>
      <main style={{ flex: 1, backgroundColor: "#FAF9F6" }}>

        {/* Hero */}
        <section style={{ background: "linear-gradient(135deg, #192B43 0%, #22384F 100%)", padding: "4rem 0 3rem" }}>
          <div className="container-main" style={{ maxWidth: "700px", textAlign: "center" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>{practice.icon}</div>
            <div style={{
              display: "inline-block",
              backgroundColor: `${practice.color}20`,
              border: `1px solid ${practice.color}40`,
              borderRadius: "999px",
              padding: "4px 16px",
              fontSize: "12px",
              fontWeight: 700,
              color: "#D8C59A",
              letterSpacing: "0.08em",
              textTransform: "uppercase" as const,
              marginBottom: "1rem",
            }}>
              Công cụ thực hành miễn phí
            </div>
            <h1 style={{
              color: "white",
              fontFamily: "'Be Vietnam Pro', sans-serif",
              fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
              fontWeight: 800,
              marginBottom: "0.5rem",
              lineHeight: 1.2,
            }}>
              Nhật Ký Quan Sát Mô Thức
            </h1>
            <p style={{ color: "#D8C59A", fontSize: "15px", marginBottom: "0.5rem", fontWeight: 600 }}>
              Mô thức: {practice.name}
            </p>
            <p style={{ color: "#94A3B8", fontSize: "14px", fontStyle: "italic" }}>&ldquo;{practice.tagline}&rdquo;</p>

            <button
              onClick={() => setShowGuide(!showGuide)}
              style={{
                marginTop: "1.5rem",
                backgroundColor: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#CBD5E1",
                padding: "8px 20px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {showGuide ? "Ẩn hướng dẫn" : "📖 Xem hướng dẫn sử dụng"}
            </button>
          </div>
        </section>

        {/* Hướng dẫn sử dụng */}
        {showGuide && (
          <section style={{ backgroundColor: "#192B43", padding: "0 0 2rem" }}>
            <div className="container-main" style={{ maxWidth: "700px" }}>
              <div style={{
                backgroundColor: "rgba(124,111,247,0.1)",
                border: "1px solid rgba(124,111,247,0.2)",
                borderRadius: "16px",
                padding: "2rem",
              }}>
                <h2 style={{ color: "white", fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 700, fontSize: "1rem", marginBottom: "1.25rem" }}>
                  📖 Hướng dẫn sử dụng
                </h2>
                <div style={{ display: "flex", flexDirection: "column" as const, gap: "1rem" }}>
                  {[
                    { icon: "⏰", title: "Dùng 3 lần mỗi ngày", desc: "Buổi sáng (trước khi bắt đầu ngày), giữa ngày (quan sát mô thức), buổi tối (nhìn lại)." },
                    { icon: "✍️", title: "Viết thật — không cần hoàn hảo", desc: "Không ai đọc câu trả lời của bạn. Viết những gì thực sự xuất hiện trong đầu — không phán xét, không chỉnh sửa." },
                    { icon: "🔁", title: "Làm mỗi ngày trong 21 ngày", desc: "Thay đổi không đến từ hiểu biết — mà từ quan sát lặp đi lặp lại. 21 ngày để nhận ra khuôn mẫu rõ hơn." },
                    { icon: "📌", title: "Không bắt buộc phải làm đủ", desc: "Nếu chỉ làm được buổi sáng — ổn. Điều quan trọng là nhất quán, không phải hoàn hảo." },
                    { icon: "💾", title: "Lưu lại câu trả lời của bạn", desc: "Sao chép câu trả lời vào note/journal riêng để đọc lại sau. Công cụ này không lưu dữ liệu của bạn." },
                  ].map((item) => (
                    <div key={item.title} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                      <span style={{ fontSize: "1.2rem", flexShrink: 0 }}>{item.icon}</span>
                      <div>
                        <p style={{ color: "white", fontWeight: 600, fontSize: "14px", marginBottom: "2px" }}>{item.title}</p>
                        <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: 1.6 }}>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Session tabs */}
        <div style={{ backgroundColor: "white", borderBottom: "1px solid #E7E2D6", position: "sticky" as const, top: 0, zIndex: 10 }}>
          <div className="container-main" style={{ maxWidth: "700px", display: "flex", gap: 0 }}>
            {(Object.entries(sessionData) as [Session, typeof sessionData[Session]][]).map(([key, val]) => (
              <button
                key={key}
                onClick={() => setSession(key)}
                style={{
                  flex: 1,
                  padding: "1rem 0.5rem",
                  border: "none",
                  borderBottom: session === key ? `3px solid ${practice.color}` : "3px solid transparent",
                  backgroundColor: "transparent",
                  color: session === key ? practice.color : "#94A3B8",
                  fontWeight: session === key ? 700 : 500,
                  fontSize: "13px",
                  cursor: "pointer",
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                  transition: "all 0.2s",
                }}
              >
                {val.emoji} {val.label}
              </button>
            ))}
          </div>
        </div>

        {/* Practice prompts */}
        <section style={{ padding: "2.5rem 0 5rem" }}>
          <div className="container-main" style={{ maxWidth: "700px" }}>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "1.5rem" }}>
              {currentSession.prompts.map((item, idx) => {
                const key = `${session}-${idx}`;
                return (
                  <div
                    key={key}
                    style={{
                      backgroundColor: "white",
                      borderRadius: "16px",
                      padding: "1.75rem",
                      border: "1px solid #E7E2D6",
                      borderLeft: `4px solid ${practice.color}`,
                    }}
                  >
                    <p style={{
                      color: "#192B43",
                      fontFamily: "'Be Vietnam Pro', sans-serif",
                      fontWeight: 700,
                      fontSize: "15px",
                      marginBottom: "0.35rem",
                      lineHeight: 1.5,
                    }}>
                      {idx + 1}. {item.prompt}
                    </p>
                    <p style={{ color: "#94A3B8", fontSize: "12px", marginBottom: "1rem", fontStyle: "italic" }}>
                      {item.subtext}
                    </p>
                    <textarea
                      value={answers[key] ?? ""}
                      onChange={(e) => setAnswers(prev => ({ ...prev, [key]: e.target.value }))}
                      placeholder="Viết câu trả lời của bạn ở đây..."
                      rows={4}
                      style={{
                        width: "100%",
                        padding: "12px 14px",
                        borderRadius: "10px",
                        border: "1px solid #E7E2D6",
                        fontSize: "14px",
                        color: "#192B43",
                        backgroundColor: "#FAF9F6",
                        resize: "vertical" as const,
                        outline: "none",
                        lineHeight: 1.7,
                        fontFamily: "inherit",
                        boxSizing: "border-box" as const,
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Reminder */}
            <div style={{
              marginTop: "2rem",
              backgroundColor: `${practice.color}10`,
              border: `1px solid ${practice.color}25`,
              borderRadius: "14px",
              padding: "1.5rem",
              textAlign: "center" as const,
            }}>
              <p style={{ color: practice.color, fontSize: "13px", fontWeight: 700, marginBottom: "0.5rem", textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>
                Nhắc nhở
              </p>
              <p style={{ color: "#334155", fontSize: "15px", lineHeight: 1.8, fontStyle: "italic" }}>
                &ldquo;{practice.reminder}&rdquo;
              </p>
            </div>

            {/* CTA */}
            <div style={{ textAlign: "center" as const, marginTop: "2.5rem" }}>
              <p style={{ color: "#94A3B8", fontSize: "13px", marginBottom: "1rem" }}>
                Muốn tìm hiểu thêm về mô thức của mình?
              </p>
              <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" as const }}>
                <Link
                  href="/thu-vien"
                  style={{
                    display: "inline-block",
                    backgroundColor: "white",
                    border: "1px solid #E7E2D6",
                    color: "#192B43",
                    padding: "12px 24px",
                    borderRadius: "999px",
                    fontSize: "14px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  Đọc thêm trong thư viện
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}

export default function ThucHanhPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}><p style={{ color: "#94A3B8" }}>Đang tải...</p></div>}>
      <PracticeContent />
    </Suspense>
  );
}
