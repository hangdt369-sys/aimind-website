import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { articles } from "@/lib/articles";
import { BRAND_TAGLINE } from "@/data/brand";
import { CAC_BAI_TEXT } from "@/data/cac-bai-kham-pha";

export const metadata: Metadata = {
  title: `AIMIND — ${BRAND_TAGLINE.replace(/\.$/, "")} | Bản đồ nội tâm miễn phí`,
  description: "Mỗi người sống trên một hành tinh nhỏ của riêng mình. Khám phá chính mình qua Bản đồ nội tâm, đọc để hiểu và du hành trong vũ trụ AIMIND.",
  openGraph: {
    title: `AIMIND — ${BRAND_TAGLINE.replace(/\.$/, "")}`,
    description: "Khám phá chính mình. Lắng nghe người khác. Mở rộng thế giới của bạn.",
    images: [{ url: "/anh/og/tg-01_web-og-logo_1200x630_v2.jpg", width: 1200, height: 630, alt: "Tiểu hành tinh AIMIND giữa vũ trụ ban đêm, những hòn đảo nổi và đèn lồng sáng" }],
  },
};

const FONT = "'Be Vietnam Pro', sans-serif";
const eyebrow = { color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "0.75rem" };
const h2 = { color: "white", fontFamily: FONT, fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, marginBottom: "1rem", lineHeight: 1.3 };
const lead = { color: "#CBD5E1", maxWidth: "720px", margin: "0 auto 2rem", textWrap: "balance" as const, lineHeight: 1.75 };
const btnGold = { display: "inline-block", background: "linear-gradient(135deg, #D2B67F 0%, #B99A61 100%)", color: "#192B43", padding: "16px 36px", borderRadius: "999px", fontSize: "16px", fontWeight: 700, textDecoration: "none", fontFamily: FONT } as const;
const btnViolet = { display: "inline-block", background: "#192B43", color: "#FAF9F6", padding: "16px 36px", borderRadius: "999px", fontSize: "16px", fontWeight: 700, textDecoration: "none", fontFamily: FONT } as const;
const linkSoft = { color: "#E6E3FA", fontSize: "15px", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "4px", fontFamily: FONT } as const;
const btnGhost = { display: "inline-block", border: "1px solid rgba(196,192,224,0.5)", color: "#E6E3FA", padding: "16px 32px", borderRadius: "999px", fontSize: "16px", fontWeight: 600, textDecoration: "none", fontFamily: FONT } as const;

export default function HomePage() {
  return (
    <main style={{ flex: 1 }}>
      <HeroSection />
      <PlanetSection />
      <MapSection />
      <SharedSkySection />
      <KnowledgeSection />
      <CtaSection />
    </main>
  );
}

