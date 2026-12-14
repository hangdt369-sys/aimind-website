import { NGHIEN_CUU, NGHIEN_CUU_LUU_Y_CHUNG, NGHIEN_CUU_TIEU_DE, type BaiId } from "@/data/nghien-cuu";

// Khối "Bài này dựa trên nghiên cứu nào?" dưới mỗi bài khám phá (trang giới thiệu và trang kết quả).
// Gấp lại mặc định để không chen vào phần chính; mở ra là thấy nguồn có link.
export default function NghienCuu({ bai, style }: { bai: BaiId; style?: React.CSSProperties }) {
  const d = NGHIEN_CUU[bai];
  return (
    <details style={{ background: "white", border: "1px solid #E7E2D6", borderRadius: "14px", padding: "0.9rem 1.2rem", textAlign: "left", ...style }}>
      <summary style={{ cursor: "pointer", color: "#192B43", fontWeight: 700, fontSize: "14px" }}>📚 {NGHIEN_CUU_TIEU_DE}</summary>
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
      <p style={{ color: "#64748B", fontSize: "12px", lineHeight: 1.6, margin: "0.5rem 0 0" }}>{NGHIEN_CUU_LUU_Y_CHUNG}</p>
    </details>
  );
}
