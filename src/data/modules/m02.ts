// M02 · Thời tiết cảm xúc (Đảo Tâm), bản 3: 12 câu Hằng duyệt 14/12/2026.
// Tệp này không import gì để cả web lẫn bài kiểm thử Node dùng chung một nguồn.
// 14/12 (phạm vi mới, Hằng duyệt): mỗi chiều hiện bằng % = trung bình chiều / 4 × 100.
// Ba mức chữ chỉ còn dùng bên trong để gọi tên kết quả theo mức chung.
// 29/12 (chị Hằng duyệt 11:29): thêm 3 câu "Với người xung quanh" sau 12 câu cũ, thành 15 câu.
// Phần này đứng riêng: KHÔNG tham gia đặt tên kết quả. Kết quả và link cũ 12 câu vẫn mở được.

export const M02_ID = "M02";
export const M02_VERSION = "3";
/** Bản nháp đang làm: sessionStorage. Kết quả: localStorage (giữ trên máy như Bản đồ nội tâm). */
export const M02_DRAFT_KEY = "aimind_m02_draft";
export const M02_RESULT_KEY = "aimind_m02_result";

export type M02Dimension = "nhan-dien" | "don-nhan" | "khoang-dung" | "dieu-chinh";
export type M02Value = 0 | 1 | 2 | 3 | 4 | null;
export type M02SkipReason = "not_encountered" | "skipped";

export const M02_DIMENSIONS: { key: M02Dimension; label: string; hint: string }[] = [
  { key: "nhan-dien", label: "Nhận diện", hint: "nhận ra và gọi tên được cảm xúc của mình" },
  { key: "don-nhan", label: "Đón nhận", hint: "để cảm xúc có mặt và nói với mình nhẹ nhàng" },
  { key: "khoang-dung", label: "Khoảng dừng", hint: "có một nhịp dừng trước khi nói hay quyết định" },
  { key: "dieu-chinh", label: "Điều chỉnh", hint: "chọn được cách giúp mình nhẹ hơn, hợp với lúc đó" },
];

/** Phía Thấy = Nhận diện + Đón nhận; phía Giữ nhịp = Khoảng dừng + Điều chỉnh. */
export const M02_SIDES = {
  thay: ["nhan-dien", "don-nhan"] as M02Dimension[],
  giuNhip: ["khoang-dung", "dieu-chinh"] as M02Dimension[],
};

export const M02_AROUND_KEY = "nguoi-xung-quanh";

export interface M02Item {
  id: string;
  dimension: M02Dimension | typeof M02_AROUND_KEY;
  /** Câu hiển thị, đúng nguyên văn bản Hằng duyệt. */
  text: string;
}

/** 12 câu của bốn phần, là những câu duy nhất dùng để đặt tên kết quả. */
export interface M02CoreItem extends M02Item {
  dimension: M02Dimension;
  /** Vế hoàn cảnh cho phần "Bạn đã kể" (ngôi thứ hai). */
  when?: string;
  /** Vế câu cho phần "Bạn đã kể": "[when], bạn [tần suất] [predicate]." */
  predicate: string;
}

