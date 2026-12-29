import { MANH_GHEP_EN, tenManhGhep } from "@/data/manh-ghep";
import { DUONG_M01, M01_CHU } from "@/data/m01-chu";
import { HO_SO_EN } from "@/data/m01-en";
import { hoSoM01, nhatKy } from "@/data/m01-ngon-ngu";
import { M02_CARE_NOTE } from "@/data/modules/m02-profiles";
import type { NgonNgu } from "@/data/ngon-ngu";
import { M01_NGAY_LAM_LAI, nhacLamLaiText } from "@/data/nhac-lam-lai";
import { SESSION_PARAM, type PracticeSession } from "@/data/practices";
import { khungEmail } from "@/lib/email-khung";
import { ngayIsoDeDoc } from "@/lib/ngay";
import type { ResultStatus } from "@/lib/utils";
import type { ArchetypeKey } from "@/types";

// Email kết quả Bản đồ nội tâm, hai ngôn ngữ. API gửi thư: src/app/api/submit-email/route.ts.

type Nhan = { name: string; desc: string; gift: string; challenge: string };

export const ARCHETYPE_LABELS: Record<string, Nhan> = {
  "lo-au": {
    name: "Lo Âu",
    desc: "Câu trả lời hiện tại gợi ý rằng bạn có thể nhạy cảm với dấu hiệu xa cách, điều chưa chắc chắn hoặc khả năng một mối quan hệ không còn an toàn như trước.",
    gift: "Bạn có thể chú ý sớm đến những thay đổi trong mối quan hệ và chủ động tìm kiếm kết nối khi cảm thấy bất an.",
    challenge: "Hãy quan sát lúc nhu cầu được trấn an xuất hiện và thử phân biệt điều đang xảy ra với kịch bản bạn đang lo lắng.",
  },
  "ne-tranh": {
    name: "Né Tránh",
    desc: "Câu trả lời hiện tại gợi ý rằng bạn có thể coi trọng không gian cá nhân và có xu hướng tạo khoảng cách hoặc tự xử lý khi cảm thấy áp lực.",
    gift: "Bạn có thể tự chủ, tập trung vào giải pháp và nhận biết khá rõ nhu cầu về không gian riêng.",
    challenge: "Hãy quan sát lúc bạn muốn lùi lại để phân biệt mình đang cần không gian, sự rõ ràng hay một cách kết nối an toàn hơn.",
  },
  "kiem-soat": {
    name: "Kiểm Soát",
    desc: "Câu trả lời hiện tại gợi ý rằng bạn có thể coi trọng sự rõ ràng, kế hoạch và khả năng dự đoán điều sẽ xảy ra.",
    gift: "Bạn có thể lập kế hoạch kỹ, chú ý đến rủi ro và tập trung vào giải pháp khi gặp khó khăn.",
    challenge: "Hãy quan sát khi nào việc chuẩn bị đang hỗ trợ bạn và khi nào nhu cầu chắc chắn khiến bạn khó linh hoạt trước thay đổi.",
  },
  "hy-sinh": {
    name: "Hy Sinh",
    desc: "Câu trả lời hiện tại gợi ý rằng bạn có thể thường chú ý đến nhu cầu của người khác và đôi khi thấy khó nói không hoặc ưu tiên bản thân.",
    gift: "Bạn sẵn sàng quan tâm, hỗ trợ người khác và coi trọng sự gắn kết trong các mối quan hệ.",
    challenge: "Hãy quan sát khi nào bạn giúp vì thật sự muốn và khi nào bạn đồng ý vì cảm thấy có lỗi hoặc lo người khác thất vọng.",
  },
  "tu-huy": {
    name: "Tự Cản Mình",
    desc: "Câu trả lời hiện tại gợi ý rằng bạn có thể trì hoãn, mất đà hoặc làm gián đoạn tiến trình khi điều mình muốn trở nên quan trọng.",
    gift: "Bạn có thể bắt đầu bằng việc nhận ra những thời điểm mình mất đà và nhìn thẳng vào điều mình muốn thay đổi.",
    challenge: "Nguyên nhân có thể khác nhau. Hãy xem những cảm xúc hoặc suy nghĩ xuất hiện trước lúc trì hoãn như giả thuyết để quan sát, không phải kết luận đã được chứng minh.",
  },
  "can-bang": {
    name: "Cân Bằng",
    desc: "Câu trả lời hiện tại cho thấy bạn đã chọn nhiều cách phản ứng tương đối linh hoạt hoặc phù hợp với hoàn cảnh.",
    gift: "Bạn có thể cân nhắc phản hồi, điều chỉnh mục tiêu hoặc giao tiếp rõ ràng trong nhiều tình huống.",
    challenge: "Điểm Cân Bằng không có nghĩa bạn không có xu hướng khác. Hãy tiếp tục quan sát những bối cảnh khiến một phản ứng cụ thể trở nên rõ hơn.",
  },
};

