"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_TAGLINE, BRAND_TAGLINE_EN } from "@/data/brand";
import { CHU_KHUNG, ngonNguCua, trangTuongUng } from "@/data/ngon-ngu";

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/vu-tru") return null;
  const lang = ngonNguCua(pathname);
  const { nutVuTru, chanTrang: T } = CHU_KHUNG[lang];
  return (
    <footer
      lang={lang === "en" ? "en" : undefined}
      style={{
        background: "#13233A",
        color: "#E7E2D6",
        paddingTop: "4rem",
        paddingBottom: "2rem",
      }}
    >
      <div className="container-main">
        {/* Top section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: "span 1" }}>
            <div style={{ marginBottom: "1rem" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-aimind-light.svg" alt="AIMIND Universe" width={126} height={38} style={{ height: "38px", width: "auto", display: "block" }} />
            </div>
            <p style={{ color: "#94A3B8", fontSize: "14px", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              Awareness Intelligence Mind.<br />
              {lang === "en" ? BRAND_TAGLINE_EN : BRAND_TAGLINE}
            </p>
            <a
              href="/vu-tru"
              style={{
                display: "inline-block",
                backgroundColor: "#B99A61",
                color: "#192B43",
                padding: "10px 20px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              {nutVuTru}
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ color: "white", fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              {T.cotKhamPha}
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              <FooterLink href={trangTuongUng("/kham-pha", lang)}>{T.cacBai}</FooterLink>
              <FooterLink href={trangTuongUng("/thu-vien", lang)}>{T.thuVien}</FooterLink>
              <a href="/vu-tru" style={{ color: "#94A3B8", fontSize: "14px", textDecoration: "none" }}>{T.khoangTroi}</a>
            </div>
          </div>

          <div>
            <h4 style={{ color: "white", fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              {T.cotVe}
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              <FooterLink href="/ve-chung-toi/su-menh">{T.suMenh}</FooterLink>
              <FooterLink href="/ve-chung-toi/phuong-phap">{T.phuongPhap}</FooterLink>
              <FooterLink href={trangTuongUng("/lien-he", lang)}>{T.lienHe}</FooterLink>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ color: "#94A3B8", fontSize: "13px" }}>
            {T.banQuyen}
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <FooterLink href="/chinh-sach-bao-mat">{T.baoMat}</FooterLink>
            <FooterLink href="/dieu-khoan">{T.dieuKhoan}</FooterLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      style={{ color: "#94A3B8", textDecoration: "none", fontSize: "14px", transition: "color 0.2s" }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "#94A3B8")}
    >
      {children}
    </Link>
  );
}

