import { khungEmail } from "@/lib/email-khung";
// Thư kết quả và bưu thiếp Đảo Tâm cho bài Thời tiết cảm xúc (M02, bản 3).
// Thư kết quả theo đúng thứ tự trang kết quả trên web (29/12): tên và mức bốn phần, việc nhỏ hôm nay, lời hẹn 7 ngày,
// rồi các thanh và đủ phần diễn giải (quy tắc chung 14/12), trong khung email chung.
import { M02_DIMENSIONS, computeAround, decodeResponses, tenSatBen, type M02Outcome } from "@/data/modules/m02";
import { M02_AROUND_TEXT, M02_CARE_NOTE, M02_PROFILES, M02_RESULT_TEXT, M02_SAME_LEVEL_NOTE, dimensionValue, type M02Profile } from "@/data/modules/m02-profiles";
import { cauSatBen } from "@/data/modules/sat-ben";
import { thanhHaiDau } from "@/lib/module-emails";

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
}

export function createM02ResultEmail(p: M02Profile, outcome: M02Outcome, code: string, appUrl: string): { subject: string; html: string } {
  const resultUrl = `${appUrl}/kham-pha/thoi-tiet-cam-xuc/ket-qua?r=${code}`;
  const sec = (title: string, body: string, bg = "white") =>
    `<div style="background:${bg};border:1px solid #E7E2D6;border-radius:12px;padding:20px;margin-bottom:16px">
    <p style="color:#192B43;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 10px">${esc(title)}</p>
    ${body}
  </div>`;
  const para = (s: string) => `<p style="color:#1F3550;font-size:15px;line-height:1.75;margin:0">${esc(s)}</p>`;
  const responses = decodeResponses(code);
  const ben = responses ? tenSatBen(responses) : null;
  const around = responses ? computeAround(responses) : null;
  const tomTat = outcome.dimensions.map((d) => `${esc(d.label)}: ${esc(dimensionValue(d.level))}`).join(" · ");
  const dims = outcome.dimensions.map((d) => {
    const hint = M02_DIMENSIONS.find((x) => x.key === d.key)!.hint;
    return `<p style="color:#192B43;font-size:15px;line-height:1.6;margin:0 0 4px"><strong>${esc(d.label)}:</strong> ${esc(dimensionValue(d.level))}</p>
    <div style="background:#EFEBE2;border-radius:999px;height:10px;width:100%"><div style="background:#5B8DB8;border-radius:999px;height:10px;width:${d.percent ?? 0}%"></div></div>
    <p style="color:#64748B;font-size:13px;line-height:1.6;margin:4px 0 14px">${esc(hint.charAt(0).toUpperCase() + hint.slice(1))}</p>`;
  }).join("");
  const noiDung = `
  <div style="background:#192B43;border-radius:14px;padding:28px;color:white;text-align:center;margin-bottom:20px">
    <p style="color:#D8C59A;font-size:12px;margin:0 0 12px;text-transform:uppercase;letter-spacing:0.1em">Thời tiết cảm xúc · 7 ngày gần đây</p>
    <h1 style="margin:0;font-size:28px;font-weight:800;color:white">${esc(p.name)}</h1>
    <p style="margin:12px 0 0;font-family:'Noto Serif','Times New Roman',Times,serif;font-size:16px;font-style:italic;line-height:1.6;color:#E2E8F0">“${esc(p.remember)}”</p>
    <p style="margin:16px 0 0;font-size:13px;line-height:1.6;color:#CBD5E1">${esc(M02_RESULT_TEXT.othersLabel)}<br><strong style="color:white">${tomTat}</strong></p>
  </div>
  ${sec("Một việc nhỏ hôm nay", `<p style="color:#192B43;font-family:'Noto Serif','Times New Roman',Times,serif;font-size:17px;line-height:1.7;margin:0">${esc(p.tryWeek)}</p><p style="color:#64748B;font-size:13px;line-height:1.6;margin:8px 0 0">Việc thử trong 7 ngày tới.</p>${around?.low ? `<p style="color:#7A6235;font-size:13px;font-weight:700;border-top:1px solid #DDD2B8;padding-top:14px;margin:14px 0 4px">${esc(M02_AROUND_TEXT.title)}</p><p style="color:#192B43;font-size:16px;line-height:1.7;margin:0">${esc(M02_AROUND_TEXT.lowTask)}</p>` : ""}`, "#F1EBDD")}
  ${sec("Hẹn bạn sau 7 ngày", `<p style="color:#1F3550;font-size:15px;line-height:1.7;margin:0 0 12px">7 ngày nữa làm lại để xem điều gì đã khác.</p><a href="${appUrl}/kham-pha/thoi-tiet-cam-xuc" style="color:#192B43;font-weight:700;font-size:14px">Làm lại Thời tiết cảm xúc →</a>`)}
  ${outcome.sameLevelEverywhere ? `<p style="color:#475569;font-size:14px;line-height:1.7;margin:0 0 16px">${esc(M02_SAME_LEVEL_NOTE)}</p>` : ""}
  ${sec("Bốn phần của thời tiết cảm xúc", dims)}
  ${around ? sec(M02_AROUND_TEXT.title, thanhHaiDau(around.percent, "#5B8DB8", M02_AROUND_TEXT.ends) + (around.percent === null ? `<p style="color:#475569;font-size:14px;line-height:1.6;margin:6px 0 0">Phần này chưa đủ câu trả lời.</p>` : "")) : ""}
  ${sec("Điểm sáng", para(p.highlight))}
  ${sec("Điều có thể bạn chưa để ý", para(p.unnoticed))}
  ${sec("Điều có thể làm bạn mệt", para(p.cost))}
  ${ben ? `<p style="color:#475569;font-size:14px;line-height:1.7;margin:0 0 16px">${esc(cauSatBen(M02_PROFILES[ben].name))}</p>` : ""}
  <div style="background:#192B43;border-radius:12px;padding:20px;margin-bottom:16px;text-align:center">
    <p style="margin:0 0 6px;font-size:14px;font-weight:700;color:#D8C59A">Mở lại kết quả bất cứ lúc nào</p>
    <p style="margin:0 0 14px;font-size:13px;color:#CBD5E1;line-height:1.6">Link chứa câu trả lời của bạn ở dạng mã ngắn, không chứa email hay tên. Đừng chia sẻ link này nếu bạn muốn giữ kết quả cho riêng mình.</p>
    <a href="${resultUrl}" style="display:inline-block;background:#B99A61;color:#192B43;padding:12px 24px;border-radius:999px;font-weight:700;text-decoration:none;font-size:14px">Xem lại kết quả</a>
  </div>
  <div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:16px;text-align:center">
    <a href="${appUrl}/vu-tru/mo?bai=M02&amp;r=${code}" style="display:inline-block;background:#192B43;color:white;padding:10px 22px;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px">Xem mảnh ghép này trên tiểu hành tinh của bạn →</a>
  </div>
  <p style="color:#64748B;font-size:13px;line-height:1.7;margin:0 0 12px">${esc(M02_CARE_NOTE)} Đây không phải chẩn đoán.</p>`;
  // Khung email chung cho cả 6 bài (chị Hằng duyệt 14/12): logo, hình mảnh ghép, ký tên AIMIND.
  const html = khungEmail({ appUrl, manh: "t4", noiDung, xemTruoc: `${p.name}: ${p.remember}` });
  return { subject: `Thời tiết cảm xúc của bạn: ${p.name}`, html };
}