// Thứ tự 6 xu hướng trong link tiểu hành tinh (#n=...). Phải khớp KEYS trong scene.js.
export const KEY_ORDER = ["lo-au", "ne-tranh", "kiem-soat", "hy-sinh", "tu-huy", "can-bang"] as const;
export const QUESTION_COUNT = 12;
export const MAX_PER_KEY = 8;

/** Kết quả bản 12 câu: số lần chọn mỗi xu hướng và các xu hướng được gọi tên. */
export interface CountResult {
  counts: number[];
  top: string[];
  status: ResultStatus;
}

const EMAIL_VI = {
  tieuDe: (ten: string) => `Kết quả Bản Đồ Nội Tâm: ${ten}`,
  xemTruoc: (manh: string, ten: string) => `${manh}: điều nổi bật nhất lúc này là ${ten}.`,
  xemTruocNgang: (manh: string, nhan: string) => `${manh}: ${nhan.toLowerCase()}.`,
  cacXuHuong: M01_CHU.vi.ketQua.cacXuHuong,
  ngangNhau: M01_CHU.vi.ketQua.ngangNhau,
  muc: M01_CHU.vi.ketQua.muc,
  tenBai: "Bản đồ nội tâm",
  noiBatNhat: "Điều nổi bật nhất lúc này:",
  moThucNoiBat: "Mô thức nổi bật trong câu trả lời:",
  cungCoMat: "Cũng đang có mặt:",
  viecNho: "Một việc nhỏ hôm nay",
  vietNhatKy: "Viết vào nhật ký →",
  nhatKyGhiChu: (ten: string) => `Nhật ký quan sát ${ten}: 3 buổi mỗi ngày, dùng miễn phí, câu trả lời chỉ lưu trên máy bạn.`,
  lamLaiSau: (n: number) => `${n} ngày nữa làm lại để xem điều gì đã khác.`,
  ngayHen: "Ngày hẹn:",
  lamLai: "Làm lại Bản đồ nội tâm →",
  dienGiai: "Diễn giải chi tiết",
  nguonLuc: "Nguồn lực có thể đi cùng xu hướng này",
  quanSatTiep: "Điều bạn có thể quan sát tiếp",
  bieuHien: "Biểu hiện bạn có thể nhận ra trong chính mình",
  cachHieu: "Một cách để hiểu xu hướng này",
  coTheXuatHien: "Điều có thể xuất hiện",
  cachDung: "📖 Cách dùng nhật ký quan sát",
  cachDungY: (n: number) => [
    'Dùng <strong style="color:white">3 lần mỗi ngày</strong>: sáng – giữa ngày – tối',
    "Viết thật, không cần hoàn hảo — không ai đọc câu trả lời của bạn",
    `Viết mỗi ngày một chút; <strong style="color:white">${n} ngày</strong> sau làm lại Bản đồ nội tâm để xem điều gì đã khác`,
    "Câu trả lời tự lưu trên máy bạn dùng để viết, không gửi đi đâu",
  ],
  moNhatKy: "Mở nhật ký thực hành →",
  tieuHanhTinh: "Tiểu hành tinh của bạn, mở được trên mọi thiết bị:",
  xemManh: "Xem mảnh ghép này trên tiểu hành tinh của bạn →",
  cuoi: `${M02_CARE_NOTE} Đây không phải chẩn đoán. Kết quả phản ánh câu trả lời của bạn tại thời điểm làm bài; hãy xem nó như một giả thuyết để tự quan sát, không phải nhãn cố định về bạn.`,
};

