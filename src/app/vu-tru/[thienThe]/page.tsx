import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { THIEN_THE, LUU_Y_BIEU_TUONG, LUU_Y_TI_LE } from "@/data/vu-tru/thien-the";

// Trang chữ cho từng thiên thể: cùng nội dung với tấm thẻ trong vũ trụ 3D,
// để máy yếu vẫn đọc được và để chia sẻ. Chưa mở cho tìm kiếm cho tới khi chị duyệt chữ.
export function generateStaticParams() {
  return THIEN_THE.map((t) => ({ thienThe: t.id }));
}

export async function generateMetadata(props: { params: Promise<{ thienThe: string }> }): Promise<Metadata> {
  const params = await props.params;
  const t = THIEN_THE.find((x) => x.id === params.thienThe);
  if (!t) return {};
  return { title: `${t.ten} · Vũ trụ AIMIND`, description: t.cauHoi, robots: { index: false, follow: false } };
}

const wrap: React.CSSProperties = { background: "#0a0f2e", color: "#eef1ff", flex: 1, padding: "48px 20px 64px" };
const card: React.CSSProperties = { maxWidth: 640, margin: "0 auto" };
const gold = "#ffd27a";

export default async function ThienThePage(props: { params: Promise<{ thienThe: string }> }) {
  const params = await props.params;
  const t = THIEN_THE.find((x) => x.id === params.thienThe);
  if (!t) notFound();
  const others = THIEN_THE.filter((x) => x.id !== t.id);
  return (
    <main style={wrap}>
      <article style={card}>
        <p style={{ color: gold, fontWeight: 600, margin: "0 0 8px" }}>Vũ trụ AIMIND · {t.ten}</p>
        <h1 style={{ fontSize: 28, lineHeight: 1.3, margin: "0 0 16px" }}>{t.cauHoi}</h1>
        <p style={{ fontSize: 17, lineHeight: 1.7, margin: 0 }}>{t.suThat}</p>
        {t.hieuSau.map((d) => (
          <p key={d} style={{ fontSize: 16, lineHeight: 1.7, margin: "12px 0 0" }}>{d}</p>
        ))}
        <p style={{ fontSize: 13, color: "#9aa3c7", marginTop: 8 }}>
          Nguồn:{" "}
          <a href={t.nguon.url} target="_blank" rel="noopener" style={{ color: "inherit" }}>
            {t.nguon.ten}
          </a>
          {t.nguonSau.url !== t.nguon.url && (
            <>
              {" · "}
              <a href={t.nguonSau.url} target="_blank" rel="noopener" style={{ color: "inherit" }}>
                {t.nguonSau.ten}
              </a>
            </>
          )}
        </p>
        <p style={{ fontSize: 12.5, color: "#9aa3c7", marginTop: 4 }}>{LUU_Y_TI_LE}</p>
        {t.anDu && (
        <section style={{ marginTop: 24, padding: "16px 18px", borderRadius: 16, background: "rgba(255,210,122,.07)", border: "1px solid rgba(255,210,122,.2)" }}>
          <p style={{ fontSize: 12.5, color: "#9aa3c7", margin: "0 0 6px" }}>Từ vũ trụ, nhìn về mình · {LUU_Y_BIEU_TUONG}</p>
          <p style={{ fontSize: 16, lineHeight: 1.7, margin: "0 0 8px" }}>{t.anDu}</p>
          <p style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>{t.tuSoi}</p>
        </section>
        )}
        {t.loiAm && (
        <p style={{ marginTop: 18, fontFamily: "'Cormorant Garamond', 'Noto Serif', 'Times New Roman', serif", fontStyle: "italic", fontSize: 20, lineHeight: 1.5, color: "#ffe3a6" }}>{t.loiAm}</p>
        )}
        {t.baiDoc && (
        <p style={{ marginTop: 24 }}>
          <a href={`/kien-thuc/bai-viet/${t.baiDoc.slug}`} style={{ color: gold }}>
            Đọc tiếp: {t.baiDoc.tieuDe} →
          </a>
        </p>
        )}
        <p style={{ marginTop: 28 }}>
          <a
            href={`/vu-tru#ghe=${t.id}`}
            style={{ display: "inline-block", padding: "11px 20px", borderRadius: 999, background: "linear-gradient(180deg,#ffe3a2,#ffbf6a)", color: "#2a1a08", fontWeight: 600, textDecoration: "none" }}
          >
            Ghé {t.ten} trong vũ trụ 3D
          </a>
        </p>
        <nav aria-label="Thiên thể khác" style={{ marginTop: 32, fontSize: 15, color: "#c9cfea" }}>
          Ghé tiếp:{" "}
          {others.map((o, i) => (
            <span key={o.id}>
              {i > 0 && " · "}
              <Link href={`/vu-tru/${o.id}`} style={{ color: "#c9cfea" }}>
                {o.ten}
              </Link>
            </span>
          ))}
        </nav>
      </article>
    </main>
  );
}