// ─── Bưu thiếp Đảo Tâm (Thời tiết cảm xúc, M02) ─────────────────────────────
// Một thư duy nhất: bưu thiếp + một dòng tên kết quả. Chữ thật, ảnh có alt,
// không nút kêu gọi, không link mở lại kết quả (chưa có cách lưu an toàn).
// Bộ nhận diện: Ink Navy #192B43, Champagne #B99A61, Warm Ivory #FAF9F6; logo PNG (Gmail không hiện SVG).
export function createPostcardEmail(p: { name: string; remember: string }, appUrl: string, t: {
  subject: string; preview: string; collection: string; image: string; imageAlt: string; body: string[];
  resultLead: string; signOff: string; signature: string; brandLine: string; reply: string; footer: string; illustration: string; contact: string;
}): { subject: string; html: string; name: string } {
  const serif = "'Noto Serif','Times New Roman',Times,serif";
  const sans = "'Be Vietnam Pro',Arial,Helvetica,sans-serif";
  const para = (s: string) => `<p style="margin:0 0 18px;font-family:${serif};font-size:18px;line-height:1.7;color:#192B43">${esc(s)}</p>`;
  const logo = `${appUrl}/buu-thiep/logo-email.png`;
  const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>${esc(t.subject)}</title></head>
<body style="margin:0;padding:0;background:#F3EEE4">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(t.preview)}&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F3EEE4"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td align="center" style="padding:0 0 24px">
  <a href="${appUrl}" style="text-decoration:none"><img src="${logo}" width="132" alt="AIMIND Universe" style="display:block;width:132px;height:auto;border:0;font-family:${sans};font-size:16px;font-weight:700;letter-spacing:0.2em;color:#192B43"></a>