// Thứ tự hiển thị đúng bản 3. ID theo số câu, ổn định cho link kết quả.
export const M02_CORE_ITEMS: M02CoreItem[] = [
  { id: "Q01", dimension: "nhan-dien", text: "Mình nhận ra mình đang bực qua cơ thể, như nóng mặt hay tim đập nhanh.",
    predicate: "nhận ra mình đang bực qua cơ thể, như nóng mặt hay tim đập nhanh" },
  { id: "Q02", dimension: "khoang-dung", text: "Khi đọc một tin nhắn làm mình bực, mình đợi bình tĩnh lại rồi mới trả lời.",
    when: "Khi đọc một tin nhắn làm bạn bực", predicate: "đợi bình tĩnh lại rồi mới trả lời" },
  { id: "Q03", dimension: "don-nhan", text: "Khi buồn, mình cho phép mình ngồi yên với nỗi buồn một lúc.",
    when: "Khi buồn", predicate: "cho phép mình ngồi yên với nỗi buồn một lúc" },
  { id: "Q04", dimension: "dieu-chinh", text: "Khi buồn mấy ngày liền, mình chủ động làm việc giúp mình nhẹ hơn, như đi bộ hay trò chuyện.",
    when: "Khi buồn mấy ngày liền", predicate: "chủ động làm việc giúp mình nhẹ hơn, như đi bộ hay trò chuyện" },
  { id: "Q05", dimension: "nhan-dien", text: "Khi thấy khó chịu trong lòng, mình gọi được đúng tên: buồn, lo, giận hay xấu hổ.",
    when: "Khi thấy khó chịu trong lòng", predicate: "gọi được đúng tên cảm xúc: buồn, lo, giận hay xấu hổ" },
  { id: "Q06", dimension: "don-nhan", text: "Khi mình làm hỏng việc gì đó, mình nói với bản thân nhẹ nhàng như nói với một người bạn thân.",
    when: "Khi làm hỏng việc gì đó", predicate: "nói với bản thân nhẹ nhàng như nói với một người bạn thân" },
  { id: "Q07", dimension: "khoang-dung", text: "Khi rất muốn mua một món không cần gấp, mình để qua hôm sau rồi mới quyết.",
    when: "Khi rất muốn mua một món không cần gấp", predicate: "để qua hôm sau rồi mới quyết" },
  { id: "Q08", dimension: "dieu-chinh", text: "Khi làm gì đó cho đỡ buồn, như lướt điện thoại hay ăn vặt, mình để ý xem có nhẹ hơn không.",
    when: "Khi làm gì đó cho đỡ buồn, như lướt điện thoại hay ăn vặt", predicate: "để ý xem mình có nhẹ hơn không" },
  { id: "Q09", dimension: "nhan-dien", text: "Khi vừa mừng vừa lo về cùng một chuyện, như bắt đầu việc mới, mình nhận ra cả hai cảm xúc.",
    when: "Khi vừa mừng vừa lo về cùng một chuyện", predicate: "nhận ra cả hai cảm xúc" },
  { id: "Q10", dimension: "khoang-dung", text: "Khi sắp to tiếng với người nhà, mình dừng lại vài giây rồi mới nói tiếp.",
    when: "Khi sắp to tiếng với người nhà", predicate: "dừng lại vài giây rồi mới nói tiếp" },
  { id: "Q11", dimension: "don-nhan", text: "Khi làm xong một việc khó, mình dành chút thời gian để vui với điều đó.",
    when: "Khi làm xong một việc khó", predicate: "dành chút thời gian để vui với điều đó" },
  { id: "Q12", dimension: "dieu-chinh", text: "Khi có chuyện bực với ai đó, mình chọn nói ngay hay để sau, tùy người và tùy lúc.",
    when: "Khi có chuyện bực với ai đó", predicate: "chọn nói ngay hay để sau, tùy người và tùy lúc" },
];

/** 3 câu "Với người xung quanh", đúng nguyên văn chị Hằng duyệt 29/12. */
export const M02_AROUND_ITEMS: M02Item[] = [
  { id: "Q13", dimension: M02_AROUND_KEY, text: "Khi nói chuyện, mình nhận ra người kia đang không ổn dù họ chưa nói ra." },
  { id: "Q14", dimension: M02_AROUND_KEY, text: "Khi ai đó bực với mình, mình hỏi xem chuyện gì đang xảy ra với họ trước khi đáp lại." },
  { id: "Q15", dimension: M02_AROUND_KEY, text: "Mình chọn lúc và cách nói hợp với tâm trạng của người nghe." },
];

/** Cả 15 câu theo thứ tự hiển thị. */
export const M02_ITEMS: M02Item[] = [...M02_CORE_ITEMS, ...M02_AROUND_ITEMS];

/** Kết quả có 15 câu, hoặc 12 câu nếu làm trước khi có phần "Với người xung quanh". */
const isKnownLength = (n: number) => n === M02_ITEMS.length || n === M02_CORE_ITEMS.length;

/** Hướng dẫn hiện ở mỗi màn câu hỏi. */
export const M02_INSTRUCTION = "Nghĩ về 7 ngày gần đây. Chọn mức gần với bạn nhất. Không có đáp án đúng.";

