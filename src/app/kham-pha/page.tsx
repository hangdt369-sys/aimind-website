import Link from "next/link";
import type { Metadata } from "next";
import EmotionCheckin from "@/components/shared/EmotionCheckin";

export const metadata: Metadata = {
  title: "Các bài khám phá | AIMIND",
  description: "Các bài tự quan sát của AIMIND: ngắn, không cần tài khoản, không chẩn đoán. Chọn bài bạn muốn, không cần làm hết.",
};

const FONT = "'Be Vietnam Pro', sans-serif";

// Chỉ liệt kê bài đã sẵn sàng. Thứ tự theo spec: M02 → … → M01 (không cưỡng bức).
const ISLANDS = ["Tâm", "Trí", "Thân"] as const;

const READY: { island: (typeof ISLANDS)[number]; title: string; meta: string; desc: string; href: string; cta: string }[] = [
  {
    island: "Tâm",
    title: "Thời tiết cảm xúc",
    meta: "12 câu · khoảng 3–5 phút (ước tính)",
    desc: "Tự quan sát cách bạn nhận diện, chấp nhận, phản ứng và điều chỉnh cảm xúc trong 4 tuần gần đây.",
    href: "/kham-pha/thoi-tiet-cam-xuc",
    cta: "Làm Thời tiết cảm xúc",
  },
  {
    island: "Trí",
    title: "La bàn giá trị",
    meta: "10 thẻ · 2 câu tùy chọn · khoảng 3–5 phút (ước tính)",
    desc: "Tự xác định điều bạn coi trọng và điều bạn muốn ưu tiên trong giai đoạn này. Không điểm, không xếp loại.",
    href: "/kham-pha/la-ban-gia-tri",
    cta: "Mở La bàn giá trị",
  },
  {
    island: "Thân",
    title: "Nhịp cơ thể",
    meta: "12 câu · khoảng 3–5 phút (ước tính)",
    desc: "Tự quan sát giấc nghỉ, sức lực và cách bạn lắng nghe, đáp ứng nhu cầu cơ thể trong 7 ngày qua. Không phải đánh giá sức khỏe.",
    href: "/kham-pha/nhip-co-the",
    cta: "Làm Nhịp cơ thể",
  },
  {
    island: "Trí",
    title: "Lăng kính tư duy",
    meta: "8 tình huống · khoảng 6–8 phút (ước tính)",
    desc: "Tình huống đời thường hai bước để thực hành tách dữ kiện, nhìn nhiều góc, kiểm chứng và cập nhật nhận định. Không đo IQ, không điểm.",
    href: "/kham-pha/lang-kinh-tu-duy",
    cta: "Mở Lăng kính tư duy",
  },
  {
    island: "Trí",
    title: "Chân dung tính cách",
    meta: "20 phát biểu · khoảng 4–6 phút (ước tính)",
    desc: "Tự mô tả xu hướng của bạn trên 5 chiều độc lập, dựa trên Mini-IPIP. Không gán kiểu, không xếp loại.",
    href: "/kham-pha/chan-dung-tinh-cach",
    cta: "Làm Chân dung tính cách",
  },
  {
    island: "Tâm",
    title: "Mô thức quan hệ",
    meta: "20 câu · khoảng 15 phút",
    desc: "Bản đồ nội tâm: những xu hướng đang nổi bật trong cách bạn gắn bó và ứng xử trong quan hệ.",
    href: "/kham-pha/ban-do-noi-tam",
    cta: "Mở Bản đồ nội tâm",
  },
];

export default function KhamPhaPage() {
  return (
    <main style={{ background: "#FAF9F6", padding: "3rem 1rem 5rem" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <p style={{ color: "#B99A61", fontSize: "12px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Khám phá</p>
        <h1 style={{ color: "#192B43", fontFamily: FONT, fontSize: "clamp(1.6rem,4.5vw,2.2rem)", fontWeight: 800, lineHeight: 1.25, marginBottom: "0.75rem" }}>Các bài khám phá</h1>
        <p style={{ color: "#475569", lineHeight: 1.75, marginBottom: "2rem" }}>
          Mỗi bài đứng riêng và cho bạn kết quả ngay. Bạn không cần làm hết, và cũng không cần vào tiểu hành tinh mới làm được. Kết quả chỉ để bạn tự quan sát, không phải chẩn đoán.
        </p>

        <EmotionCheckin />

        {ISLANDS.filter((isl) => READY.some((m) => m.island === isl)).map((isl) => (
          <section key={isl}>
            <h2 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.15rem", fontWeight: 800, margin: "2.25rem 0 1rem" }}>Đảo {isl}</h2>
            <div style={{ display: "grid", gap: "14px" }}>
              {READY.filter((m) => m.island === isl).map((m) => (
                <article key={m.href} style={{ background: "white", border: "1px solid #E7E2D6", borderRadius: "20px", padding: "1.5rem" }}>
                  <p style={{ color: "#94A3B8", fontSize: "13px", marginBottom: "0.3rem" }}>{m.meta}</p>
                  <h3 style={{ color: "#192B43", fontFamily: FONT, fontSize: "1.2rem", fontWeight: 800, marginBottom: "0.5rem" }}>{m.title}</h3>
                  <p style={{ color: "#475569", fontSize: "15px", lineHeight: 1.7, marginBottom: "1rem" }}>{m.desc}</p>
                  <Link href={m.href} style={{ display: "inline-block", background: "linear-gradient(135deg,#D2B67F,#B99A61)", color: "#192B43", padding: "12px 26px", borderRadius: "999px", fontSize: "15px", fontWeight: 700, textDecoration: "none", fontFamily: FONT }}>{m.cta}</Link>
                </article>
              ))}
            </div>
          </section>
        ))}

        <p style={{ color: "#64748B", fontSize: "14px", lineHeight: 1.7, marginTop: "2rem" }}>
          Muốn đi chậm hơn? <a href="/khoang-troi-chung" style={{ color: "#192B43" }}>Bước vào vũ trụ</a> hoặc <Link href="/thu-vien" style={{ color: "#192B43" }}>đọc trong Thư viện</Link>.
        </p>
      </div>
    </main>
  );
}
