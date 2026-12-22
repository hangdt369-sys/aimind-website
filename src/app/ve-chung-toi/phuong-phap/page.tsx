import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Phương pháp AIMIND: tự quan sát có căn cứ",
  description:
    "AIMIND dùng nghiên cứu tâm lý học, khoa học hành vi và một số khung tự nhận diện làm lăng kính để bạn tự quan sát. Không chẩn đoán, không thay tư vấn chuyên môn.",
};

const pillars = [
  {
    icon: "🧠",
    title: "Khoa học thần kinh",
    subtitle: "Neuroscience",
    desc: "Não bộ thay đổi theo những gì ta lặp lại. Vì vậy một phản ứng quen thuộc không nhất thiết là 'tính cách cố định': nó có thể được nhận ra và dần thay đổi, ở mức độ khác nhau với mỗi người.",
    color: "#192B43",
  },
  {
    icon: "🔄",
    title: "Tâm lý học hành vi",
    subtitle: "Behavioral Psychology",
    desc: "Hành vi không chỉ đến từ ý chí mà còn từ năng lực, cơ hội, động lực và môi trường. AIMIND gợi ý những thay đổi nhỏ để việc mới dễ bắt đầu hơn.",
    color: "#B99A61",
  },
  {
    icon: "🗺️",
    title: "Hệ thống nhận diện bản thân",
    subtitle: "Enneagram & Type Systems",
    desc: "Không phải gán nhãn hay phân loại. AIMIND dùng các khung như Enneagram làm ngôn ngữ để bạn tự hỏi về động lực, nỗi lo và phản ứng tự động. Đây là lăng kính tham chiếu, không phải công cụ đã kiểm định lâm sàng.",
    color: "#E8A87C",
  },
  {
    icon: "🌿",
    title: "Thân-tâm kết nối",
    subtitle: "Somatic Awareness",
    desc: "Cảm xúc thường đi kèm tín hiệu trong cơ thể: tim đập nhanh, vai căng, giấc ngủ đổi. Để ý những tín hiệu đó giúp bạn nhận ra mình đang thế nào sớm hơn. Bằng chứng về các phương pháp thân-tâm vẫn đang được nghiên cứu thêm.",
    color: "#7BAE7F",
  },
];

const steps = [
  {
    num: "1",
    title: "Nhận ra xu hướng",
    desc: "Các bài khám phá ngắn giúp bạn nhìn thấy xu hướng phản ứng của mình lúc này: khi gặp áp lực, trong quan hệ, khi ra quyết định.",
    time: "Vài phút mỗi bài",
  },
  {
    num: "2",
    title: "Hiểu bối cảnh",
    desc: "Các bài đọc kể lại nghiên cứu đã biết gì và chưa biết gì về một xu hướng, để bạn tự đối chiếu với đời mình mà không cần đổ lỗi cho ai.",
    time: "Tự đọc",
  },
  {
    num: "3",
    title: "Thử một việc nhỏ",
    desc: "Mỗi kết quả đi kèm một việc nhỏ có thể làm ngay hôm nay. Làm hay không là lựa chọn của bạn.",
    time: "Hôm nay",
  },
  {
    num: "4",
    title: "Quay lại quan sát",
    desc: "Thay đổi cần thời gian và lặp lại. Bạn có thể làm lại bài sau một thời gian để xem điều gì đã khác.",
    time: "Khi bạn muốn",
  },
];

