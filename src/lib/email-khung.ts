import { BRAND_TAGLINE } from "@/data/brand";
import { LOGO_EMAIL, MANH_GHEP, tenManhGhep, type ManhGhepId } from "@/data/manh-ghep";

// Khung email chung cho kết quả của cả 6 bài (chị Hằng duyệt 14/12):
// logo AIMIND ở đầu, hình mảnh ghép chụp từ vũ trụ 3D, màu Brand Kit (Ink Navy, Champagne, Ivory),
// ký tên AIMIND ở cuối. Phần thân (noiDung) do từng bài tự dựng, giữ đủ phần diễn giải chi tiết.

export type KhungEmail = {
  appUrl: string;
  manh: ManhGhepId;
  /** HTML phần thân của email. */
  noiDung: string;
  /** Dòng xem trước trong hộp thư (ẩn trong thân email). */
  xemTruoc?: string;
};

export function khungEmail({ appUrl, manh, noiDung, xemTruoc }: KhungEmail): string {
  const m = MANH_GHEP[manh];
  const ten = tenManhGhep(manh);
  const preheader = xemTruoc
    ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${xemTruoc}</div>`
    : "";
  return `${preheader}
<div style="background:#FAF9F6;padding:24px 0">
<div style="font-family:'Be Vietnam Pro',Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:0 20px">
  <div style="text-align:center;padding:4px 0 18px">
    <a href="${appUrl}" style="text-decoration:none"><img src="${appUrl}${LOGO_EMAIL}" width="132" height="40" alt="AIMIND" style="display:inline-block;border:0;width:132px;height:auto"></a>
  </div>
  <div style="margin:0 0 20px">
    <img src="${appUrl}${m.hinhEmail}" width="560" alt="${ten}: ${m.congTrinh.toLowerCase()} trên đảo ${m.dao} của tiểu hành tinh (hình minh họa)" style="display:block;width:100%;max-width:560px;height:auto;border:0;border-radius:14px">
    <p style="margin:8px 0 0;text-align:center;font-size:12px;color:#64748B">${ten} · ${m.congTrinh} trên đảo ${m.dao} của tiểu hành tinh</p>
  </div>
${noiDung}
  <div style="border-top:1px solid #E7E2D6;margin-top:8px;padding-top:16px;text-align:center">
    <img src="${appUrl}${LOGO_EMAIL}" width="88" height="27" alt="AIMIND" style="display:inline-block;border:0;width:88px;height:auto">
    <p style="margin:6px 0 0;font-size:13px;color:#192B43;font-style:italic">${BRAND_TAGLINE}</p>
    <p style="margin:6px 0 0;font-size:12px;color:#94A3B8">AIMIND · aimind.hcm@gmail.com</p>
  </div>
</div>
</div>`;
}
