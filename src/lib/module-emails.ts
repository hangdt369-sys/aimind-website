import { M03_DIMENSIONS, computeScores, decodeResponses, highlights, profileFor } from "@/data/modules/m03";
import { M03_PROFILES, M03_DIMENSION_HINTS } from "@/data/modules/m03-profiles";

// Nội dung email kết quả cho các bài khám phá, theo khuôn email bài 20 câu.

export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
}

export function createM03Email(code: string, appUrl: string): { subject: string; html: string; name: string } | null {
  const responses = decodeResponses(code);
  if (!responses) return null;
  const scores = computeScores(responses);
  const key = profileFor(scores);
  if (!key) return null;
  const p = M03_PROFILES[key];
  const hl = highlights(scores);
  const label = (k: string | null) => M03_DIMENSIONS.find((d) => d.key === k)?.label ?? "";
  const resultUrl = `${appUrl}/kham-pha/nhip-co-the/ket-qua?r=${code}`;
  const bars = M03_DIMENSIONS.map((d) => {
    const v = scores.dimensions[d.key];
    return `<tr><td style="padding:6px 0;font-size:14px;color:#192B43;font-weight:700;width:110px">${esc(d.label)}</td>
<td style="padding:6px 0"><div style="background:#EFEBE2;border-radius:999px;height:10px;width:100%"><div style="background:${p.color};border-radius:999px;height:10px;width:${v ?? 0}%"></div></div>
<div style="font-size:12px;color:#64748B;margin-top:3px">${v === null ? "Chưa đủ thông tin" : `${v}/100`} · ${esc(M03_DIMENSION_HINTS[d.key])}</div></td></tr>`;
  }).join("");
  const highlight = hl.strongest && hl.watch
    ? `<p style="color:#CBD5E1;font-size:14px;margin:12px 0 0">Rõ nhất: <strong style="color:white">${esc(label(hl.strongest))}</strong> · Cần để ý: <strong style="color:white">${esc(label(hl.watch))}</strong></p>`
    : "";
  const html = `
<div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#FAF9F6">
  <div style="background:#192B43;border-radius:14px;padding:28px;color:white;text-align:center;margin-bottom:20px">
    <p style="color:#D8C59A;font-size:12px;margin:0 0 12px;text-transform:uppercase;letter-spacing:0.1em">Nhịp cơ thể · Đảo Thân</p>
    <div style="font-size:40px;margin-bottom:8px">${p.icon}</div>
    <p style="margin:0;font-size:14px;color:#CBD5E1">Nhịp cơ thể tuần này của bạn:</p>
    <h1 style="margin:6px 0 0;font-size:28px;font-weight:800;color:white">${esc(p.name)}</h1>
    <p style="margin:10px 0 0;font-size:15px;font-style:italic;color:#CBD5E1">“${esc(p.tagline)}”</p>
    ${highlight}
  </div>
  <p style="color:#64748B;font-size:13px;line-height:1.7;margin:0 0 20px">Đây không phải đánh giá sức khỏe. Kết quả phản ánh câu trả lời của bạn về 7 ngày vừa qua và có thể khác đi vào tuần sau.</p>
  <div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:20px;margin-bottom:16px">
    <p style="color:#1F3550;font-size:15px;line-height:1.8;margin:0">${esc(p.description)}</p>
  </div>
  <div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:20px;margin-bottom:16px">
    <p style="color:#B99A61;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 10px">Bốn chiều của nhịp cơ thể</p>
    <table style="width:100%;border-collapse:collapse">${bars}</table>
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
  <p style="color:#64748B;font-size:12px;line-height:1.7;margin:0 0 12px">Nếu tình trạng ngủ, mệt hay khó chịu của cơ thể kéo dài, khiến bạn lo lắng hoặc ảnh hưởng nhiều đến cuộc sống, hãy trao đổi với nhân viên y tế.</p>
  <p style="color:#94A3B8;font-size:12px;text-align:center;margin:0">AIMIND · <a href="${appUrl}/kham-pha" style="color:#94A3B8">Mở mảnh ghép khác</a></p>
</div>`;
  return { subject: `Nhịp cơ thể tuần này của bạn: ${p.name}`, html, name: p.name };
}

