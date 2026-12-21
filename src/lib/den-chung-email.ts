import { sendEmail } from "@/lib/email";
import { absoluteUrl } from "@/lib/site";
import type { DenLuu } from "@/lib/den-chung";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const TEN_LOAI_DEN = ["Nguyện ước", "Tâm sự", "Biết ơn", "Điều muốn buông bỏ", "Câu hỏi về cuộc sống"];
const TEN_LOAI = TEN_LOAI_DEN;

export async function guiEmailDuyet(to: string, den: DenLuu, token: string, lyDoBaoCao: string | null) {
  const link = absoluteUrl(`/api/den/duyet?id=${den.id}&t=${token}`);
  const tieuDe = lyDoBaoCao ? "Một chiếc đèn bị báo cáo, cần xem lại" : "Có một chiếc đèn chờ duyệt";
  const html = `<div style="font-family:Arial,sans-serif;color:#192B43;max-width:520px">
<p style="font-size:15px">${esc(tieuDe)}.</p>
${lyDoBaoCao ? `<p style="font-size:14px">Lý do báo cáo: <b>${esc(lyDoBaoCao)}</b>. Đèn đã tạm ẩn khỏi bầu trời chung.</p>` : ""}
<p style="font-size:13px;color:#6b7280">Loại đèn: ${esc(TEN_LOAI[den.type] || "")}</p>
<blockquote style="margin:12px 0;padding:12px 16px;border-left:3px solid #B99A61;background:#FAF9F6;font-size:15px;line-height:1.6">${esc(den.text)}</blockquote>
<p style="font-size:14px"><a href="${link}" style="color:#192B43;font-weight:700">Mở trang duyệt</a> (chọn Cho bay hoặc Không cho bay).</p>
<p style="font-size:12px;color:#6b7280">Cho bay khi đèn không có tên thật, cách liên lạc, thông tin của người khác, lời xúc phạm, quảng cáo hay dấu hiệu người viết đang gặp nguy hiểm. Đèn tự hết hạn sau 30 ngày kể từ lúc thả.</p></div>`;
  await sendEmail({ to, subject: `[AIMIND] ${tieuDe}`, html, fromName: "AIMIND", tag: "den-duyet" });
}

/** Thư chứa link mở lại tiểu hành tinh trên máy khác. AIMIND không lưu địa chỉ email này. */
export async function guiEmailLuu(to: string, token: string, goi: Record<string, string>) {
  const link = absoluteUrl(`/vu-tru#khoi-phuc=${token}`);
  let ten = "";
  let soDen = 0;
  try {
    ten = String((JSON.parse(goi.sky_planet_v1 || "{}") as { name?: unknown }).name || "");
  } catch {}
  try {
    const d = JSON.parse(goi.vu_tru_den_v1 || "[]");
    soDen = Array.isArray(d) ? d.length : 0;
  } catch {}
  const html = `<div style="background:#FAF9F6;padding:24px 0"><div style="font-family:'Be Vietnam Pro',Arial,sans-serif;color:#192B43;max-width:520px;margin:0 auto;padding:0 20px">
<p style="font-size:16px;line-height:1.6">Đây là link để mở lại tiểu hành tinh${ten ? ` <b>“${esc(ten)}”</b>` : " của bạn"} trên một máy khác${soDen ? `, cùng ${soDen} chiếc đèn` : ""} và các cuộc trò chuyện riêng.</p>
<p style="margin:22px 0"><a href="${link}" style="display:inline-block;background:#192B43;color:#FAF9F6;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px">Mở lại tiểu hành tinh</a></p>
<p style="font-size:13px;line-height:1.6;color:#475569">Hãy giữ thư này như một chiếc chìa khóa: ai có link này đều mở được tiểu hành tinh và đọc được tin nhắn riêng của bạn. Đừng chuyển tiếp thư cho người khác.</p>
<p style="font-size:13px;line-height:1.6;color:#475569">Link luôn mở ra bản mới nhất từ máy bạn đã lưu, và tự hết hạn sau 180 ngày không dùng. AIMIND không lưu địa chỉ email của bạn. Nếu bạn không yêu cầu thư này, cứ bỏ qua nó.</p>
<p style="font-size:12px;color:#94A3B8;margin-top:24px">AIMIND · Một vũ trụ để hiểu mình</p></div></div>`;
  await sendEmail({ to, subject: "Link mở lại tiểu hành tinh của bạn", html, fromName: "AIMIND", tag: "luu-tieu-hanh-tinh" });
}
