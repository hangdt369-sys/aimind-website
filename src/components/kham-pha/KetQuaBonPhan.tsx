"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import NghienCuu from "@/components/kham-pha/NghienCuu";
import type { BaiId } from "@/data/nghien-cuu";
import { KHUON_KET_QUA } from "@/data/m01-chu";
import { useNgonNgu } from "@/lib/use-ngon-ngu";

// Trang kết quả 4 phần, dùng chung cho các bài khám phá (chị Hằng duyệt 14/12):
// 1. Tên kết quả   2. Một việc nhỏ hôm nay + lời hẹn làm lại (7 ngày; Bản đồ nội tâm 30 ngày) (+ lần trước và lần này)
// 3. "Đọc thêm" gấp lại   4. Lưu kết quả qua email + một câu "Đây không phải chẩn đoán".
// 29/12 chị Hằng chốt "Giữ thanh, bỏ con số": không hiện % ở bất kỳ bài nào.
// Component chỉ hiển thị. Mỗi bài tự tính kết quả, tự giữ popup và gửi email.

const FONT = "'Be Vietnam Pro', sans-serif";

export interface KetQuaKem {
  icon?: string;
  name: string;
  /** Chữ chỉ mức, ví dụ "thường", "nghiêng rõ". */
  muc?: string;
}

export interface KetQuaBonPhanProps {
  hero: { icon?: string; label: string; title: string; tagline?: string; color: string };
  others?: KetQuaKem[];
  /** Nhãn ô nhỏ dưới tên kết quả. Mặc định: "Cũng đang có mặt trong câu trả lời của bạn:" */
  othersLabel?: string;
  othersNote?: string;
  today: { prompt: string; subtext?: string; href?: string; cta?: string; note?: string; onOpen?: () => void; them?: { label: string; prompt: string } };
  retakeHref: string;
  /** Số ngày hẹn làm lại. Mặc định 7 (bài đo 7 ngày gần đây); Bản đồ nội tâm dùng 30. */
  retakeDays?: number;
  compare?: { date: string; rows: { name: string; before: number; now: number; ends?: { lo: string; hi: string } }[] } | null;
  moreTitle: string;
  children: ReactNode;
  onEmail: () => void;
  emailSent?: boolean;
  /** Chữ trên nút email ở cuối trang. */
  emailLabel?: string;
  links?: ReactNode;
  /** Câu nhắc cuối trang, thay cho "Đây không phải chẩn đoán." (ví dụ câu sức khỏe của Nhịp cơ thể), để không lặp hai câu. */
  ghiChu?: string;
  /** Bài nào, để hiện khối "Bài này dựa trên nghiên cứu nào?" ở cuối trang. */
  bai?: BaiId;
}

