import Link from "next/link";
import Image from "next/image";
import { articles } from "@/lib/articles";
import { CAC_BAI_TEXT } from "@/data/cac-bai-kham-pha";
import { CAC_BAI_TEXT_EN } from "@/data/cac-bai-kham-pha-en";
import { trangTuongUng, type NgonNgu } from "@/data/ngon-ngu";
import { TRANG_CHU, type ChuTrangChu } from "@/data/trang-chu";

// Trang chủ dùng chung cho tiếng Việt (/) và tiếng Anh (/en). Chữ nằm ở src/data/trang-chu.ts.

const FONT = "'Be Vietnam Pro', sans-serif";
const eyebrow = { color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, marginBottom: "0.75rem" };
const h2 = { color: "white", fontFamily: FONT, fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontWeight: 800, marginBottom: "1rem", lineHeight: 1.3 };
const lead = { color: "#CBD5E1", maxWidth: "720px", margin: "0 auto 2rem", textWrap: "balance" as const, lineHeight: 1.75 };
const btnGold = { display: "inline-block", background: "linear-gradient(135deg, #D2B67F 0%, #B99A61 100%)", color: "#192B43", padding: "16px 36px", borderRadius: "999px", fontSize: "16px", fontWeight: 700, textDecoration: "none", fontFamily: FONT } as const;
const btnViolet = { display: "inline-block", background: "#192B43", color: "#FAF9F6", padding: "16px 36px", borderRadius: "999px", fontSize: "16px", fontWeight: 700, textDecoration: "none", fontFamily: FONT } as const;
const linkSoft = { color: "#E6E3FA", fontSize: "15px", fontWeight: 600, textDecoration: "underline", textUnderlineOffset: "4px", fontFamily: FONT } as const;
const btnGhost = { display: "inline-block", border: "1px solid rgba(196,192,224,0.5)", color: "#E6E3FA", padding: "16px 32px", borderRadius: "999px", fontSize: "16px", fontWeight: 600, textDecoration: "none", fontFamily: FONT } as const;

interface MucProps {
  T: ChuTrangChu;
  B: typeof CAC_BAI_TEXT;
  khamPha: string;
}

export default function TrangChu({ lang }: { lang: NgonNgu }) {
  const T = TRANG_CHU[lang];
  const B = lang === "en" ? CAC_BAI_TEXT_EN : CAC_BAI_TEXT;
  const p: MucProps = { T, B, khamPha: trangTuongUng("/kham-pha", lang) };
  return (
    <main style={{ flex: 1 }}>
      <HeroSection {...p} />
      <PlanetSection {...p} />
      <MapSection {...p} />
      <SharedSkySection {...p} />
      {T.triThuc && <KnowledgeSection chu={T.triThuc} />}
      <CtaSection {...p} />
    </main>
  );
}

