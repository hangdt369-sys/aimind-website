import type { ResultModel } from "@/lib/kham-pha/models";

// Nội dung email kết quả cho các bài khám phá, theo khuôn email bài 20 câu.

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
}

export function createModuleEmail(m: ResultModel, appUrl: string): { subject: string; html: string; name: string } | null {
  const p = m.profile;
  if (!p) return null;
  const resultUrl = `${appUrl}${m.path}/ket-qua?r=${m.code}`;
  const groups = m.barGroups.map((g) => {
    const rows = g.bars.map((b) => `<tr><td style="padding:6px 8px 6px 0;font-size:14px;color:#192B43;font-weight:700;width:120px;vertical-align:top">${esc(b.label)}</td>
<td style="padding:6px 0"><div style="background:#EFEBE2;border-radius:999px;height:10px;width:100%"><div style="background:${p.color};border-radius:999px;height:10px;width:${b.value ?? 0}%"></div></div>
<div style="font-size:12px;color:#64748B;margin-top:3px">${esc(b.display)}${b.hint ? ` · ${esc(b.hint)}` : ""}</div></td></tr>`).join("");
    const head = g.label ? `<tr><td colspan="2" style="padding:10px 0 2px;font-size:11px;color:#B99A61;font-weight:700;text-transform:uppercase;letter-spacing:0.06em">${esc(g.label)}</td></tr>` : "";
    return head + rows;
  }).join("");
  const chips = m.chips.length
    ? `<p style="color:#CBD5E1;font-size:14px;margin:12px 0 0">${m.chips.map((c) => `${esc(c.label)}: <strong style="color:white">${esc(c.value)}</strong>`).join(" · ")}</p>`
    : "";
  const html = `
<div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#FAF9F6">
  <div style="background:#192B43;border-radius:14px;padding:28px;color:white;text-align:center;margin-bottom:20px">
    <p style="color:#D8C59A;font-size:12px;margin:0 0 12px;text-transform:uppercase;letter-spacing:0.1em">${esc(m.testName)} · ${esc(m.island)}</p>
    <div style="font-size:40px;margin-bottom:8px">${p.icon}</div>
    <p style="margin:0;font-size:14px;color:#CBD5E1">${esc(m.heroLabel)}:</p>
    <h1 style="margin:6px 0 0;font-size:28px;font-weight:800;color:white">${esc(p.name)}</h1>
    <p style="margin:10px 0 0;font-size:15px;font-style:italic;color:#CBD5E1">“${esc(p.tagline)}”</p>
    ${chips}
  </div>
  <p style="color:#64748B;font-size:13px;line-height:1.7;margin:0 0 20px">${esc(m.disclaimer)}</p>
  <div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:20px;margin-bottom:16px">
    <p style="color:#1F3550;font-size:15px;line-height:1.8;margin:0">${esc(p.description)}</p>
  </div>
  <div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:20px;margin-bottom:16px">
    <p style="color:#B99A61;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 10px">${esc(m.barTitle)}</p>
    <table style="width:100%;border-collapse:collapse">${groups}</table>
  </div>
  <div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:20px;margin-bottom:16px">
    <p style="color:#B99A61;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 8px">Điều đang có sẵn ở bạn</p>
    <ul style="margin:0;padding-left:18px;color:#1F3550;font-size:15px;line-height:1.7">${p.strengths.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
  </div>
  <div style="background:#F1EBDD;border-radius:12px;padding:20px;margin-bottom:16px">
    <p style="color:#192B43;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 8px">Điều bạn có thể quan sát tiếp</p>
    <p style="color:#1F3550;font-size:15px;line-height:1.75;margin:0 0 12px">${esc(p.observe)}</p>
    <p style="color:#192B43;font-size:14px;font-weight:700;margin:0 0 6px">Thử trong 7 ngày tới, chọn một việc thôi cũng được:</p>
    <ol style="margin:0;padding-left:18px;color:#1F3550;font-size:15px;line-height:1.7">${p.practice.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
  </div>
  <div style="background:#192B43;border-radius:12px;padding:20px;margin-bottom:16px;text-align:center">
    <p style="margin:0 0 6px;font-size:14px;font-weight:700;color:#D8C59A">Mở lại kết quả bất cứ lúc nào</p>
    <p style="margin:0 0 14px;font-size:13px;color:#CBD5E1;line-height:1.6">Link chứa câu trả lời của bạn ở dạng mã ngắn, không chứa email hay tên. Đừng chia sẻ link này nếu bạn muốn giữ kết quả cho riêng mình.</p>
    <a href="${resultUrl}" style="display:inline-block;background:#B99A61;color:#192B43;padding:12px 24px;border-radius:999px;font-weight:700;text-decoration:none;font-size:14px">Xem lại kết quả</a>
  </div>
  ${m.healthNote ? `<p style="color:#64748B;font-size:12px;line-height:1.7;margin:0 0 12px">${esc(m.healthNote)}</p>` : ""}
  <p style="color:#94A3B8;font-size:12px;text-align:center;margin:0">AIMIND · <a href="${appUrl}/kham-pha" style="color:#94A3B8">Mở mảnh ghép khác</a></p>
</div>`;
  return { subject: `${m.testName}: ${p.name}`, html, name: p.name };
}

