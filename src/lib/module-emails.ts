import type { ResultModel } from "@/lib/kham-pha/models";
import { khungEmail } from "@/lib/email-khung";
import { tenManhGhep } from "@/data/manh-ghep";
import { cauSatBen } from "@/data/modules/sat-ben";

// Nội dung email kết quả cho các bài khám phá, theo khuôn email bài 20 câu.

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
}

// Thanh hai đầu trong email (Chân dung tính cách): chấm tròn trên thanh, chữ ngắn ở hai đầu.
// Dùng bảng thay vì position: absolute để chạy được trên Gmail và Outlook. Ô chấm rộng 14px (khoảng 4% thanh) nên lùi 2% cho chấm nằm giữa vị trí.
export function thanhHaiDau(value: number | null, color: string, ends: { lo: string; hi: string }): string {
  const v = value === null ? null : Math.max(0, Math.min(100, value));
  const dot = `<div style="width:14px;height:14px;border-radius:7px;background:${color};margin:-2px auto 0"></div>`;
  const track = v === null
    ? `<div style="background:#EFEBE2;border-radius:999px;height:10px;width:100%"></div>`
    : `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;background:#EFEBE2;border-radius:999px"><tr>${v > 2 ? `<td width="${v - 2}%" style="height:10px;font-size:0;line-height:0">&nbsp;</td>` : ""}<td width="14" style="height:10px;padding:0">${dot}</td>${v < 98 ? `<td style="height:10px;font-size:0;line-height:0">&nbsp;</td>` : ""}</tr></table>`;
  return `${track}<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-top:4px"><tr><td style="font-size:12px;color:#475569">${esc(ends.lo)}</td><td style="font-size:12px;color:#475569;text-align:right">${esc(ends.hi)}</td></tr></table>`;
}