function HeroSection({ T, B, khamPha }: MucProps) {
  return (
    <section style={{ background: "linear-gradient(160deg, #0B1626 0%, #13233A 55%, #192B43 100%)", padding: "6rem 0 5rem", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 80%, rgba(185,154,97,0.10) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(185,154,97,0.08) 0%, transparent 45%)" }} />
      <div className="container-main" style={{ position: "relative", textAlign: "center" }}>
        <p style={{ ...eyebrow }}>{T.eyebrow}</p>
        <h1 style={{ color: "white", fontSize: "clamp(2.2rem, 6vw, 3.8rem)", fontWeight: 800, lineHeight: 1.15, fontFamily: FONT, letterSpacing: "-0.03em", maxWidth: "980px", margin: "0 auto 1.5rem", textWrap: "balance" }}>
          {T.title}
        </h1>
        <p style={{ color: "#CBD5E1", fontSize: "clamp(1rem, 2.5vw, 1.2rem)", lineHeight: 1.75, maxWidth: "760px", margin: "0 auto 2.5rem", textWrap: "balance" }}>
          {T.lead}
        </p>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}>
          <a href="/vu-tru" style={btnGold}>{T.nutVuTru}</a>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 28px" }}>
            <Link href={khamPha} style={linkSoft}>{B.trangChuLink}</Link>
            {T.docDeHieu && <Link href="/thu-vien" style={linkSoft}>{T.docDeHieu}</Link>}
          </div>
          {T.ghiChuNgonNgu && <p style={{ color: "#94A3B8", fontSize: "14px" }}>{T.ghiChuNgonNgu}</p>}
        </div>
        <div style={{ marginTop: "2.5rem", display: "flex", justifyContent: "center", gap: "1.75rem", flexWrap: "wrap" }}>
          {T.diem.map((t) => (
            <span key={t} style={{ color: "#94A3B8", fontSize: "13px", fontWeight: 600 }}>✦ {t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanetSection({ T }: MucProps) {
  return (
    <section style={{ padding: "5rem 0", background: "linear-gradient(180deg, #192B43 0%, #0F1C2E 100%)" }}>
      <div className="container-main" style={{ textAlign: "center" }}>
        <p style={eyebrow}>{T.tieuHanhTinh.eyebrow}</p>
        <h2 style={h2}>{T.tieuHanhTinh.title}</h2>
        <p style={lead}>{T.tieuHanhTinh.lead}</p>
        <a href="/vu-tru" aria-label={T.tieuHanhTinh.aria} style={{ display: "block", maxWidth: "1040px", margin: "0 auto 2rem", borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(184,179,250,0.25)", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
          <Image src="/anh/trang-chu-vu-tru_v2.jpg" alt={T.tieuHanhTinh.alt} width={1447} height={747} sizes="(max-width: 1100px) 100vw, 1040px" style={{ width: "100%", height: "auto", display: "block" }} />
        </a>
        <a href="/vu-tru" style={btnGold}>{T.nutVuTru}</a>
      </div>
    </section>
  );
}

function MapSection({ B, khamPha }: MucProps) {
  return (
    <section style={{ padding: "5rem 0", background: "linear-gradient(180deg, #0F1C2E 0%, #13233A 100%)" }}>
      <div className="container-main" style={{ textAlign: "center" }}>
        <p style={{ ...eyebrow }}>{B.trangChuMucEyebrow}</p>
        <h2 style={h2}>{B.trangChuMucTitle}</h2>
        <p style={{ ...lead, maxWidth: "760px", marginBottom: "2rem" }}>{B.trangChuMucLead}</p>
        <Link href={khamPha} style={btnGold}>{B.trangChuNut}</Link>
      </div>
    </section>
  );
}

function SharedSkySection({ T }: MucProps) {
  return (
    <section style={{ padding: "4.5rem 0", background: "radial-gradient(ellipse at 20% 0%, #243B5A 0%, #13233A 55%, #0F1C2E 100%)", position: "relative", overflow: "hidden" }}>
      <div className="container-main" style={{ textAlign: "center", position: "relative" }}>
        <p style={eyebrow}>{T.khoangTroi.eyebrow}</p>
        <h2 style={h2}>{T.khoangTroi.title}</h2>
        <p style={lead}>{T.khoangTroi.lead}</p>
        <a href="/vu-tru" style={btnGold}>{T.khoangTroi.nut}</a>
      </div>
    </section>
  );
}

function KnowledgeSection({ chu }: { chu: NonNullable<ChuTrangChu["triThuc"]> }) {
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
        <p style={{ ...eyebrow }}>{chu.eyebrow}</p>
        <h2 style={{ ...h2, color: "#192B43" }}>{chu.title}</h2>
        <p style={{ ...lead, color: "#475569" }}>{chu.lead}</p>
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
          <Link href="/thu-vien" style={btnViolet}>{chu.nut}</Link>
        </div>
      </div>
    </section>
  );
}

function CtaSection({ T, B, khamPha }: MucProps) {
  return (
    <section style={{ padding: "6rem 0", background: "linear-gradient(135deg, #192B43 0%, #0B1626 100%)", textAlign: "center" }}>
      <div className="container-main">
        <h2 style={{ color: "white", fontFamily: FONT, fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 800, marginBottom: "1rem", lineHeight: 1.25 }}>{T.cuoi.title}</h2>
        <p style={{ color: "#CBD5E1", marginBottom: "2.5rem", fontSize: "16px", lineHeight: 1.75 }}>{T.cuoi.lead}</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px" }}>
          <a href="/vu-tru" style={btnGold}>{T.nutVuTru}</a>
          <Link href={khamPha} style={btnGhost}>{B.trangChuNut}</Link>
        </div>
      </div>
    </section>
  );
}