// Thang 0–4 giữ như bản trước. "adverb" dùng cho phần "Bạn đã kể".
export const M02_SCALE: { value: 0 | 1 | 2 | 3 | 4; label: string; adverb: string }[] = [
  { value: 0, label: "Không bao giờ", adverb: "hầu như không" },
  { value: 1, label: "Hiếm khi", adverb: "hiếm khi" },
  { value: 2, label: "Thỉnh thoảng", adverb: "thỉnh thoảng" },
  { value: 3, label: "Thường xuyên", adverb: "thường" },
  { value: 4, label: "Gần như luôn luôn", adverb: "gần như luôn" },
];

export const M02_NULL_OPTIONS: { reason: M02SkipReason; label: string }[] = [
  { reason: "not_encountered", label: "Chưa gặp tình huống này / không nhớ" },
  { reason: "skipped", label: "Bỏ qua câu này" },
];

export interface M02Response {
  itemId: string;
  value: M02Value;
  skipReason?: M02SkipReason; // chỉ có khi value === null
}

export interface M02Result {
  moduleId: typeof M02_ID;
  version: string;
  sessionId: string;
  startedAt: string;
  completedAt: string;
  entryContext: "web" | "universe";
  responses: M02Response[];
}

export function isValidValue(v: unknown): v is M02Value {
  return v === null || v === 0 || v === 1 || v === 2 || v === 3 || v === 4;
}

/** Kiểm tra bản ghi đọc từ bộ nhớ trình duyệt: đủ 15 ID (hoặc 12 ID của bản trước 29/12) đúng thứ tự, đúng version, giá trị hợp lệ. */
export function validateResult(raw: unknown): raw is M02Result {
  if (!raw || typeof raw !== "object") return false;
  const r = raw as Partial<M02Result>;
  if (r.moduleId !== M02_ID || r.version !== M02_VERSION) return false;
  if (typeof r.sessionId !== "string" || typeof r.completedAt !== "string") return false;
  if (!Array.isArray(r.responses) || !isKnownLength(r.responses.length)) return false;
  return r.responses.every((resp, i) => {
    if (!resp || resp.itemId !== M02_ITEMS[i].id || !isValidValue(resp.value)) return false;
    if (resp.value !== null && resp.skipReason !== undefined) return false;
    return true;
  });
}

// ─── Chấm điểm (Hằng duyệt 14/12) ───────────────────────────────────────────
// Mỗi chiều = trung bình các câu đã trả lời, cần ít nhất 2 trên 3 câu.
// Mức: dưới 1,5 "ít khi"; từ 1,5 đến 2,5 "lúc có lúc không"; trên 2,5 "thường".
// Gọi tên: so tổng điểm phía Thấy và phía Giữ nhịp (6 câu mỗi phía). Hơn từ 2 điểm thì gọi theo phía đó,
// nếu không thì gọi theo mức chung (trung bình 12 câu).
// Khi có câu bỏ qua, tổng mỗi phía quy về 6 câu (trung bình × 6) để hai phía so được với nhau.

export type M02Level = "it-khi" | "luc-co-luc-khong" | "thuong";
export const M02_LEVEL_TEXT: Record<M02Level, string> = {
  "it-khi": "ít khi",
  "luc-co-luc-khong": "lúc có lúc không",
  thuong: "thường",
};
export const M02_MIN_PER_DIMENSION = 2;
/** Chỉ gọi tên một phía khi hai phía (thang 0–24) chênh từ 4 điểm và phía yếu dưới 75% (chị Hằng duyệt 15/12). */
export const M02_SIDE_GAP = 4;
export const M02_WEAK_SIDE_MAX_PERCENT = 75;

export type M02ProfileKey = "thay-may-tu-xa" | "thay-mua-chua-kip-che" | "di-trong-suong" | "troi-dang-doi" | "mua-den-bat-chot";

export function levelOf(mean: number): M02Level {
  if (mean < 1.5) return "it-khi";
  if (mean <= 2.5) return "luc-co-luc-khong";
  return "thuong";
}

function valuesOf(responses: M02Response[], dims: M02Item["dimension"][]): number[] {
  const ids = new Set(M02_ITEMS.filter((i) => dims.includes(i.dimension)).map((i) => i.id));
  return responses.filter((r) => ids.has(r.itemId) && r.value !== null).map((r) => r.value as number);
}
const mean = (vals: number[]) => vals.reduce((a, b) => a + b, 0) / vals.length;

