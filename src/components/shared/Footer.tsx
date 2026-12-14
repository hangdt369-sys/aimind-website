"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_TAGLINE } from "@/data/brand";

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/vu-tru") return null;
  return (
    <footer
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
              {BRAND_TAGLINE}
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
              Du hành vũ trụ
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ color: "white", fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Khám phá
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              <FooterLink href="/kham-pha">Các bài khám phá</FooterLink>
              <FooterLink href="/kham-pha/ban-do-noi-tam">Bản đồ nội tâm</FooterLink>
              <FooterLink href="/thu-vien">Thư viện</FooterLink>
              <a href="/vu-tru" style={{ color: "#94A3B8", fontSize: "14px", textDecoration: "none" }}>Khoảng trời chung</a>
            </div>
          </div>

          <div>
            <h4 style={{ color: "white", fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Về AIMIND
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              <FooterLink href="/ve-chung-toi/su-menh">Sứ Mệnh</FooterLink>
              <FooterLink href="/ve-chung-toi/phuong-phap">Phương Pháp</FooterLink>
              <FooterLink href="/lien-he">Liên Hệ</FooterLink>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ color: "#64748B", fontSize: "13px" }}>
            © 2026 AIMIND. Tất cả quyền được bảo lưu.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <FooterLink href="/chinh-sach-bao-mat">Chính sách bảo mật</FooterLink>
            <FooterLink href="/dieu-khoan">Điều khoản</FooterLink>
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

