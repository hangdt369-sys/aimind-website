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