// Bản tiếng Anh do Hanna duyệt câu chữ 24/12/2026.
const EMAIL_M01: Record<NgonNgu, typeof EMAIL_VI> = {
  vi: EMAIL_VI,
  en: {
    tieuDe: (ten) => `Your Inner Map result: ${ten}`,
    xemTruoc: (manh, ten) => `${manh}: what stands out most right now is ${ten}.`,
    xemTruocNgang: (manh, nhan) => `${manh}: ${nhan.toLowerCase()}.`,
    cacXuHuong: M01_CHU.en.ketQua.cacXuHuong,
    ngangNhau: M01_CHU.en.ketQua.ngangNhau,
    muc: M01_CHU.en.ketQua.muc,
    tenBai: "Inner Map",
    noiBatNhat: "What stands out most right now:",
    moThucNoiBat: "The pattern that stands out in your answers:",
    cungCoMat: "Also present:",
    viecNho: "One small thing for today",
    vietNhatKy: "Write in the journal →",
    nhatKyGhiChu: (ten) => `${ten} journal: 3 short sessions a day, free. Your answers stay on your device.`,
    lamLaiSau: (n) => `Try it again in ${n} days to see what has changed.`,
    ngayHen: "Your date:",
    lamLai: "Take the Inner Map again →",
    dienGiai: "The detailed reading",
    nguonLuc: "Strengths that may come with this tendency",
    quanSatTiep: "What you can observe next",
    bieuHien: "Signs you may recognise in yourself",
    cachHieu: "One way to understand this tendency",
    coTheXuatHien: "What may come up",
    cachDung: "📖 How to use the journal",
    cachDungY: (n) => [
      'Use it <strong style="color:white">3 times a day</strong>: morning, midday, evening',
      "Write what is true. It doesn't have to be perfect, and nobody reads your answers",
      `Write a little each day, then take the Inner Map again after <strong style="color:white">${n} days</strong> to see what has changed`,
      "Your answers are saved on the device you write on and are not sent anywhere",
    ],
    moNhatKy: "Open the practice journal →",
    tieuHanhTinh: "Your asteroid, which opens on any device (in Vietnamese for now):",
    xemManh: "See this piece on your asteroid →",
    cuoi: "If things feel like too much, talk to someone you trust or a professional. This is not a diagnosis. The result reflects your answers at the time you took it. Treat it as a hypothesis for observing yourself, not a fixed label.",
  },
};

const NHAN_EN: Record<string, Nhan> = Object.fromEntries(
  Object.entries(HO_SO_EN).map(([k, h]) => [k, { name: h.shortName, ...h.email }]),
);

function nhanTheoNgonNgu(lang: NgonNgu): Record<string, Nhan> {
  return lang === "en" ? NHAN_EN : ARCHETYPE_LABELS;
}

export function tieuDeEmailM01(archetypeKey: string, lang: NgonNgu): string {
  return EMAIL_M01[lang].tieuDe(nhanTheoNgonNgu(lang)[archetypeKey].name);
}

