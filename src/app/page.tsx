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
    images: ["/tieu-hanh-tinh.jpg"],
  },
};

const FONT = "'Be Vietnam Pro', sans-serif";
const eyebrow = { color: "#FFD27A", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "0.75rem" };
const h2 = { color: "white", fontFamily: FONT, fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, marginBottom: "1rem", lineHeight: 1.3 };
const lead = { color: "#C4C0E0", maxWidth: "580px", margin: "0 auto 2rem", lineHeight: 1.75 };
const btnGold = { display: "inline-block", background: "linear-gradient(135deg, #FFE3A2 0%, #FFBF6A 100%)", color: "#2a1a08", padding: "16px 36px", borderRadius: "999px", fontSize: "16px", fontWeight: 700, textDecoration: "none", fontFamily: FONT } as const;
const btnViolet = { display: "inline-block", background: "linear-gradient(135deg, #7C6FF7 0%, #5B4FD4 100%)", color: "white", padding: "16px 36px", borderRadius: "999px", fontSize: "16px", fontWeight: 700, textDecoration: "none", fontFamily: FONT } as const;
const btnGhost = { display: "inline-block", border: "1px solid rgba(196,192,224,0.5)", color: "#E6E3FA", padding: "16px 32px", borderRadius: "999px", fontSize: "16px", fontWeight: 600, textDecoration: "none", fontFamily: FONT } as const;