export default function PhuongPhapPage() {
  return (
    <>
      <main style={{ flex: 1 }}>
        {/* Hero */}
        <section
          style={{
            background: "linear-gradient(135deg, #22384F 0%, #192B43 100%)",
            padding: "7rem 0 5rem",
            textAlign: "center",
          }}
        >
          <div className="container-main" style={{ maxWidth: "760px" }}>
            <div
              style={{
                display: "inline-block",
                background: "rgba(124,111,247,0.15)",
                border: "1px solid rgba(124,111,247,0.3)",
                borderRadius: "999px",
                padding: "6px 20px",
                color: "#D8C59A",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase" as const,
                marginBottom: "2rem",
              }}
            >
              Phương Pháp
            </div>
            <h1
              style={{
                color: "white",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: "1.5rem",
              }}
            >
              Quan sát mình có căn cứ,
              <br />
              <span style={{ color: "#B99A61" }}>và biết rõ giới hạn của nó.</span>
            </h1>
            <p style={{ color: "#CBD5E1", fontSize: "17px", lineHeight: 1.8 }}>
              Bài đọc và bài khám phá của AIMIND dựa trên nghiên cứu tâm lý học, khoa học
              thần kinh, khoa học hành vi và một số khung tự nhận diện. Chúng giúp bạn để ý
              cách mình phản ứng. AIMIND không chẩn đoán và không thay cho tư vấn chuyên môn.
            </p>
          </div>
        </section>

        {/* Four Pillars */}
        <section style={{ padding: "5rem 0", backgroundColor: "#FAF9F6" }}>
          <div className="container-main">
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <h2
                style={{
                  color: "#192B43",
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                  fontSize: "clamp(1.5rem, 3vw, 2rem)",
                  fontWeight: 800,
                  marginBottom: "0.75rem",
                }}
              >
                Bốn nguồn tham chiếu
              </h2>
              <p style={{ color: "#64748B", fontSize: "15px" }}>
                AIMIND dựa vào bốn nhóm kiến thức này, mỗi nhóm có mức bằng chứng khác nhau
              </p>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {pillars.map((p) => (
                <div
                  key={p.title}
                  style={{
                    backgroundColor: "white",
                    borderRadius: "20px",
                    padding: "2rem",
                    border: "1px solid #E7E2D6",
                    borderTop: `3px solid ${p.color}`,
                  }}
                >
                  <div style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>{p.icon}</div>
                  <div style={{ color: p.color, fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, marginBottom: "4px" }}>
                    {p.subtitle}
                  </div>
                  <h3
                    style={{
                      color: "#192B43",
                      fontFamily: "'Be Vietnam Pro', sans-serif",
                      fontWeight: 700,
                      fontSize: "18px",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {p.title}
                  </h3>
                  <p style={{ color: "#64748B", fontSize: "14px", lineHeight: 1.8 }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The AIMIND Process */}
        <section style={{ padding: "5rem 0", backgroundColor: "white" }}>
          <div className="container-main" style={{ maxWidth: "800px" }}>
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <h2
                style={{
                  color: "#192B43",
                  fontFamily: "'Be Vietnam Pro', sans-serif",
                  fontSize: "clamp(1.5rem, 3vw, 2rem)",
                  fontWeight: 800,
                  marginBottom: "0.75rem",
                }}
              >
                Hành trình 4 bước
              </h2>
              <p style={{ color: "#64748B", fontSize: "15px" }}>
                Từ nhận ra đến thử một việc nhỏ
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "1.5rem" }}>
              {steps.map((s) => (
                <div
                  key={s.num}
                  style={{
                    display: "flex",
                    gap: "2rem",
                    alignItems: "flex-start",
                    backgroundColor: "#FAF9F6",
                    borderRadius: "16px",
                    padding: "2rem",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #22384F 0%, #192B43 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontFamily: "'Be Vietnam Pro', sans-serif",
                      fontWeight: 800,
                      fontSize: "18px",
                      flexShrink: 0,
                    }}
                  >
                    {s.num}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem", flexWrap: "wrap" as const, gap: "0.5rem" }}>
                      <h3
                        style={{
                          color: "#192B43",
                          fontFamily: "'Be Vietnam Pro', sans-serif",
                          fontWeight: 700,
                          fontSize: "17px",
                        }}
                      >
                        {s.title}
                      </h3>
                      <span
                        style={{
                          background: "rgba(124,111,247,0.1)",
                          color: "#192B43",
                          padding: "3px 12px",
                          borderRadius: "999px",
                          fontSize: "12px",
                          fontWeight: 600,
                        }}
                      >
                        {s.time}
                      </span>
                    </div>
                    <p style={{ color: "#64748B", fontSize: "14px", lineHeight: 1.75 }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why different */}
        <section
          style={{
            padding: "5rem 0",
            background: "linear-gradient(135deg, #192B43 0%, #22384F 100%)",
          }}
        >
          <div className="container-main" style={{ maxWidth: "760px" }}>
            <h2
              style={{
                color: "white",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                fontWeight: 800,
                marginBottom: "3rem",
                textAlign: "center",
              }}
            >
              AIMIND là gì và không là gì?
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1.5rem",
              }}
            >
              {[
                { label: "AIMIND không phải", items: ["Chẩn đoán hay trị liệu", "Thay thế chuyên gia sức khỏe tâm thần", "Nhãn cố định về bạn", "Lời hứa thay đổi nhanh"], dark: false },
                { label: "AIMIND là", items: ["Nơi tự quan sát bằng tiếng Việt", "Bài đọc có dẫn nguồn và nêu giới hạn", "Bài khám phá ngắn, miễn phí, không cần tài khoản", "Một việc nhỏ để thử ngay hôm nay"], dark: true },
              ].map((col) => (
                <div
                  key={col.label}
                  style={{
                    backgroundColor: col.dark ? "rgba(124,111,247,0.15)" : "rgba(255,255,255,0.05)",
                    border: col.dark ? "1px solid rgba(124,111,247,0.4)" : "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "16px",
                    padding: "1.5rem",
                  }}
                >
                  <div
                    style={{
                      color: col.dark ? "#D8C59A" : "#64748B",
                      fontSize: "12px",
                      fontWeight: 700,
                      textTransform: "uppercase" as const,
                      letterSpacing: "0.06em",
                      marginBottom: "1.25rem",
                    }}
                  >
                    {col.label}
                  </div>
                  {col.items.map((item) => (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        marginBottom: "0.75rem",
                        color: col.dark ? "#E7E2D6" : "#64748B",
                        fontSize: "14px",
                      }}
                    >
                      <span>{col.dark ? "✓" : "—"}</span>
                      {item}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "5rem 0", backgroundColor: "#FAF9F6", textAlign: "center" }}>
          <div className="container-main">
            <h2
              style={{
                color: "#192B43",
                fontFamily: "'Be Vietnam Pro', sans-serif",
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                fontWeight: 800,
                marginBottom: "1rem",
              }}
            >
              Trải nghiệm phương pháp này
            </h2>
            <p style={{ color: "#64748B", marginBottom: "2rem", fontSize: "16px" }}>
              Bản đồ nội tâm là điểm khởi đầu — miễn phí, 5 phút
            </p>
            <Link
              href="/kham-pha/ban-do-noi-tam"
              style={{
                display: "inline-block",
                background: "linear-gradient(135deg, #22384F 0%, #192B43 100%)",
                color: "white",
                padding: "16px 40px",
                borderRadius: "999px",
                fontSize: "16px",
                fontWeight: 700,
                textDecoration: "none",
                fontFamily: "'Be Vietnam Pro', sans-serif",
              }}
            >
              Mở bản đồ nội tâm
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