export function createCustomerEmail(
  archetypeKey: string,
  archetypeName: string,
  appUrl: string,
  secondaryKey = "",
  result: CountResult | null = null,
  ngayHen: string | null = null,
  lang: NgonNgu = "vi",
): string {
  const T = EMAIL_M01[lang];
  const nhan = nhanTheoNgonNgu(lang);
  const duong = DUONG_M01[lang];
  // Bản 12 câu: link mang số lần chọn và thứ tự các xu hướng được gọi tên.
  const planetUrl = result
    ? `${appUrl}/vu-tru#n=${result.counts.join("-")}.${result.top.join(".")}&manh=t1`
    : `${appUrl}/vu-tru#r=${archetypeKey}${secondaryKey ? `.${secondaryKey}` : ""}&manh=t1`;
  const a = nhan[archetypeKey];
  // Một điểm bắt đầu (chị Hằng duyệt 14/12): gọi tên xu hướng đầu, các xu hướng sát nhau chỉ nhắc kèm.
  const also = result ? result.top.slice(1) : [];
  const name = a?.name || archetypeName || archetypeKey;
  // Số lần chọn chỉ dùng để vẽ thanh và xếp thứ tự, không hiện ra (chị Hằng 29/12: "Giữ thanh, bỏ con số").
  const lan = (k: string) => (result ? result.counts[KEY_ORDER.indexOf(k as (typeof KEY_ORDER)[number])] : 0);
  const caoNhat = result ? Math.max(...result.counts) : 0;
  const ngang = result ? KEY_ORDER.filter((k) => lan(k) === caoNhat).length : 0;
  const heading =
    result && result.status !== "mot" ? (ngang > 1 ? T.ngangNhau(ngang) : T.noiBatNhat) : T.moThucNoiBat;
  const muc = (k: string) =>
    lan(k) === caoNhat ? T.muc.nhat : result?.top.includes(k) ? T.muc.kem : lan(k) > 0 ? T.muc.it : T.muc.khong;
  const thanh = result
    ? [...KEY_ORDER].sort((x, y) => lan(y) - lan(x)).map((k) => `<p style="color:#192B43;font-size:14px;line-height:1.6;margin:0 0 4px"><strong>${nhan[k].name}:</strong> ${muc(k)}</p>
    <div style="background:#EFEBE2;border-radius:999px;height:10px;width:100%;margin:0 0 12px"><div style="background:#B99A61;border-radius:999px;height:10px;width:${Math.round((lan(k) / MAX_PER_KEY) * 100)}%"></div></div>`).join("")
    : "";
  const othersLine =
    result && also.length
      ? `${T.cungCoMat} ${also.map((k) => `${nhan[k]?.name ?? k}`).join(" · ")}`
      : "";
  // Một việc nhỏ hôm nay: câu đầu của buổi đang diễn ra theo giờ Việt Nam.
  const vnHour = new Date(Date.now() + 7 * 3600_000).getUTCHours();
  const session: PracticeSession = vnHour < 11 ? "morning" : vnHour < 17 ? "pattern" : "evening";
  const practice = nhatKy(lang)[archetypeKey] ?? nhatKy(lang)["can-bang"];
  const todayPrompt = practice[session][0];
  const journalUrl = `${appUrl}${duong.nhatKy}?mo-thuc=${archetypeKey}&buoi=${SESSION_PARAM[session]}`;
  const info = nhan[archetypeKey];
  // Bản diễn giải chi tiết (chị Hằng 14/12: trang kết quả gọn, email là nơi đọc kỹ).
  const prof = hoSoM01(lang)[archetypeKey as ArchetypeKey];
  const tenManh = lang === "en" ? MANH_GHEP_EN.t1.ten : tenManhGhep("t1");
  const li = (items: string[]) =>
    items.map((t) => `<li style="margin:0 0 6px">${t}</li>`).join("");
  const noiDung = `
  <div style="background:linear-gradient(135deg,#1F3550,#192B43);border-radius:16px;padding:32px;color:white;text-align:center;margin-bottom:20px">
    <p style="color:#D8C59A;font-size:12px;margin:0 0 12px;text-transform:uppercase;letter-spacing:0.1em">${tenManh} · ${T.tenBai}</p>
    <h1 style="margin:0;font-size:22px;font-weight:800">${heading}</h1>
    <h2 style="margin:8px 0 0;font-size:30px;font-weight:900;color:#D8C59A">${name}</h2>
    ${othersLine ? `<p style="color:#CBD5E1;font-size:14px;margin:14px 0 0">${othersLine}</p>` : ""}
  </div>

  <div style="background:#192B43;border-radius:12px;padding:22px;margin-bottom:16px">
    <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:#D8C59A;text-transform:uppercase;letter-spacing:0.1em">${T.viecNho}</p>
    <p style="margin:0 0 6px;font-size:17px;font-weight:800;color:white;line-height:1.5">${todayPrompt.prompt}</p>
    <p style="margin:0 0 16px;font-size:13px;color:#CBD5E1;line-height:1.6">${todayPrompt.subtext}</p>
    <a href="${journalUrl}" style="display:inline-block;background:#B99A61;color:#192B43;padding:11px 24px;border-radius:999px;text-decoration:none;font-weight:800;font-size:14px">${T.vietNhatKy}</a>
    <p style="margin:14px 0 0;font-size:12px;color:#94A3B8;line-height:1.6">${T.nhatKyGhiChu(name)}</p>
  </div>

  <div style="border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:24px;text-align:center">
    <p style="margin:0 0 8px;font-size:15px;color:#192B43">🗓️ ${T.lamLaiSau(M01_NGAY_LAM_LAI)}</p>
    ${ngayHen ? `<p style="margin:0 0 8px;font-size:13px;color:#64748B">${T.ngayHen} <strong style="color:#192B43">${ngayIsoDeDoc(ngayHen, lang)}</strong>. ${nhacLamLaiText(lang).daHen}</p>` : ""}
    <a href="${appUrl}${duong.bai}" style="color:#B99A61;font-size:14px;font-weight:700">${T.lamLai}</a>
  </div>

  <p style="color:#B99A61;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 10px">${T.dienGiai}</p>
  ${info ? `
  <p style="color:#192B43;font-size:15px;line-height:1.8;margin:0 0 16px">${info.desc}</p>
  <div style="border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:12px">
    <p style="color:#192B43;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 8px">${T.nguonLuc}</p>
    <p style="color:#192B43;font-size:14px;line-height:1.75;margin:0">${info.gift}</p>
    ${prof ? `<ul style="color:#192B43;font-size:14px;line-height:1.7;margin:10px 0 0;padding-left:18px">${li(prof.strengths)}</ul>` : ""}
  </div>
  <div style="border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:24px">
    <p style="color:#192B43;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin:0 0 8px">${T.quanSatTiep}</p>
    <p style="color:#192B43;font-size:14px;line-height:1.75;margin:0">${info.challenge}</p>
  </div>` : ""}

  ${prof ? `
  <div style="border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:12px">
    <p style="color:#192B43;font-size:14px;font-weight:700;margin:0 0 10px">${T.bieuHien}</p>
    <ul style="color:#192B43;font-size:14px;line-height:1.7;margin:0;padding-left:18px">${li(prof.behaviorPattern)}</ul>
  </div>
  <div style="border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:12px">
    <p style="color:#192B43;font-size:14px;font-weight:700;margin:0 0 8px">${T.cachHieu}</p>
    <p style="color:#192B43;font-size:14px;line-height:1.75;margin:0 0 12px">${prof.coreWound}</p>
    <p style="color:#192B43;font-size:14px;font-weight:700;margin:0 0 8px">${T.coTheXuatHien}</p>
    <p style="color:#192B43;font-size:14px;line-height:1.75;margin:0">${prof.hiddenFear}</p>
  </div>

` : ""}

  ${thanh ? `<div style="border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:20px">
    <p style="color:#192B43;font-size:14px;font-weight:700;margin:0 0 10px">${T.cacXuHuong}</p>
    ${thanh}
  </div>` : ""}

  <div style="background:#192B43;border-radius:12px;padding:20px;margin-bottom:20px">
    <p style="color:#CBD5E1;font-size:13px;font-weight:700;margin:0 0 8px">${T.cachDung}</p>
    <ul style="color:#94A3B8;font-size:13px;line-height:1.8;margin:0;padding-left:18px">
      ${T.cachDungY(M01_NGAY_LAM_LAI).map((y) => `<li>${y}</li>`).join("\n      ")}
    </ul>
    <a href="${journalUrl}" style="display:inline-block;margin-top:12px;background:#B99A61;color:#192B43;padding:9px 20px;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px">${T.moNhatKy}</a>
  </div>

  <div style="background:white;border:1px solid #E7E2D6;border-radius:12px;padding:18px;margin-bottom:20px;text-align:center">
    <p style="margin:0 0 10px;font-size:13px;color:#192B43">${T.tieuHanhTinh}</p>
    <a href="${planetUrl}" style="display:inline-block;background:#192B43;color:white;padding:10px 22px;border-radius:999px;text-decoration:none;font-weight:700;font-size:13px">${T.xemManh}</a>
  </div>

  <p style="color:#64748B;font-size:12px;line-height:1.7;text-align:center;margin:0 0 12px">${T.cuoi}</p>
`;
  return khungEmail({
    appUrl,
    manh: "t1",
    noiDung,
    xemTruoc: ngang > 1 && result?.status !== "mot" ? T.xemTruocNgang(tenManh, heading) : T.xemTruoc(tenManh, name),
    lang,
  });
}