export default function HomePage() {
  return (
    <main style={{ flex: 1 }}>
      <HeroSection />
      <PlanetSection />
      <MapSection />
      <SharedSkySection />
      <KnowledgeSection />
      <AboutAimindSection />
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
        <h1 style={{ color: "white", fontSize: "clamp(2.2rem, 6vw, 3.8rem)", fontWeight: 800, lineHeight: 1.15, fontFamily: FONT, letterSpacing: "-0.03em", maxWidth: "820px", margin: "0 auto 1.5rem" }}>
          Mỗi người sống trên một hành tinh nhỏ của riêng mình.
        </h1>
        <p style={{ color: "#C4C0E0", fontSize: "clamp(1rem, 2.5vw, 1.2rem)", lineHeight: 1.75, maxWidth: "600px", margin: "0 auto 2.5rem" }}>
          Khám phá chính mình. Lắng nghe người khác. Mở rộng thế giới của bạn.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px" }}>
          <a href="/khoang-troi-chung" style={btnGold}>Khám phá vũ trụ</a>
          <Link href="/kham-pha/ban-do-noi-tam" style={btnGhost}>Bản đồ nội tâm</Link>
          <Link href="/kien-thuc/bai-viet" style={btnGhost}>Đọc để hiểu</Link>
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
        <h2 style={h2}>Ba hòn đảo, một thế giới của riêng bạn</h2>
        <p style={lead}>Tiểu hành tinh là nơi bạn quay về với chính mình. Mỗi hòn đảo là một phần của bạn: Thân, Tâm, Trí.</p>
        <div style={{ maxWidth: "860px", margin: "0 auto 2rem", borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(184,179,250,0.25)", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
          <Image src="/tieu-hanh-tinh.jpg" alt="Tiểu hành tinh với ba hòn đảo Thân, Tâm, Trí nổi giữa bầu trời đêm" width={1600} height={900} sizes="(max-width: 900px) 100vw, 860px" style={{ width: "100%", height: "auto", display: "block" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1rem", maxWidth: "860px", margin: "0 auto 2rem" }}>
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
  const archetypes = [
    { key: "lo-au", name: "Xu hướng Lo Âu", color: "#7C6FF7", desc: "Nhạy cảm với điều chưa chắc chắn" },
    { key: "ne-tranh", name: "Xu hướng Né Tránh", color: "#18B5B0", desc: "Cần khoảng cách khi áp lực tăng" },
    { key: "kiem-soat", name: "Xu hướng Kiểm Soát", color: "#5B4FD4", desc: "Tìm sự chắc chắn qua kế hoạch" },
    { key: "hy-sinh", name: "Xu hướng Hy Sinh", color: "#B8B3FA", desc: "Ưu tiên nhu cầu của người khác" },
    { key: "tu-huy", name: "Xu hướng Tự Hủy", color: "#FF6B6B", desc: "Dễ mất đà trước điều quan trọng" },
    { key: "can-bang", name: "Xu hướng Cân Bằng", color: "#4CAF50", desc: "Nhiều xu hướng xuất hiện cân bằng" },
  ];
  return (
    <section style={{ padding: "5rem 0", background: "linear-gradient(180deg, #14122e 0%, #1C1A3E 100%)" }}>
      <div className="container-main" style={{ textAlign: "center" }}>
        <p style={{ ...eyebrow, color: "#18B5B0" }}>Bản đồ nội tâm · miễn phí</p>
        <h2 style={h2}>Khám phá mảnh ghép đầu tiên của bạn</h2>
        <p style={lead}>20 câu hỏi, khoảng 15 phút, không cần đăng ký. Kết quả là điểm khởi đầu để quan sát những xu hướng đang nổi bật trong câu trả lời hiện tại, không phải chẩn đoán hay nhãn cố định.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "1rem", maxWidth: "720px", margin: "0 auto 2.5rem" }}>
          {archetypes.map((a) => (
            <div key={a.key} style={{ backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid " + a.color + "40", borderRadius: "12px", padding: "1.25rem", textAlign: "center" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: a.color + "20", border: "2px solid " + a.color, margin: "0 auto 0.75rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: a.color }} />
              </div>
              <div style={{ color: "white", fontFamily: FONT, fontWeight: 700, fontSize: "14px", marginBottom: "4px" }}>{a.name}</div>
              <div style={{ color: "#9B96C0", fontSize: "11px", lineHeight: 1.5 }}>{a.desc}</div>
            </div>
          ))}
        </div>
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
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem", maxWidth: "900px", margin: "0 auto 2rem", textAlign: "left" }}>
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

function AboutAimindSection() {
  return (
    <section style={{ padding: "5rem 0", backgroundColor: "white" }}>
      <div className="container-main" style={{ maxWidth: "900px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <p style={{ color: "#7C6FF7", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: "0.75rem" }}>
            AIMIND là gì
          </p>
          <h2 style={{ color: "#1C1A3E", fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, lineHeight: 1.3, marginBottom: "1.25rem" }}>
            Nhìn thấy vòng lặp đang diễn ra bên trong bạn
          </h2>
          <p style={{ color: "#6B678F", fontSize: "17px", lineHeight: 1.85, maxWidth: "680px", margin: "0 auto" }}>
            AIMIND không phải bài test tính cách hay công cụ xếp loại con người. AIMIND giúp bạn quan sát vòng lặp từ <strong style={{ color: "#1C1A3E" }}>sự kiện → diễn giải → cảm xúc và phản ứng cơ thể → cách tự bảo vệ → hành vi</strong>. Những xu hướng lặp lại trong vòng này được gọi là <strong style={{ color: "#1C1A3E" }}>&ldquo;mô thức&rdquo;</strong> — một cách để nhìn nhận điều đang xảy ra, không phải nhãn định nghĩa con người bạn.
          </p>
        </div>

        {/* Identity Intelligence definition */}
        <div style={{
          background: "linear-gradient(135deg, #2D2A5E 0%, #1C1A3E 100%)",
          borderRadius: "20px",
          padding: "2.5rem 3rem",
          marginBottom: "3rem",
          position: "relative" as const,
          overflow: "hidden" as const,
        }}>
          <div style={{ position: "absolute" as const, top: 0, right: 0, width: "300px", height: "300px", background: "radial-gradient(circle, rgba(124,111,247,0.15) 0%, transparent 70%)", pointerEvents: "none" as const }} />
          <p style={{ color: "#B8B3FA", fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, marginBottom: "1rem" }}>
            AIMIND làm được gì cho bạn?
          </p>
          <p style={{ color: "white", fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: "1.1rem", lineHeight: 1.85, maxWidth: "680px", marginBottom: "1.5rem" }}>
            Giúp bạn nhìn ra những khuôn mẫu bạn cứ lặp đi lặp lại mà không hiểu tại sao — như né tránh xung đột, làm quá sức dù đã kiệt sức hoặc tiếp tục một lựa chọn không còn phù hợp. Những khuôn mẫu đó không nhất thiết là tính cách cố định. Chúng có thể liên quan đến những cách phản ứng đã được học qua trải nghiệm; khi nhận ra chúng, bạn có thêm cơ hội thử một cách đáp ứng khác.
          </p>
          <p style={{ color: "#B8B3FA", fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: "0.5rem" }}>
            Trong AIMIND, cách tiếp cận này được gọi là &ldquo;Identity Intelligence&rdquo; — Trí tuệ Nhận diện Bản thân:
          </p>
          <p style={{ color: "#C4C0E0", fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: "0.9rem", lineHeight: 1.75, fontStyle: "italic" as const, maxWidth: "680px", marginBottom: "1.25rem" }}>
            &ldquo;Khả năng nhận diện và hiểu các khuôn mẫu vận hành nội tâm — gồm cách diễn giải, phản ứng tự động và cơ chế tự bảo vệ — để có thêm lựa chọn có chủ đích trong từng tình huống.&rdquo;
          </p>
          <p style={{ color: "#9B96C0", fontSize: "13px" }}>— Cách tiếp cận của AIMIND</p>
        </div>

        {/* Framework pillars */}
        <div style={{ marginBottom: "3rem" }}>
          <h3 style={{ color: "#1C1A3E", fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: "1.3rem", fontWeight: 800, marginBottom: "0.5rem", textAlign: "center" }}>
            Framework được xây dựng như thế nào?
          </h3>
          <p style={{ color: "#6B678F", fontSize: "15px", textAlign: "center", marginBottom: "2.5rem", lineHeight: 1.75 }}>
            AIMIND tham khảo các khung lý thuyết và nghiên cứu về gắn bó, schema, não bộ và hành vi để xây dựng một cách quan sát dễ hiểu.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 380px), 1fr))", gap: "1.5rem" }}>
            {/* Attachment Theory */}
            <div style={{ border: "1px solid #E8E3F0", borderRadius: "16px", padding: "1.75rem", borderLeft: "4px solid #E85A71" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
                <span style={{ fontSize: "24px" }}>🔗</span>
                <div>
                  <p style={{ color: "#E85A71", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: "2px" }}>Attachment Theory</p>
                  <h4 style={{ color: "#1C1A3E", fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: "1rem", fontWeight: 700, margin: 0 }}>Lý thuyết Gắn bó</h4>
                </div>
              </div>
              <p style={{ color: "#E85A71", fontSize: "13px", fontStyle: "italic" as const, marginBottom: "0.75rem", lineHeight: 1.6, fontWeight: 500 }}>
                Nói đơn giản: Những trải nghiệm gắn bó trước đây có thể là một trong nhiều yếu tố liên quan đến cách bạn tìm kiếm sự gần gũi hoặc khoảng cách.
              </p>
              <p style={{ color: "#6B678F", fontSize: "14px", lineHeight: 1.8, marginBottom: "1rem" }}>
                Lý thuyết Gắn bó cung cấp một ngôn ngữ để quan sát nhu cầu an toàn, sự gần gũi và cách con người phản ứng trong quan hệ. Đây là nguồn tham khảo, không phải kết luận về lịch sử cá nhân của người làm test.
              </p>
              <p style={{ color: "#9B96C0", fontSize: "13px", fontStyle: "italic" as const }}>
                AIMIND tham khảo: Quan sát xu hướng gắn bó và cách một người có thể tự bảo vệ mình trong quan hệ.
              </p>
            </div>

            {/* Neuroscience */}
            <div style={{ border: "1px solid #E8E3F0", borderRadius: "16px", padding: "1.75rem", borderLeft: "4px solid #6B5B95" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
                <span style={{ fontSize: "24px" }}>🧬</span>
                <div>
                  <p style={{ color: "#6B5B95", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: "2px" }}>Neuroscience — Khoa học về não bộ</p>
                  <h4 style={{ color: "#1C1A3E", fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: "1rem", fontWeight: 700, margin: 0 }}>Khoa học Thần kinh</h4>
                </div>
              </div>
              <p style={{ color: "#6B5B95", fontSize: "13px", fontStyle: "italic" as const, marginBottom: "0.75rem", lineHeight: 1.6, fontWeight: 500 }}>
                Nói đơn giản: Khả năng thích nghi của não bộ gợi ý rằng những phản ứng quen thuộc không nhất thiết là cố định.
              </p>
              <p style={{ color: "#6B678F", fontSize: "14px", lineHeight: 1.8, marginBottom: "1rem" }}>
                AIMIND tham khảo các khái niệm về học tập, phản ứng stress và sự lặp lại để giải thích vì sao một phản ứng có thể trở nên quen thuộc. Điều này không biến bài test thành một đánh giá thần kinh học hoặc công cụ điều trị.
              </p>
              <p style={{ color: "#9B96C0", fontSize: "13px", fontStyle: "italic" as const }}>
                AIMIND tham khảo: Giúp người dùng có thêm một cách quan sát phản ứng tự động và khả năng thực hành lựa chọn khác.
              </p>
            </div>

            {/* Schema Therapy */}
            <div style={{ border: "1px solid #E8E3F0", borderRadius: "16px", padding: "1.75rem", borderLeft: "4px solid #E8925A" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
                <span style={{ fontSize: "24px" }}>🏗️</span>
                <div>
                  <p style={{ color: "#E8925A", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: "2px" }}>Schema Therapy — Liệu pháp Niềm tin Lõi</p>
                  <h4 style={{ color: "#1C1A3E", fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: "1rem", fontWeight: 700, margin: 0 }}>Liệu pháp Schema</h4>
                </div>
              </div>
              <p style={{ color: "#E8925A", fontSize: "13px", fontStyle: "italic" as const, marginBottom: "0.75rem", lineHeight: 1.6, fontWeight: 500 }}>
                Nói đơn giản: Một số niềm tin như &ldquo;mình không đủ tốt&rdquo; có thể ảnh hưởng đến cách chúng ta diễn giải và phản ứng trong một số tình huống.
              </p>
              <p style={{ color: "#6B678F", fontSize: "14px", lineHeight: 1.8, marginBottom: "1rem" }}>
                Schema Therapy cung cấp một khung để quan sát những niềm tin và cách ứng phó lặp lại. Nhiều yếu tố có thể liên quan đến quá trình hình thành; một bài test ngắn không xác định được nguyên nhân cá nhân.
              </p>
              <p style={{ color: "#9B96C0", fontSize: "13px", fontStyle: "italic" as const }}>
                AIMIND tham khảo: Gợi ý những niềm tin hoặc cách ứng phó người dùng có thể tiếp tục quan sát.
              </p>
            </div>

            {/* Enneagram + Behavioural Science */}
            <div style={{ border: "1px solid #E8E3F0", borderRadius: "16px", padding: "1.75rem", borderLeft: "4px solid #18B5B0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
                <span style={{ fontSize: "24px" }}>🗺️</span>
                <div>
                  <p style={{ color: "#18B5B0", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: "2px" }}>Enneagram + Behavioural Science</p>
                  <h4 style={{ color: "#1C1A3E", fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: "1rem", fontWeight: 700, margin: 0 }}>Bản đồ Khuôn mẫu & Hành vi</h4>
                </div>
              </div>
              <p style={{ color: "#18B5B0", fontSize: "13px", fontStyle: "italic" as const, marginBottom: "0.75rem", lineHeight: 1.6, fontWeight: 500 }}>
                Nói đơn giản: Các bản đồ mô thức có thể cung cấp ngôn ngữ để mô tả những xu hướng hành vi, nhưng không định nghĩa toàn bộ con người.
              </p>
              <p style={{ color: "#6B678F", fontSize: "14px", lineHeight: 1.8, marginBottom: "1rem" }}>
                AIMIND sử dụng ngôn ngữ mô thức cùng một số khái niệm từ khoa học hành vi để giúp người dùng quan sát vòng lặp. Các nguồn tham khảo này có mức bằng chứng khác nhau và không được dùng như chẩn đoán.
              </p>
              <p style={{ color: "#9B96C0", fontSize: "13px", fontStyle: "italic" as const }}>
                AIMIND tham khảo: Bản đồ hóa xu hướng và tạo ngôn ngữ dễ dùng cho việc tự quan sát.
              </p>
            </div>
          </div>
          <p style={{ color: "#6B678F", fontSize: "13px", textAlign: "center", marginTop: "1.5rem", lineHeight: 1.75 }}>
            Bằng chứng hỗ trợ từng framework không tự động chứng minh bài test AIMIND đã được kiểm chứng lâm sàng. Bài test này là công cụ tự quan sát, không phải công cụ chẩn đoán.
          </p>
        </div>

        {/* What makes AIMIND different */}
        <div style={{ backgroundColor: "#F8F4EE", borderRadius: "20px", padding: "2.5rem 3rem", textAlign: "center" }}>
          <p style={{ color: "#7C6FF7", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "0.75rem" }}>Điểm khác biệt</p>
          <h3 style={{ color: "#1C1A3E", fontFamily: "'Be Vietnam Pro', sans-serif", fontSize: "1.4rem", fontWeight: 800, marginBottom: "1.25rem", lineHeight: 1.4 }}>
            Không gán nhãn. Không phân loại. Không phán xét.
          </h3>
          <p style={{ color: "#6B678F", fontSize: "15px", lineHeight: 1.85, maxWidth: "620px", margin: "0 auto 1.5rem" }}>
            Mục tiêu của AIMIND không phải cho bạn biết bạn là &ldquo;Type 4&rdquo; hay &ldquo;INFJ&rdquo;. Mục tiêu là giúp bạn quan sát cách mình thường phản ứng và nhận ra nơi mình có thể thử một lựa chọn khác.
          </p>
          <Link
            href="/ve-chung-toi/phuong-phap"
            style={{ color: "#7C6FF7", fontWeight: 700, fontSize: "14px", textDecoration: "none" }}
          >
            Đọc thêm về phương pháp AIMIND →
          </Link>
        </div>

      </div>
    </section>
  );
}