export interface M02DimensionResult {
  key: M02Dimension;
  label: string;
  answered: number;
  /** null khi trả lời chưa đủ 2 trên 3 câu. */
  mean: number | null;
  /** Độ dài thanh = trung bình / 4 × 100, làm tròn. Chỉ để vẽ, không hiện số (29/12). */
  percent: number | null;
  level: M02Level | null;
}

export interface M02Outcome {
  dimensions: M02DimensionResult[];
  /** false khi có chiều chưa đủ câu trả lời: khi đó không gọi tên kết quả. */
  enough: boolean;
  profile: M02ProfileKey | null;
  /** Gọi tên theo phía nào hay theo mức chung. */
  basis: "thay" | "giu-nhip" | "muc-chung" | null;
  overallLevel: M02Level | null;
  /** Chọn cùng một mức cho 11 hoặc 12 câu của bốn phần. */
  sameLevelEverywhere: boolean;
}

export interface M02AroundResult {
  /** Vị trí trên thanh, 0–100. Chỉ để vẽ, không hiện số. null khi trả lời chưa đủ 2 trên 3 câu. */
  percent: number | null;
  level: M02Level | null;
  /** Phần này thấp (trung bình dưới 1,5, cùng ngưỡng "ít khi" của bốn phần): thêm một việc nhỏ. */
  low: boolean;
}

/** Phần "Với người xung quanh", tính riêng. null = kết quả 12 câu cũ, chưa có phần này. */
export function computeAround(responses: M02Response[]): M02AroundResult | null {
  if (!responses.some((r) => M02_AROUND_ITEMS.some((i) => i.id === r.itemId))) return null;
  const vals = valuesOf(responses, [M02_AROUND_KEY]);
  if (vals.length < M02_MIN_PER_DIMENSION) return { percent: null, level: null, low: false };
  const m = mean(vals);
  const level = levelOf(m);
  return { percent: Math.round((m / 4) * 100), level, low: level === "it-khi" };
}

export function computeOutcome(responses: M02Response[]): M02Outcome {
  const dimensions: M02DimensionResult[] = M02_DIMENSIONS.map((d) => {
    const vals = valuesOf(responses, [d.key]);
    const m = vals.length >= M02_MIN_PER_DIMENSION ? mean(vals) : null;
    return { key: d.key, label: d.label, answered: vals.length, mean: m, percent: m === null ? null : Math.round((m / 4) * 100), level: m === null ? null : levelOf(m) };
  });
  // Chỉ 12 câu của bốn phần: 3 câu "Với người xung quanh" không ảnh hưởng tới tên kết quả.
  const answeredVals = valuesOf(responses, M02_DIMENSIONS.map((d) => d.key));
  const counts = [0, 0, 0, 0, 0];
  answeredVals.forEach((v) => counts[v]++);
  const sameLevelEverywhere = Math.max(...counts) >= 11;
  const enough = dimensions.every((d) => d.mean !== null);
  if (!enough) return { dimensions, enough, profile: null, basis: null, overallLevel: null, sameLevelEverywhere };

  const thay = mean(valuesOf(responses, M02_SIDES.thay)) * 6;
  const giu = mean(valuesOf(responses, M02_SIDES.giuNhip)) * 6;
  const EPS = 1e-9;
  const overallLevel = levelOf(mean(answeredVals));
  const yeu = (x: number) => (x / 24) * 100 < M02_WEAK_SIDE_MAX_PERCENT - EPS;
  if (thay - giu >= M02_SIDE_GAP - EPS && yeu(giu)) return { dimensions, enough, profile: "thay-mua-chua-kip-che", basis: "thay", overallLevel, sameLevelEverywhere };
  if (giu - thay >= M02_SIDE_GAP - EPS && yeu(thay)) return { dimensions, enough, profile: "di-trong-suong", basis: "giu-nhip", overallLevel, sameLevelEverywhere };
  const profile: M02ProfileKey = overallLevel === "thuong" ? "thay-may-tu-xa" : overallLevel === "it-khi" ? "mua-den-bat-chot" : "troi-dang-doi";
  return { dimensions, enough, profile, basis: "muc-chung", overallLevel, sameLevelEverywhere };
}

