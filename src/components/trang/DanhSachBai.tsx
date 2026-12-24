import Link from "next/link";
import EmotionCheckin from "@/components/shared/EmotionCheckin";
import { CAC_BAI, CAC_BAI_TEXT, DAO_THU_TU } from "@/data/cac-bai-kham-pha";
import { CAC_BAI_EN, CAC_BAI_TEXT_EN, GHI_CHU_BAI_TIENG_VIET } from "@/data/cac-bai-kham-pha-en";
import type { NgonNgu } from "@/data/ngon-ngu";

// Trang danh mục bài khám phá, dùng chung cho /kham-pha và /en/explore.

const FONT = "'Be Vietnam Pro', sans-serif";

export default function DanhSachBai({ lang }: { lang: NgonNgu }) {
  const en = lang === "en";
  const T = en ? CAC_BAI_TEXT_EN : CAC_BAI_TEXT;
  const bai = en ? CAC_BAI_EN : CAC_BAI;
  return (
    <main style={{ background: "#FAF9F6", padding: "3rem 1rem 5rem" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>{T.eyebrow}</p>
        <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.6rem,4.5vw,2.2rem)", fontWeight: 800, lineHeight: 1.25, marginBottom: "0.75rem" }}>{T.title}</h1>
        <p style={{ color: "#475569", lineHeight: 1.75, marginBottom: "2rem" }}>{T.lead}{en && <><br /><strong style={{ color: "#192B43", fontWeight: 600 }}>{GHI_CHU_BAI_TIENG_VIET}</strong></>}</p>

        <EmotionCheckin lang={lang} />

        {DAO_THU_TU.filter((d) => bai.some((b) => b.dao === d)).map((d) => (
          <section key={d}>
            <h2 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.15rem", fontWeight: 800, margin: "2.25rem 0 1rem" }}>{T.daoTitle(d)}</h2>
            <div style={{ display: "grid", gap: "14px" }}>
              {bai.filter((b) => b.dao === d).map((b) => (
                <article key={b.href} style={{ background: "white", border: "1px solid #E7E2D6", borderRadius: "20px", padding: "1.5rem" }}>
                  <p style={{ color: "#94A3B8", fontSize: "13px", marginBottom: "0.3rem" }}>{b.meta} · <span style={{ color: "#B99A61", fontWeight: 600 }}>{b.manhGhep}</span></p>
                  <h3 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.2rem", fontWeight: 800, marginBottom: "0.5rem" }}>{b.ten}</h3>
                  <p style={{ color: "#475569", fontSize: "15px", lineHeight: 1.7, marginBottom: "1rem" }}>{b.moTa}</p>
                  <Link href={b.href} style={{ display: "inline-block", background: "linear-gradient(135deg,#D2B67F,#B99A61)", color: "#192B43", padding: "12px 26px", borderRadius: "999px", fontSize: "15px", fontWeight: 700, textDecoration: "none", fontFamily: FONT }}>{b.nut}</Link>
                </article>
              ))}
            </div>
          </section>
        ))}

        <p style={{ color: "#64748B", fontSize: "14px", lineHeight: 1.7, marginTop: "2rem" }}>
          {T.cuoiTrang.truoc} <a href="/vu-tru" style={{ color: "#192B43" }}>{T.cuoiTrang.vuTru}</a> {T.cuoiTrang.giua} <Link href="/thu-vien" style={{ color: "#192B43" }}>{T.cuoiTrang.thuVien}</Link>.
        </p>
      </div>
    </main>
  );
}
