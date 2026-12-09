import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "AIMIND — Vũ trụ tự nhận thức | Bản đồ nội tâm miễn phí",
  description: "Mỗi người sống trên một hành tinh nhỏ của riêng mình. Khám phá chính mình qua Bản đồ nội tâm, đọc để hiểu và lắng nghe người khác ở Khoảng trời chung.",
  openGraph: {
    title: "AIMIND — Một vũ trụ. Vô vàn thế giới.",
    description: "Khám phá chính mình. Lắng nghe người khác. Mở rộng thế giới của bạn.",
    images: ["/vu-tru.jpg"],
  },
};

const FONT = "'Be Vietnam Pro', sans-serif";
const eyebrow = { color: "#FFD27A", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "0.75rem" };
const h2 = { color: "white", fontFamily: FONT, fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, marginBottom: "1rem", lineHeight: 1.3 };
const lead = { color: "#C4C0E0", maxWidth: "720px", margin: "0 auto 2rem", textWrap: "balance" as const, lineHeight: 1.75 };
const btnGold = { display: "inline-block", background: "linear-gradient(135deg, #FFE3A2 0%, #FFBF6A 100%)", color: "#2a1a08", padding: "16px 36px", borderRadius: "999px", fontSize: "16px", fontWeight: 700, textDecoration: "none", fontFamily: FONT } as const;
const btnViolet = { display: "inline-block", background: "linear-gradient(135deg, #7C6FF7 0%, #5B4FD4 100%)", color: "white", padding: "16px 36px", borderRadius: "999px", fontSize: "16px", fontWeight: 700, textDecoration: "none", fontFamily: FONT } as const;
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
    <section style={{ background: "linear-gradient(160deg, #0a0f2e 0%, #1C1A3E 55%, #2D2A5E 100%)", padding: "6rem 0 5rem", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 80%, rgba(124,111,247,0.18) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,210,122,0.08) 0%, transparent 45%)" }} />
      <div className="container-main" style={{ position: "relative", textAlign: "center" }}>
        <p style={{ ...eyebrow, color: "#18B5B0" }}>Vũ trụ AIMIND</p>
        <h1 style={{ color: "white", fontSize: "clamp(2.2rem, 6vw, 3.8rem)", fontWeight: 800, lineHeight: 1.15, fontFamily: FONT, letterSpacing: "-0.03em", maxWidth: "980px", margin: "0 auto 1.5rem", textWrap: "balance" }}>
          Mỗi người sống trên một hành tinh nhỏ của riêng mình.
        </h1>
        <p style={{ color: "#C4C0E0", fontSize: "clamp(1rem, 2.5vw, 1.2rem)", lineHeight: 1.75, maxWidth: "760px", margin: "0 auto 2.5rem", textWrap: "balance" }}>
          Khám phá chính mình. Lắng nghe người khác. Mở rộng thế giới của bạn.
        </p>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}>
          <a href="/khoang-troi-chung" style={btnGold}>Khám phá vũ trụ</a>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 28px" }}>
            <Link href="/kham-pha/ban-do-noi-tam" style={linkSoft}>Bản đồ nội tâm →</Link>
            <Link href="/kien-thuc/bai-viet" style={linkSoft}>Đọc để hiểu →</Link>
          </div>
        </div>
        <p style={{ color: "#9B96C0", fontSize: "12px", marginTop: "1.25rem" }}>Vũ trụ đang là bản xem trước · nội dung hiển thị là nội dung mẫu</p>
        <div style={{ marginTop: "2.5rem", display: "flex", justifyContent: "center", gap: "1.75rem", flexWrap: "wrap" }}>
          {["Không gán nhãn con người", "Không phải công cụ chẩn đoán", "Riêng tư theo mặc định"].map((t) => (
            <span key={t} style={{ color: "#9B96C0", fontSize: "13px", fontWeight: 600 }}>✦ {t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanetSection() {
  const islands = [
    { name: "Thân", desc: "Cơ thể, nhịp sống, giấc ngủ, hệ thần kinh.", href: "/than", color: "#FFD27A" },
    { name: "Tâm", desc: "Cảm xúc, mối quan hệ, cách bạn gắn bó.", href: "/tam", color: "#B8B3FA" },
    { name: "Trí", desc: "Cách nghĩ, giá trị, những lựa chọn của bạn.", href: "/tri", color: "#18B5B0" },
  ];
  return (
    <section style={{ padding: "5rem 0", background: "linear-gradient(180deg, #2D2A5E 0%, #14122e 100%)" }}>
      <div className="container-main" style={{ textAlign: "center" }}>
        <p style={eyebrow}>Tiểu hành tinh của tôi</p>
        <h2 style={h2}>Một vũ trụ, mỗi người một tiểu hành tinh</h2>
        <p style={lead}>Tiểu hành tinh là nơi bạn quay về với chính mình. Trên đó có ba hòn đảo, mỗi hòn đảo là một phần của bạn: Thân, Tâm, Trí.</p>
        <div style={{ maxWidth: "1040px", margin: "0 auto 2rem", borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(184,179,250,0.25)", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
          <Image src="/vu-tru.jpg" alt="Tiểu hành tinh của bạn giữa vũ trụ AIMIND, với những hòn đảo nổi và đèn lồng sáng" width={1447} height={747} sizes="(max-width: 1100px) 100vw, 1040px" style={{ width: "100%", height: "auto", display: "block" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1rem", maxWidth: "1040px", margin: "0 auto 2rem" }}>
          {islands.map((i) => (
            <Link key={i.name} href={i.href} style={{ textDecoration: "none", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid " + i.color + "50", borderRadius: "14px", padding: "1.25rem", textAlign: "left" }}>
              <div style={{ color: i.color, fontFamily: FONT, fontWeight: 800, fontSize: "18px", marginBottom: "6px" }}>{i.name}</div>
              <div style={{ color: "#C4C0E0", fontSize: "14px", lineHeight: 1.6 }}>{i.desc}</div>
            </Link>
          ))}
        </div>
        <a href="/khoang-troi-chung" style={btnGold}>Khám phá vũ trụ</a>
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section style={{ padding: "5rem 0", background: "linear-gradient(180deg, #14122e 0%, #1C1A3E 100%)" }}>
      <div className="container-main" style={{ textAlign: "center" }}>
        <p style={{ ...eyebrow, color: "#18B5B0" }}>Bản đồ nội tâm · miễn phí</p>
        <h2 style={h2}>Khám phá mảnh ghép đầu tiên của bạn</h2>
        <p style={{ ...lead, maxWidth: "760px", marginBottom: "2rem" }}>20 câu hỏi, khoảng 15 phút, không cần đăng ký. Kết quả là điểm khởi đầu để quan sát những xu hướng đang nổi bật trong câu trả lời hiện tại, không phải chẩn đoán hay nhãn cố định.</p>
        <Link href="/kham-pha/ban-do-noi-tam" style={btnViolet}>Mở bản đồ nội tâm</Link>
      </div>
    </section>
  );
}

function SharedSkySection() {
  return (
    <section style={{ padding: "4.5rem 0", background: "radial-gradient(ellipse at 20% 0%, #3a3478 0%, #1C1A3E 55%, #14122e 100%)", position: "relative", overflow: "hidden" }}>
      <div className="container-main" style={{ textAlign: "center", position: "relative" }}>
        <p style={eyebrow}>Không gian chung · bản xem trước</p>
        <h2 style={h2}>Khoảng trời chung</h2>
        <p style={lead}>Mỗi người có một tiểu hành tinh riêng. Bạn có thể thả một chiếc đèn ẩn danh mang điều mình muốn nói, và nhận những chiếc đèn người khác đã thả. Không cần làm bài test nào để vào.</p>
        <a href="/khoang-troi-chung" style={btnGold}>Đến khoảng trời chung</a>
        <p style={{ color: "#9B96C0", fontSize: "12px", marginTop: "1rem" }}>Bản xem trước: đèn và kết quả đều là nội dung mẫu.</p>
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
    <section style={{ padding: "5rem 0", background: "linear-gradient(180deg, #14122e 0%, #1C1A3E 100%)" }}>
      <div className="container-main" style={{ textAlign: "center" }}>
        <p style={{ ...eyebrow, color: "#18B5B0" }}>Tri thức AIMIND</p>
        <h2 style={h2}>Đọc để hiểu mình hơn</h2>
        <p style={lead}>Những bài viết về cảm xúc, mối quan hệ và cách ta nghĩ, viết bằng ngôn ngữ đời thường và dựa trên khoa học.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem", maxWidth: "1040px", margin: "0 auto 2rem", textAlign: "left" }}>
          {shown.map((a) => (
            <Link key={a.slug} href={"/kien-thuc/bai-viet/" + a.slug} style={{ textDecoration: "none", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(184,179,250,0.25)", borderRadius: "14px", padding: "1.25rem" }}>
              <div style={{ color: a.tagColor, fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>{a.tag}</div>
              <div style={{ color: "white", fontFamily: FONT, fontWeight: 700, fontSize: "16px", lineHeight: 1.4, marginBottom: "8px" }}>{a.title}</div>
              <div style={{ color: "#9B96C0", fontSize: "13px", lineHeight: 1.6 }}>{a.readTime}</div>
            </Link>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px" }}>
          <Link href="/kien-thuc/bai-viet" style={btnViolet}>Xem tất cả bài viết</Link>
          <Link href="/thu-vien" style={btnGhost}>Thư viện</Link>
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section style={{ padding: "6rem 0", background: "linear-gradient(135deg, #2D2A5E 0%, #0a0f2e 100%)", textAlign: "center" }}>
      <div className="container-main">
        <h2 style={{ color: "white", fontFamily: FONT, fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 800, marginBottom: "1rem", lineHeight: 1.25 }}>Một vũ trụ. Vô vàn thế giới.</h2>
        <p style={{ color: "#C4C0E0", marginBottom: "2.5rem", fontSize: "16px", lineHeight: 1.75 }}>Bắt đầu từ chính tiểu hành tinh của bạn.</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px" }}>
          <a href="/khoang-troi-chung" style={btnGold}>Khám phá vũ trụ</a>
          <Link href="/kham-pha/ban-do-noi-tam" style={btnGhost}>Mở bản đồ nội tâm</Link>
        </div>
      </div>
    </section>
  );
}