// ─── Bưu thiếp Đảo Tâm (Thời tiết cảm xúc, M02) ─────────────────────────────
// Một thư duy nhất: bưu thiếp + một dòng tên kết quả. Chữ thật, ảnh có alt,
// không nút kêu gọi, không link mở lại kết quả (chưa có cách lưu an toàn).
// Bộ nhận diện: Ink Navy #192B43, Champagne #B99A61, Warm Ivory #FAF9F6; logo PNG (Gmail không hiện SVG).
export function createPostcardEmail(m: ResultModel, appUrl: string, t: {
  subject: string; preview: string; collection: string; image: string; imageAlt: string; body: string[];
  resultLead: string; signOff: string; signature: string; brandLine: string; reply: string; footer: string; illustration: string; contact: string;
}): { subject: string; html: string; name: string } | null {
  const p = m.profile;
  if (!p) return null;
  const serif = "Georgia,'Times New Roman',serif";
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
    <p style="margin:6px 0 0;font-family:${sans};font-size:20px;font-weight:700;color:#192B43">${p.icon ? `${p.icon} ` : ""}${esc(p.name)}</p>
    <p style="margin:6px 0 0;font-family:${serif};font-size:16px;font-style:italic;line-height:1.6;color:#475569">“${esc(p.tagline)}”</p>
  </td></tr></table>
</td></tr>
<tr><td style="padding:24px 36px 0;font-family:${sans}">
  <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:#B99A61">Kết quả của bạn</p>
  <p style="margin:0 0 16px;font-size:15px;line-height:1.75;color:#1F3550">${esc(p.description)}</p>
  <p style="margin:0 0 6px;font-size:14px;font-weight:700;color:#192B43">Điều bạn có thể quan sát tiếp</p>
  <p style="margin:0 0 12px;font-size:15px;line-height:1.75;color:#1F3550">${esc(p.observe)}</p>
  <p style="margin:0 0 6px;font-size:14px;font-weight:700;color:#192B43">Thử trong 7 ngày tới, chọn một việc thôi cũng được:</p>
  <ol style="margin:0 0 20px;padding-left:20px;font-size:15px;line-height:1.7;color:#1F3550">${p.practice.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
  <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#192B43;border-radius:999px"><a href="${appUrl}${m.path}/ket-qua?r=${m.code}" style="display:inline-block;padding:12px 24px;font-size:14px;font-weight:700;color:#FAF9F6;text-decoration:none">Xem lại kết quả</a></td></tr></table>
  <p style="margin:8px 0 0;font-size:12px;line-height:1.6;color:#8A94A6">Link chứa câu trả lời của bạn ở dạng mã ngắn, không có email hay tên. Đừng chia sẻ link nếu bạn muốn giữ kết quả cho riêng mình.</p>
  ${m.healthNote ? `<p style="margin:12px 0 0;font-size:12px;line-height:1.6;color:#8A94A6">${esc(m.healthNote)}</p>` : ""}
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
