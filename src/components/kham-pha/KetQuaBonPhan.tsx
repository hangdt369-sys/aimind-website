"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { track, type TrackEvent } from "@/lib/track";
import NghienCuu from "@/components/kham-pha/NghienCuu";
import type { BaiId } from "@/data/nghien-cuu";
import { NHIN_GAN } from "@/data/nhin-gan";

// Trang kết quả 4 phần, dùng chung cho các bài khám phá (chị Hằng duyệt 14/12):
// 1. Tên kết quả và %   2. Một việc nhỏ hôm nay + lời hẹn làm lại (7 ngày; Bản đồ nội tâm 30 ngày) (+ lần trước và lần này)
// 3. "Đọc thêm" gấp lại   4. Lưu kết quả qua email + một câu "Đây không phải chẩn đoán".
// Component chỉ hiển thị. Mỗi bài tự tính %, tự giữ popup và gửi email.

const FONT = "'Be Vietnam Pro', sans-serif";

export interface KetQuaPhanTram {
  icon?: string;
  name: string;
  /** null = không ghi % (ví dụ chiều đứng ở giữa của Chân dung tính cách: "Hướng ngoại: ở giữa"). */
  percent: number | null;
}

/** "Nhìn gần hơn": ba điều thấy ngay dưới tên kết quả (đề xuất 22/12). */
export interface NhinGan {
  manh: string[];
  chuaThay?: string;
  /** Dòng thứ ba: mặc định là "Hướng bạn có thể phát triển"; Thời tiết cảm xúc dùng "Mặt trái của điểm mạnh". */
  thuBa?: { tieuDe?: string; noiDung: string };
  /** Mã kết quả, để nhớ câu trả lời "có đúng với bạn không" trên máy theo từng kết quả. */
  ma?: string;
}

const DUNG_KHONG_KEY = "aimind_dung_khong_v1";
type ChonDung = (typeof NHIN_GAN.chon)[number]["key"];

function DungKhong({ bai, ma }: { bai: BaiId; ma: string }) {
  const id = `${bai}:${ma}`;
  const [chon, setChon] = useState<ChonDung | null>(null);
  useEffect(() => {
    try {
      const all = JSON.parse(localStorage.getItem(DUNG_KHONG_KEY) || "{}") as Record<string, ChonDung>;
      setChon(all[id] ?? null);
    } catch {}
  }, [id]);
  function tra(k: ChonDung) {
    if (chon === k) return;
    setChon(k);
    try {
      const all = JSON.parse(localStorage.getItem(DUNG_KHONG_KEY) || "{}") as Record<string, ChonDung>;
      all[id] = k;
      localStorage.setItem(DUNG_KHONG_KEY, JSON.stringify(all));
    } catch {}
    track(`dung_khong_${bai.toLowerCase()}_${k}` as TrackEvent);
  }
  return (
    <div style={{ borderTop: "1px solid #F1EBDD", paddingTop: "1rem" }}>
      <p style={{ color: "#475569", fontSize: "14px", margin: "0 0 8px" }}>{NHIN_GAN.hoi}</p>
      <div role="group" aria-label={NHIN_GAN.hoi} style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {NHIN_GAN.chon.map((o) => (
          <button
            key={o.key}
            type="button"
            className="kp-btn"
            aria-pressed={chon === o.key}
            onClick={() => tra(o.key)}
            style={{
              fontFamily: "inherit", fontSize: "14px", fontWeight: 600, minHeight: "44px", padding: "10px 13px", borderRadius: "999px", cursor: "pointer",
              border: chon === o.key ? "1px solid #192B43" : "1px solid #D6CFC0",
              background: chon === o.key ? "#192B43" : "white",
              color: chon === o.key ? "white" : "#192B43",
            }}
          >
            {o.label}
          </button>
        ))}
      </div>
      {chon && <p role="status" style={{ color: "#64748B", fontSize: "13px", margin: "8px 0 0" }}>{NHIN_GAN.camOn}</p>}
    </div>
  );
}