export default function KetQuaBonPhan({
  hero, others, othersLabel, othersNote, today, retakeHref, retakeDays = 7, compare, moreTitle, children, onEmail, emailSent, emailLabel, links, ghiChu, bai,
}: KetQuaBonPhanProps) {
  const lang = useNgonNgu();
  const T = KHUON_KET_QUA[lang];
  return (
    <main style={{ flex: 1, backgroundColor: "#FAF9F6" }}>
      {/* 1. Tên kết quả */}
      <section
        style={{
          background: "linear-gradient(160deg, #192B43 0%, #22384F 100%)",
          padding: "3.5rem 0 3rem",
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
            backgroundImage: `radial-gradient(circle at 30% 70%, ${hero.color}20 0%, transparent 50%)`,
          }}
        />
        <div className="container-main" style={{ position: "relative", maxWidth: "720px" }}>
          {hero.icon && <div style={{ fontSize: "3.5rem", marginBottom: "0.75rem" }}>{hero.icon}</div>}
          <div
            style={{
              display: "inline-block",
              backgroundColor: `${hero.color}25`,
              border: `1px solid ${hero.color}50`,
              borderRadius: "999px",
              padding: "4px 16px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: "#D8C59A",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            {hero.label}
          </div>
          <h1
            style={{
              color: "white",
              fontFamily: FONT,
              fontSize: "clamp(1.8rem, 5vw, 2.8rem)",
              textWrap: "balance",
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: "0.5rem",
            }}
          >
            {hero.title}
          </h1>
          {hero.tagline && (
            <p style={{ color: "#CBD5E1", fontSize: "1.05rem", fontStyle: "italic", marginBottom: "1.25rem" }}>
              &ldquo;{hero.tagline}&rdquo;
            </p>
          )}
          {others && others.length > 0 && (
            <div
              style={{
                maxWidth: "560px",
                margin: "0 auto",
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "14px",
                padding: "12px 16px",
              }}
            >
              <p style={{ color: "#CBD5E1", fontSize: "13px", marginBottom: "6px" }}>{othersLabel ?? T.cungCoMat}</p>
              <p style={{ color: "white", fontSize: "14px", fontWeight: 600, marginBottom: othersNote ? "8px" : 0 }}>
                {others.map((o) => `${o.icon ? `${o.icon} ` : ""}${o.name}${o.muc ? `: ${o.muc}` : ""}`).join("  ·  ")}
              </p>
              {othersNote && <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: 1.6 }}>{othersNote}</p>}
            </div>
          )}
        </div>
      </section>

      <div className="container-main" style={{ paddingTop: "2rem", paddingBottom: "4rem", maxWidth: "720px" }}>
        {/* 2. Một việc nhỏ hôm nay */}
        <div
          style={{
            background: "linear-gradient(135deg, #192B43 0%, #22384F 100%)",
            borderRadius: "20px",
            padding: "2rem",
            marginBottom: "1.25rem",
            color: "white",
          }}
        >
          <p style={{ color: "#D8C59A", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            {T.viecNho}
          </p>
          <h2 style={{ color: "white", fontFamily: FONT, fontSize: "1.25rem", fontWeight: 800, lineHeight: 1.4, marginBottom: "0.5rem" }}>
            {today.prompt}
          </h2>
          {today.subtext && <p style={{ color: "#CBD5E1", fontSize: "14px", lineHeight: 1.6, marginBottom: "1.25rem" }}>{today.subtext}</p>}
          {today.href && (
          <Link
            href={today.href}
            onClick={today.onOpen}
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
            {today.cta ?? T.vietNhatKy}
          </Link>
          )}
          {today.note && <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: 1.6, textAlign: "center", marginBottom: "1rem" }}>{today.note}</p>}
          {today.them && (
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", padding: "1rem 0" }}>
              <p style={{ color: "#D8C59A", fontSize: "13px", fontWeight: 700, marginBottom: "0.4rem" }}>{today.them.label}</p>
              <p style={{ color: "white", fontSize: "16px", fontWeight: 600, lineHeight: 1.6 }}>{today.them.prompt}</p>
            </div>
          )}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: "1rem", textAlign: "center" }}>
            <p style={{ color: "#E2E8F0", fontSize: "14px", lineHeight: 1.6 }}>
              🗓️ {T.lamLaiSau(retakeDays)}
            </p>
            <Link href={retakeHref} style={{ color: "#D8C59A", fontSize: "13px", fontWeight: 600 }}>
              {T.lamLai}
            </Link>
          </div>
        </div>

        {compare && compare.rows.length > 0 && (
          <div className="card-base" style={{ padding: "1.5rem", marginBottom: "1.25rem" }}>
            <h2 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1rem", fontWeight: 700, marginBottom: "0.75rem" }}>
              {T.lanTruoc(compare.date)}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {compare.rows.map((r) => {
                const diff = r.now - r.before;
                const doi = diff === 0 ? T.giuNguyen : r.ends ? T.dichVe(diff > 0 ? r.ends.hi : r.ends.lo) : diff > 0 ? T.nhieuHon : T.itHon;
                return (
                  <div key={r.name}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "14px", marginBottom: "6px" }}>
                      <span style={{ color: "#1F3550" }}>{r.name}</span>
                      <span style={{ color: diff === 0 ? "#64748B" : "#192B43", fontWeight: diff === 0 ? 400 : 700, textAlign: "right" }}>{doi}</span>
                    </div>
                    {([[r.before, "#CFC8B8"], [r.now, "#B99A61"]] as const).map(([v, mau], i) => (
                      <div key={i} aria-hidden style={{ position: "relative", height: "6px", borderRadius: "999px", background: "#F1EBDD", overflow: r.ends ? "visible" : "hidden", marginBottom: "5px" }}>
                        {r.ends
                          ? <div style={{ position: "absolute", top: "-2px", left: `calc(${v}% - 5px)`, width: "10px", height: "10px", borderRadius: "50%", background: mau }} />
                          : <div style={{ width: `${v}%`, height: "100%", borderRadius: "999px", background: mau }} />}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
            <p style={{ color: "#64748B", fontSize: "12px", lineHeight: 1.6, margin: "10px 0 0" }}>{T.chuThichSoSanh}</p>
          </div>
        )}

        {/* 3. Đọc thêm, gấp lại */}
        <details className="ket-qua-doc-ky" style={{ marginBottom: "1.5rem" }}>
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
              marginBottom: "1.25rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>{moreTitle}</span>
            <span aria-hidden style={{ color: "#B99A61" }}>＋</span>
          </summary>
          {children}
        </details>

        {/* 4. Lưu kết quả */}
        <div className="card-base" style={{ padding: "1.5rem", textAlign: "center" }}>
          <button
            type="button"
            onClick={onEmail}
            disabled={emailSent}
            style={{
              width: "100%",
              backgroundColor: "#192B43",
              color: "white",
              padding: "14px 20px",
              borderRadius: "12px",
              border: "none",
              fontSize: "15px",
              fontWeight: 700,
              cursor: emailSent ? "default" : "pointer",
              fontFamily: "inherit",
              marginBottom: links ? "0.75rem" : "1rem",
              opacity: emailSent ? 0.7 : 1,
            }}
          >
            {emailSent ? T.daGui : emailLabel ?? T.nhanEmail}
          </button>
          {links && <div style={{ marginBottom: "1rem" }}>{links}</div>}
          <p style={{ color: ghiChu ? "#475569" : "#94A3B8", fontSize: "13px", lineHeight: 1.6 }}>{ghiChu ?? T.khongChanDoan}</p>
        </div>
        {bai && <NghienCuu bai={bai} lang={lang} style={{ marginTop: "1.25rem" }} />}
      </div>
    </main>
  );
}