</td></tr>
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FAF9F6;border-radius:18px;border:1px solid #E7DCC3">
<tr><td align="center" style="padding:28px 28px 20px">
  <p style="margin:0;font-family:${sans};font-size:11px;font-weight:700;letter-spacing:0.24em;text-transform:uppercase;color:#B99A61">${esc(t.collection)}</p>
  <div style="width:40px;height:1px;background:#B99A61;margin:12px auto 0;line-height:1px;font-size:1px">&nbsp;</div>
</td></tr>
<tr><td style="padding:0 16px">
  <img src="${appUrl}${t.image}" width="566" alt="${esc(t.imageAlt)}" style="display:block;width:100%;max-width:566px;height:auto;border-radius:12px;border:0;font-family:${sans};font-size:14px;line-height:1.6;color:#475569">
</td></tr>
<tr><td style="padding:32px 36px 8px">
  ${t.body.map(para).join("\n  ")}
</td></tr>
<tr><td style="padding:0 36px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F1EBDD;border-radius:12px"><tr><td style="padding:18px 20px;border-left:3px solid #B99A61;border-radius:12px">
    <p style="margin:0;font-family:${sans};font-size:13px;color:#64748B">${esc(t.resultLead)}</p>
    <p style="margin:6px 0 0;font-family:${sans};font-size:20px;font-weight:700;color:#192B43">${esc(p.name)}</p>
    <p style="margin:6px 0 0;font-family:${serif};font-size:16px;font-style:italic;line-height:1.6;color:#475569">“${esc(p.remember)}”</p>
  </td></tr></table>
</td></tr>
<tr><td style="padding:28px 36px 32px">
  <p style="margin:0 0 14px;font-family:${serif};font-size:18px;line-height:1.7;color:#192B43">${esc(t.signOff)}</p>
  <img src="${logo}" width="96" alt="${esc(t.signature)}" style="display:block;width:96px;height:auto;border:0;font-family:${sans};font-size:15px;font-weight:700;color:#192B43">
  <p style="margin:8px 0 0;font-family:${sans};font-size:12px;letter-spacing:0.04em;color:#B99A61">${esc(t.brandLine)}</p>
  <p style="margin:22px 0 0;font-family:${sans};font-size:14px;line-height:1.6;color:#64748B">${esc(t.reply)}</p>
</td></tr>
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px"><tr><td align="center" style="padding:22px 28px 8px;font-family:${sans};font-size:12px;line-height:1.7;color:#8A94A6">
  ${esc(t.footer)}<br>${esc(t.illustration)}<br>
  <a href="${appUrl}" style="color:#192B43;text-decoration:none;font-weight:700">aimind.com.vn</a> &nbsp;·&nbsp; <a href="mailto:${esc(t.contact)}" style="color:#8A94A6">${esc(t.contact)}</a>
</td></tr></table>
</td></tr></table>
</body></html>`;
  return { subject: t.subject, html, name: p.name };
}
