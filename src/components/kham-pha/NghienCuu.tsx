import { nghienCuu, type BaiId } from "@/data/nghien-cuu";
import type { NgonNgu } from "@/data/ngon-ngu";

// Khối "Bài này dựa trên nghiên cứu nào?" dưới mỗi bài khám phá (trang giới thiệu và trang kết quả).
// Gấp lại mặc định để không chen vào phần chính; mở ra là thấy nguồn có link.
export default function NghienCuu({ bai, lang = "vi", style }: { bai: BaiId; lang?: NgonNgu; style?: React.CSSProperties }) {
  const { tieuDe, d } = nghienCuu(bai, lang);
  return (
    <details style={{ background: "white", border: "1px solid #E7E2D6", borderRadius: "14px", padding: "0.9rem 1.2rem", textAlign: "left", ...style }}>
      <summary style={{ cursor: "pointer", color: "#192B43", fontWeight: 700, fontSize: "14px" }}>📚 {tieuDe}</summary>
      <p style={{ color: "#475569", fontSize: "14px", lineHeight: 1.7, margin: "0.75rem 0" }}>{d.cachLam}</p>
      <ul style={{ margin: 0, paddingLeft: "1.1rem" }}>
        {d.nguon.map((n) => (
          <li key={n.url} style={{ color: "#475569", fontSize: "13px", lineHeight: 1.65, marginBottom: "0.6rem" }}>
            <a href={n.url} target="_blank" rel="noopener noreferrer" style={{ color: "#192B43", fontWeight: 600 }}>{n.ten}</a>
            <br />
            {n.dung}
          </li>
        ))}
      </ul>
    </details>
  );
}