export function createModuleEmail(m: ResultModel, appUrl: string): { subject: string; html: string; name: string } | null {
  const p = m.profile;
  if (!p) return null;
  const resultUrl = `${appUrl}${m.path}/ket-qua?r=${m.code}`;
  // Mở trên thiết bị khác: trang /vu-tru/mo lưu mảnh ghép vào máy rồi đưa tới đúng mảnh trên tiểu hành tinh.
  const planetUrl = `${appUrl}/vu-tru/mo?bai=${m.moduleId}&r=${m.code}`;
  const groups = m.barGroups.map((g) => {
    const rows = g.bars.map((b) => `<tr><td style="padding:6px 8px 6px 0;font-size:14px;color:#192B43;font-weight:700;width:120px;vertical-align:top">${esc(b.label)}${b.ends ? `<br><span style="font-size:12px;font-weight:400;color:#64748B">${esc(b.display)}</span>` : ""}</td>
<td style="padding:6px 0">${b.ends ? thanhHaiDau(b.value, p.color, b.ends) : `<div style="background:#EFEBE2;border-radius:999px;height:10px;width:100%"><div style="background:${p.color};border-radius:999px;height:10px;width:${b.value ?? 0}%"></div></div>`}${b.ends ? "" : `<div style="font-size:12px;color:#64748B;margin-top:3px">${esc(b.display)}</div>`}</td></tr>`).join("");
    const head = g.label ? `<tr><td colspan="2" style="padding:10px 0 2px;font-size:11px;color:#B99A61;font-weight:700;text-transform:uppercase;letter-spacing:0.06em">${esc(g.label)}</td></tr>` : "";
    return head + rows;
  }).join("");
  const chips = m.chips.length
    ? `<p style="color:#CBD5E1;font-size:14px;margin:12px 0 0">${m.chips.map((c) => `${esc(c.label)}: <strong style="color:white">${esc(c.value)}</strong>`).join(" · ")}</p>`
    : "";
  const noiDung = `
  <div style="background:#192B43;border-radius:14px;padding:28px;color:white;text-align:center;margin-bottom:20px">
    <p style="color:#D8C59A;font-size:12px;margin:0 0 12px;text-transform:uppercase;letter-spacing:0.1em">${esc(tenManhGhep(m.manh))} · ${esc(m.testName)}</p>
    <div style="font-size:40px;margin-bottom:8px">${p.icon}</div>
    <p style="margin:0;font-size:14px;color:#CBD5E1">${esc(m.heroLabel)}:</p>
    <h1 style="margin:6px 0 0;font-size:28px;font-weight:800;color:white">${esc(p.name)}</h1>
    ${p.tagline ? `<p style="margin:10px 0 0;font-size:15px;font-style:italic;color:#CBD5E1">“${esc(p.tagline)}”</p>` : ""}
    ${chips}
  </div>
  <div style="background:#192B43;border-radius:12px;padding:20px;margin-bottom:14px">
    <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:#D8C59A;text-transform:uppercase;letter-spacing:0.1em">Một việc nhỏ hôm nay</p>
    <p style="margin:0;font-size:16px;font-weight:700;color:white;line-height:1.5">${esc(p.practice[0] ?? "")}</p>
  </div>
  <div style="border:1px solid #E7E2D6;border-radius:12px;padding:16px;margin-bottom:20px;text-align:center;background:white">
    <p style="margin:0 0 8px;font-size:15px;color:#192B43">🗓️ 7 ngày nữa làm lại để xem điều gì đã khác.</p>
    <a href="${appUrl}${m.path}" style="color:#B99A61;font-size:14px;font-weight:700">Làm lại ${esc(m.testName)} →</a>
  </div>
  <p style="color:#B99A61;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 10px">Diễn giải chi tiết</p>
  ${p.description ? `<div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:20px;margin-bottom:16px">
    <p style="color:#1F3550;font-size:15px;line-height:1.8;margin:0">${esc(p.description)}</p>
  </div>` : ""}
  ${p.behaviors.length ? `<div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:20px;margin-bottom:16px">
    <p style="color:#192B43;font-size:14px;font-weight:700;margin:0 0 10px">Bạn có thể thấy mình ở đây</p>
    <ul style="margin:0;padding-left:18px;color:#1F3550;font-size:15px;line-height:1.7">${p.behaviors.map((s) => `<li style="margin:0 0 6px">${esc(s)}</li>`).join("")}</ul>
  </div>` : ""}
  ${p.understanding.length ? `<div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:20px;margin-bottom:16px">
    ${p.understanding.map((u, i) => `<p style="color:#192B43;font-size:14px;font-weight:700;margin:${i ? "14px" : "0"} 0 6px">${esc(u.title)}</p>
    <p style="color:#1F3550;font-size:15px;line-height:1.75;margin:0">${esc(u.body)}</p>`).join("")}
  </div>` : ""}
  <div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:20px;margin-bottom:16px">
    <p style="color:#B99A61;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 10px">${esc(m.barTitle)}</p>
    <table style="width:100%;border-collapse:collapse">${groups}</table>
  </div>
  ${p.strengths.length ? `<div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:20px;margin-bottom:16px">
    <p style="color:#B99A61;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 8px">Điều đang có sẵn ở bạn</p>
    <ul style="margin:0;padding-left:18px;color:#1F3550;font-size:15px;line-height:1.7">${p.strengths.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
  </div>` : ""}
  <div style="background:#F1EBDD;border-radius:12px;padding:20px;margin-bottom:16px">
    ${p.observe ? `<p style="color:#192B43;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 8px">Điều bạn có thể quan sát tiếp</p>
    <p style="color:#1F3550;font-size:15px;line-height:1.75;margin:0 0 12px">${esc(p.observe)}</p>` : ""}
    <p style="color:#192B43;font-size:14px;font-weight:700;margin:0 0 6px">Thử trong 7 ngày tới, chọn một việc thôi cũng được:</p>
    <ol style="margin:0;padding-left:18px;color:#1F3550;font-size:15px;line-height:1.7">${p.practice.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
  </div>
  ${m.satBen ? `<p style="color:#475569;font-size:14px;line-height:1.7;margin:0 0 16px">${esc(cauSatBen(m.satBen))}</p>` : ""}
  <div style="background:#192B43;border-radius:12px;padding:20px;margin-bottom:16px;text-align:center">
    <p style="margin:0 0 6px;font-size:14px;font-weight:700;color:#D8C59A">Mở lại kết quả bất cứ lúc nào</p>
    <p style="margin:0 0 14px;font-size:13px;color:#CBD5E1;line-height:1.6">Link chứa câu trả lời của bạn ở dạng mã ngắn, không chứa email hay tên. Đừng chia sẻ link này nếu bạn muốn giữ kết quả cho riêng mình.</p>
    <a href="${resultUrl}" style="display:inline-block;background:#B99A61;color:#192B43;padding:12px 24px;border-radius:999px;font-weight:700;text-decoration:none;font-size:14px">Xem lại kết quả</a>
  </div>
  <div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:16px;text-align:center">
    <a href="${planetUrl}" style="display:inline-block;background:#192B43;color:white;padding:10px 22px;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px">Xem mảnh ghép này trên tiểu hành tinh của bạn →</a>
  </div>
  ${m.healthNote ? `<p style="color:#64748B;font-size:12px;line-height:1.7;margin:0 0 12px">${esc(m.healthNote)}</p>` : ""}
  <p style="color:#64748B;font-size:12px;line-height:1.7;margin:0 0 12px">${esc(m.disclaimer)}</p>
`;
  const html = khungEmail({ appUrl, manh: m.manh, noiDung, xemTruoc: `${tenManhGhep(m.manh)}: ${p.name}.` });
  return { subject: `${m.testName}: ${p.name}`, html, name: p.name };
}
