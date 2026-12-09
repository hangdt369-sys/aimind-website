"use client";

import Link from "next/link";

export default function Footer() {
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
              Một vũ trụ. Vô vàn thế giới.
            </p>
            <a
              href="/khoang-troi-chung"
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
              Bước vào vũ trụ
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ color: "white", fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Khám Phá
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              <FooterLink href="/kham-pha/ban-do-noi-tam">Bản đồ nội tâm</FooterLink>
              <FooterLink href="/thu-vien">Thư viện</FooterLink>
              <a href="/khoang-troi-chung" style={{ color: "#94A3B8", fontSize: "14px", textDecoration: "none" }}>Khoảng trời chung</a>
            </div>
          </div>

          <div>
            <h4 style={{ color: "white", fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Về AIMIND
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              <FooterLink href="/ve-chung-toi/su-menh">Sứ Mệnh</FooterLink>
              <FooterLink href="/ve-chung-toi/doi-ngu">Hanna Dang</FooterLink>
              <FooterLink href="/ve-chung-toi/phuong-phap">Phương Pháp</FooterLink>
              <FooterLink href="/lien-he">Liên Hệ</FooterLink>
            </div>
          </div>

          {/* Zalo CTA */}
          <div>
            <h4 style={{ color: "white", fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Liên Hệ Hanna
            </h4>
            <p style={{ color: "#94A3B8", fontSize: "13px", lineHeight: 1.6, marginBottom: "1rem" }}>
              Nhắn tin trực tiếp cho Hanna qua Zalo nếu bạn có câu hỏi hoặc góp ý.
            </p>
            <a
              href="https://zalo.me/0848270819"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                background: "rgba(124,111,247,0.15)",
                border: "1px solid rgba(124,111,247,0.3)",
                color: "#D8C59A",
                borderRadius: "8px",
                padding: "10px 14px",
                fontSize: "13px",
                fontWeight: 600,
                textDecoration: "none",
                transition: "all 0.2s",
              }}
            >
              Nhắn tin qua Zalo →
            </a>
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

