"use client";


export default function LienHePage() {
  return (
    <>
      <main style={{ flex: 1, backgroundColor: "#FAF9F6", minHeight: "calc(100vh - 64px)" }}>
        <section style={{ padding: "5rem 0", textAlign: "center" }}>
          <div className="container-main" style={{ maxWidth: "560px" }}>
            <h1
              style={{
                color: "#192B43",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "2.5rem",
                fontWeight: 800,
                marginBottom: "1rem",
              }}
            >
              Liên Hệ
            </h1>

            <p style={{ color: "#64748B", fontSize: "16px", lineHeight: 1.75, marginBottom: "2.5rem" }}>
              Nếu bạn có câu hỏi, góp ý hoặc muốn hợp tác, hãy gửi email cho AIMIND qua địa chỉ bên dưới. Chúng mình sẽ phản hồi qua email.
            </p>

            <div
              style={{
                backgroundColor: "white",
                borderRadius: "16px",
                padding: "2rem",
                border: "1px solid #E7E2D6",
                marginBottom: "1.5rem",
                textAlign: "left" as const,
              }}
            >
              {[
                { icon: "📧", label: "Email", value: "aimind.hcm@gmail.com", href: "mailto:aimind.hcm@gmail.com" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    padding: "1rem",
                    borderRadius: "10px",
                    textDecoration: "none",
                    marginBottom: "8px",
                    transition: "background 0.2s",
                    backgroundColor: "transparent",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#FAF9F6")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <span style={{ fontSize: "1.5rem" }}>{item.icon}</span>
                  <div>
                    <div style={{ color: "#94A3B8", fontSize: "12px", textTransform: "uppercase" as const, letterSpacing: "0.06em" }}>
                      {item.label}
                    </div>
                    <div style={{ color: "#192B43", fontWeight: 600, fontSize: "15px" }}>{item.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