export interface KetQuaBonPhanProps {
  hero: { icon?: string; label: string; title: string; tagline?: string; percent: number | null; percentLabel?: string; color: string };
  others?: KetQuaPhanTram[];
  /** Nhãn ô nhỏ dưới tên kết quả. Mặc định: "Cũng đang có mặt trong câu trả lời của bạn:" */
  othersLabel?: string;
  othersNote?: string;
  today: { prompt: string; subtext?: string; href?: string; cta?: string; note?: string; onOpen?: () => void };
  retakeHref: string;
  /** Số ngày hẹn làm lại. Mặc định 7 (bài đo 7 ngày gần đây); Bản đồ nội tâm dùng 30. */
  retakeDays?: number;
  /** Câu hẹn làm lại riêng, thay cho câu mặc định "N ngày nữa làm lại để xem % của bạn đổi thế nào." */
  retakeText?: string;
  nhinGan?: NhinGan | null;
  compare?: { date: string; rows: { name: string; before: number; now: number }[] } | null;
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
  hero, others, othersLabel, othersNote, today, retakeHref, retakeDays = 7, retakeText, nhinGan, compare, moreTitle, children, onEmail, emailSent, emailLabel, links, ghiChu, bai,
}: KetQuaBonPhanProps) {
  return (
    <main style={{ flex: 1, backgroundColor: "#FAF9F6" }}>
      {/* 1. Tên kết quả và % */}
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
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: "0.5rem",
            }}
          >
            {hero.title}
          </h1>
          {hero.percent !== null && (
            <p style={{ color: "#D8C59A", fontFamily: FONT, fontSize: "2.4rem", fontWeight: 800, lineHeight: 1.1, marginBottom: "0.75rem" }}>
              {hero.percentLabel ? <span style={{ fontSize: "1.4rem", fontWeight: 700, marginRight: "0.5rem" }}>{hero.percentLabel}</span> : null}
              {hero.percent}%
            </p>
          )}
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
              <p style={{ color: "#CBD5E1", fontSize: "13px", marginBottom: "6px" }}>{othersLabel ?? "Cũng đang có mặt trong câu trả lời của bạn:"}</p>
              <p style={{ color: "white", fontSize: "14px", fontWeight: 600, marginBottom: othersNote ? "8px" : 0 }}>
                {others.map((o) => `${o.icon ? `${o.icon} ` : ""}${o.name}${o.percent === null ? "" : ` ${o.percent}%`}`).join("  ·  ")}
              </p>
              {othersNote && <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: 1.6 }}>{othersNote}</p>}
            </div>
          )}
        </div>
      </section>

      <div className="container-main" style={{ paddingTop: "2rem", paddingBottom: "4rem", maxWidth: "720px" }}>
        {nhinGan && (nhinGan.manh.length > 0 || nhinGan.chuaThay || nhinGan.thuBa) && (
          <section
            aria-labelledby="kq-nhin-gan"
            data-clarity-mask="true"
            style={{ backgroundColor: "white", border: "1px solid #E7E2D6", borderRadius: "20px", padding: "1.5rem", marginBottom: "1.25rem" }}
          >
            <h2 id="kq-nhin-gan" style={{ color: "#8A6D3B", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 1rem" }}>
              {NHIN_GAN.tieuDe}
            </h2>
            <div style={{ display: "grid", gap: "1.1rem" }}>
              {nhinGan.manh.length > 0 && (
                <div>
                  <h3 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1rem", fontWeight: 700, margin: "0 0 0.4rem" }}>✦ {NHIN_GAN.manh}</h3>
                  {nhinGan.manh.length === 1 ? (
                    <p style={{ color: "#1F3550", fontSize: "15px", lineHeight: 1.7, margin: 0 }}>{nhinGan.manh[0]}</p>
                  ) : (
                    <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: "4px" }}>
                      {nhinGan.manh.map((m) => <li key={m} style={{ color: "#1F3550", fontSize: "15px", lineHeight: 1.6 }}>{m}</li>)}
                    </ul>
                  )}
                </div>
              )}
              {nhinGan.chuaThay && (
                <div style={{ borderTop: "1px solid #F1EBDD", paddingTop: "1rem" }}>
                  <h3 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1rem", fontWeight: 700, margin: "0 0 0.4rem" }}>◐ {NHIN_GAN.chuaThay}</h3>
                  <p style={{ color: "#1F3550", fontSize: "15px", lineHeight: 1.7, margin: 0 }}>{nhinGan.chuaThay}</p>
                </div>
              )}
              {nhinGan.thuBa && (
                <div style={{ borderTop: "1px solid #F1EBDD", paddingTop: "1rem" }}>
                  <h3 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1rem", fontWeight: 700, margin: "0 0 0.4rem" }}>→ {nhinGan.thuBa.tieuDe ?? NHIN_GAN.phatTrien}</h3>
                  <p style={{ color: "#1F3550", fontSize: "15px", lineHeight: 1.7, margin: 0 }}>{nhinGan.thuBa.noiDung}</p>
                </div>
              )}
              {bai && nhinGan.ma && <DungKhong bai={bai} ma={nhinGan.ma} />}
            </div>
          </section>
        )}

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
            Một việc nhỏ hôm nay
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
            {today.cta ?? "Viết vào nhật ký →"}
          </Link>
          )}
          {today.note && <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: 1.6, textAlign: "center", marginBottom: "1rem" }}>{today.note}</p>}
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: "1rem", textAlign: "center" }}>
            <p style={{ color: "#E2E8F0", fontSize: "14px", lineHeight: 1.6 }}>
              🗓️ {retakeText ?? `${retakeDays} ngày nữa làm lại để xem % của bạn đổi thế nào.`}
            </p>
            <Link href={retakeHref} style={{ color: "#D8C59A", fontSize: "13px", fontWeight: 600 }}>
              Làm lại bài khi đến hẹn →
            </Link>
          </div>
        </div>

        {compare && compare.rows.length > 0 && (
          <div className="card-base" style={{ padding: "1.5rem", marginBottom: "1.25rem" }}>
            <h2 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1rem", fontWeight: 700, marginBottom: "0.75rem" }}>
              Lần trước ({compare.date}) và lần này
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              {compare.rows.map((r) => {
                const diff = r.now - r.before;
                return (
                  <div key={r.name} style={{ display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "14px", padding: "6px 0", borderBottom: "1px solid #F1EBDD" }}>
                    <span style={{ color: "#1F3550" }}>{r.name}</span>
                    <span style={{ color: "#192B43", whiteSpace: "nowrap" }}>
                      {r.before}% → <b>{r.now}%</b>
                      <span style={{ color: diff === 0 ? "#94A3B8" : "#B99A61", marginLeft: "6px", fontSize: "12px" }}>
                        {diff === 0 ? "giữ nguyên" : `${diff > 0 ? "+" : ""}${diff}`}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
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
            {emailSent ? "✓ Đã gửi kết quả vào email của bạn" : emailLabel ?? "📬 Nhận bản diễn giải chi tiết qua email"}
          </button>
          {links && <div style={{ marginBottom: "1rem" }}>{links}</div>}
          <p style={{ color: ghiChu ? "#475569" : "#94A3B8", fontSize: "13px", lineHeight: 1.6 }}>{ghiChu ?? "Đây không phải chẩn đoán."}</p>
        </div>
        {bai && <NghienCuu bai={bai} style={{ marginTop: "1.25rem" }} />}
      </div>
    </main>
  );
}