function HeroSection() {
  return (
    <section style={{ background: "linear-gradient(160deg, #0B1626 0%, #13233A 55%, #192B43 100%)", padding: "6rem 0 5rem", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 80%, rgba(185,154,97,0.10) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(185,154,97,0.08) 0%, transparent 45%)" }} />
      <div className="container-main" style={{ position: "relative", textAlign: "center" }}>
        <p style={{ ...eyebrow }}>Vũ trụ AIMIND</p>
        <h1 style={{ color: "white", fontSize: "clamp(2.2rem, 6vw, 3.8rem)", fontWeight: 800, lineHeight: 1.15, fontFamily: FONT, letterSpacing: "-0.03em", maxWidth: "980px", margin: "0 auto 1.5rem", textWrap: "balance" }}>
          Mỗi người sống trên một hành tinh nhỏ của riêng mình.
        </h1>
        <p style={{ color: "#CBD5E1", fontSize: "clamp(1rem, 2.5vw, 1.2rem)", lineHeight: 1.75, maxWidth: "760px", margin: "0 auto 2.5rem", textWrap: "balance" }}>
          Khám phá chính mình. Lắng nghe người khác. Mở rộng thế giới của bạn.
        </p>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}>
          <a href="/vu-tru" style={btnGold}>Du hành vũ trụ</a>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 28px" }}>
            <Link href="/kham-pha" style={linkSoft}>{CAC_BAI_TEXT.trangChuLink}</Link>
            <Link href="/kham-pha/ban-do-noi-tam" style={linkSoft}>Bản đồ nội tâm →</Link>
            <Link href="/thu-vien" style={linkSoft}>Đọc để hiểu →</Link>
          </div>
        </div>
        <div style={{ marginTop: "2.5rem", display: "flex", justifyContent: "center", gap: "1.75rem", flexWrap: "wrap" }}>
          {["Không cần tài khoản hay email", "Thả một chiếc đèn mang điều bạn muốn nói", "Không gán nhãn, không chẩn đoán"].map((t) => (
            <span key={t} style={{ color: "#94A3B8", fontSize: "13px", fontWeight: 600 }}>✦ {t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanetSection() {
  return (
    <section style={{ padding: "5rem 0", background: "linear-gradient(180deg, #192B43 0%, #0F1C2E 100%)" }}>
      <div className="container-main" style={{ textAlign: "center" }}>
        <p style={eyebrow}>Tiểu hành tinh của tôi</p>
        <h2 style={h2}>Một vũ trụ, mỗi người một tiểu hành tinh</h2>
        <p style={lead}>Tiểu hành tinh là nơi bạn quay về với chính mình. Trên đó có ba hòn đảo: Thân, Tâm, Trí. Chạm vào ảnh để bước vào.</p>
        <a href="/vu-tru" aria-label="Du hành vũ trụ AIMIND" style={{ display: "block", maxWidth: "1040px", margin: "0 auto 2rem", borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(184,179,250,0.25)", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
          <Image src="/vu-tru.jpg" alt="Tiểu hành tinh của bạn giữa vũ trụ AIMIND, với những hòn đảo nổi và đèn lồng sáng" width={1447} height={747} sizes="(max-width: 1100px) 100vw, 1040px" style={{ width: "100%", height: "auto", display: "block" }} />
        </a>
        <a href="/vu-tru" style={btnGold}>Du hành vũ trụ</a>
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section style={{ padding: "5rem 0", background: "linear-gradient(180deg, #0F1C2E 0%, #13233A 100%)" }}>
      <div className="container-main" style={{ textAlign: "center" }}>
        <p style={{ ...eyebrow }}>Bản đồ nội tâm · miễn phí</p>
        <h2 style={h2}>12 câu hỏi để hiểu mình hơn</h2>
        <p style={{ ...lead, maxWidth: "760px", marginBottom: "2rem" }}>Khoảng 5 phút, không cần đăng ký. Kết quả là điểm khởi đầu để quan sát những xu hướng đang nổi bật trong câu trả lời hiện tại, không phải chẩn đoán hay nhãn cố định.</p>
        <Link href="/kham-pha/ban-do-noi-tam" style={btnGold}>Mở bản đồ nội tâm</Link>
        <p style={{ marginTop: "1.25rem" }}><Link href="/kham-pha" style={linkSoft}>{CAC_BAI_TEXT.trangChuMuc}</Link></p>
      </div>
    </section>
  );
}

function SharedSkySection() {
  return (
    <section style={{ padding: "4.5rem 0", background: "radial-gradient(ellipse at 20% 0%, #243B5A 0%, #13233A 55%, #0F1C2E 100%)", position: "relative", overflow: "hidden" }}>
      <div className="container-main" style={{ textAlign: "center", position: "relative" }}>
        <p style={eyebrow}>Không gian chung</p>
        <h2 style={h2}>Khoảng trời chung</h2>
        <p style={lead}>Mỗi người có một tiểu hành tinh riêng. Bạn có thể thả một chiếc đèn mang điều mình muốn nói, đèn được giữ riêng trên máy của bạn. Những chiếc đèn đang bay là đèn mẫu AIMIND viết sẵn; chia sẻ với mọi người sẽ mở khi có người kiểm duyệt. Không cần làm gì trước để vào.</p>
        <a href="/vu-tru" style={btnGold}>Đến khoảng trời chung</a>
      </div>
    </section>
  );
}

function KnowledgeSection() {
  const picks = [
    "4-kieu-gan-bo",
    "cam-xuc-bi-kim-nen-di-dau",
    "mo-thuc-noi-tam-co-ban",
  ];
  const list = picks.map((p) => articles.find((a) => a.slug.startsWith(p))).filter((a): a is NonNullable<typeof a> => !!a);
  const shown = list.length === 3 ? list : articles.slice(0, 3);
  return (
    <section style={{ padding: "5rem 0", background: "#FAF9F6" }}>
      <div className="container-main" style={{ textAlign: "center" }}>
        <p style={{ ...eyebrow }}>Tri thức AIMIND</p>
        <h2 style={{ ...h2, color: "#192B43" }}>Đọc để hiểu mình hơn</h2>
        <p style={{ ...lead, color: "#475569" }}>Những bài viết về cảm xúc, mối quan hệ và cách ta nghĩ, viết bằng ngôn ngữ đời thường và dựa trên khoa học.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem", maxWidth: "1040px", margin: "0 auto 2rem", textAlign: "left" }}>
          {shown.map((a) => (
            <Link key={a.slug} href={"/kien-thuc/bai-viet/" + a.slug} style={{ textDecoration: "none", backgroundColor: "white", border: "1px solid #E7E2D6", borderRadius: "14px", padding: "1.25rem" }}>
              <div style={{ color: a.tagColor, fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>{a.tag}</div>
              <div style={{ color: "#192B43", fontFamily: FONT, fontWeight: 700, fontSize: "16px", lineHeight: 1.4, marginBottom: "8px" }}>{a.title}</div>
              <div style={{ color: "#64748B", fontSize: "13px", lineHeight: 1.6 }}>{a.readTime}</div>
            </Link>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px" }}>
          <Link href="/thu-vien" style={btnViolet}>Vào thư viện</Link>
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section style={{ padding: "6rem 0", background: "linear-gradient(135deg, #192B43 0%, #0B1626 100%)", textAlign: "center" }}>
      <div className="container-main">
        <h2 style={{ color: "white", fontFamily: FONT, fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 800, marginBottom: "1rem", lineHeight: 1.25 }}>{BRAND_TAGLINE}</h2>
        <p style={{ color: "#CBD5E1", marginBottom: "2.5rem", fontSize: "16px", lineHeight: 1.75 }}>Bắt đầu từ chính tiểu hành tinh của bạn.</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px" }}>
          <a href="/vu-tru" style={btnGold}>Du hành vũ trụ</a>
          <Link href="/kham-pha/ban-do-noi-tam" style={btnGhost}>Mở bản đồ nội tâm</Link>
        </div>
      </div>
    </section>
  );
}