/**
 * Tên kết quả sát bên: đổi MỘT câu đúng một mức là ra tên khác (chị Hằng duyệt 29/12).
 * Có nhiều tên thì lấy tên gặp nhiều nhất. null = không có tên nào sát bên.
 */
export function tenSatBen(responses: M02Response[]): M02ProfileKey | null {
  const goc = computeOutcome(responses).profile;
  if (!goc) return null;
  const dem = new Map<M02ProfileKey, number>();
  responses.forEach((r, i) => {
    if (r.value === null) return;
    for (const v of [r.value - 1, r.value + 1]) {
      if (v < 0 || v > 4) continue;
      const thu = responses.map((x, j) => (j === i ? { ...x, value: v as 0 | 1 | 2 | 3 | 4 } : x));
      const k = computeOutcome(thu).profile;
      if (k && k !== goc) dem.set(k, (dem.get(k) ?? 0) + 1);
    }
  });
  let chon: M02ProfileKey | null = null;
  for (const [k, n] of dem) if (chon === null || n > dem.get(chon)!) chon = k;
  return chon;
}

// ─── "Bạn đã kể": 3 câu trích từ câu trả lời ────────────────────────────────

export function toldSentence(item: M02CoreItem, value: 0 | 1 | 2 | 3 | 4): string {
  const adverb = M02_SCALE[value].adverb;
  return item.when ? `${item.when}, bạn ${adverb} ${item.predicate}.` : `Bạn ${adverb} ${item.predicate}.`;
}

/**
 * Chọn 3 câu: câu bạn chọn mức cao nhất, câu chọn mức thấp nhất, và một câu rõ nét ở chiều còn lại.
 * Hòa thì lấy câu đứng trước. Trả về theo thứ tự câu hỏi.
 */
export function pickTold(responses: M02Response[]): { itemId: string; text: string }[] {
  const answered = M02_CORE_ITEMS.map((item, order) => {
    const r = responses.find((x) => x.itemId === item.id);
    return r && r.value !== null ? { item, order, value: r.value } : null;
  }).filter(Boolean) as { item: M02CoreItem; order: number; value: 0 | 1 | 2 | 3 | 4 }[];
  if (!answered.length) return [];
  const picked: typeof answered = [];
  const byHigh = [...answered].sort((a, b) => b.value - a.value || a.order - b.order);
  picked.push(byHigh[0]);
  const byLow = [...answered].sort((a, b) => a.value - b.value || a.order - b.order);
  const low = byLow.find((x) => !picked.includes(x) && x.value < picked[0].value && x.item.dimension !== picked[0].item.dimension)
    ?? byLow.find((x) => !picked.includes(x) && x.value < picked[0].value)
    ?? byHigh.find((x) => !picked.includes(x) && x.item.dimension !== picked[0].item.dimension);
  if (low) picked.push(low);
  const used = new Set(picked.map((p) => p.item.dimension));
  const rest = answered.filter((x) => !picked.includes(x)).sort((a, b) => Math.abs(b.value - 2) - Math.abs(a.value - 2) || a.order - b.order);
  const third = rest.find((x) => !used.has(x.item.dimension)) ?? rest[0];
  if (third) picked.push(third);
  return picked.sort((a, b) => a.order - b.order).map((p) => ({ itemId: p.item.id, text: toldSentence(p.item, p.value) }));
}

// ─── Mã câu trả lời cho link kết quả (?r=) ─────────────────────────────────

export function encodeResponses(responses: M02Response[]): string {
  const items = responses.length === M02_CORE_ITEMS.length ? M02_CORE_ITEMS : M02_ITEMS;
  return items.map((item) => {
    const r = responses.find((x) => x.itemId === item.id);
    return r && r.value !== null ? String(r.value) : "x";
  }).join("");
}

export function decodeResponses(code: unknown): M02Response[] | null {
  if (typeof code !== "string" || !/^[0-4x]+$/.test(code) || !isKnownLength(code.length)) return null;
  return M02_ITEMS.slice(0, code.length).map((item, i) =>
    code[i] === "x" ? { itemId: item.id, value: null, skipReason: "skipped" as const } : { itemId: item.id, value: Number(code[i]) as 0 | 1 | 2 | 3 | 4 },
  );
}
