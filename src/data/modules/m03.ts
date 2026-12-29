// M03 — Nhịp cơ thể (đảo Thân). Bản 12 câu chị Hằng duyệt 14/12/2026 (thay bộ câu MASTER SPEC V1.0 mục 7).
// Tự quan sát 7 ngày gần nhất. Không chẩn đoán, không điểm sức khỏe. Cả 12 câu nói theo phía dễ chịu,
// nên không đảo điểm. Không import gì để web và test Node dùng chung.

export const M03_ID = "M03";
// Đổi số phiên bản khi đổi bộ câu: kết quả và bản nháp lưu trên máy từ bộ câu cũ không bị đọc nhầm.
export const M03_VERSION = "0.3";

export type M03Dimension = "nghi-ngoi" | "suc-luc" | "lang-nghe" | "dap-ung";
export type M03Value = 0 | 1 | 2 | 3 | 4 | null;
export type M03SkipReason = "not_encountered" | "skipped";

// Hai lớp độc lập: trạng thái cảm nhận (N, S) và cách tương tác với cơ thể (L, D).
export const M03_LAYERS: { label: string; dimensions: M03Dimension[] }[] = [
  { label: "Trạng thái bạn cảm nhận", dimensions: ["nghi-ngoi", "suc-luc"] },
  { label: "Cách bạn tương tác với cơ thể", dimensions: ["lang-nghe", "dap-ung"] },
];

export const M03_DIMENSIONS: { key: M03Dimension; label: string }[] = [
  { key: "nghi-ngoi", label: "Nghỉ ngơi" },
  { key: "suc-luc", label: "Sức lực" },
  { key: "lang-nghe", label: "Lắng nghe" },
  { key: "dap-ung", label: "Chăm sóc" }, // mã giữ "dap-ung"; chữ hiển thị đổi 15/12
];

export interface M03Item {
  id: string;
  dimension: M03Dimension;
  text: string;
}

// Câu chữ nguyên văn chị Hằng duyệt 14/12. Thứ tự hiện xen kẽ 4 chiều như bản cũ. ID ổn định.
export const M03_ITEMS: M03Item[] = [
  { id: "N01", dimension: "nghi-ngoi", text: "Sáng thức dậy, mình thấy người nhẹ nhõm, như đã được nghỉ đủ." },
  { id: "L01", dimension: "lang-nghe", text: "Khi ngồi lâu, mình nhận ra vai gáy hay lưng bắt đầu mỏi." },
  { id: "S01", dimension: "suc-luc", text: "Buổi chiều, mình vẫn còn sức cho những việc cần làm." },
  { id: "D01", dimension: "dap-ung", text: "Khi thấy mỏi vì ngồi lâu, mình đứng dậy vươn vai hay đi lại vài bước." },
  { id: "N02", dimension: "nghi-ngoi", text: "Khi lên giường, mình ngủ được mà không trằn trọc lâu." },
  { id: "S02", dimension: "suc-luc", text: "Cuối ngày, mình vẫn còn sức cho một việc mình thích, như đọc vài trang sách hay đi dạo." },
  { id: "L02", dimension: "lang-nghe", text: "Khi đang lo hay vội, mình nhận ra cơ thể đang căng, như hàm nghiến hay vai nhô lên." },
  { id: "D02", dimension: "dap-ung", text: "Khi thấy mệt, mình cho mình nghỉ một lúc nếu hoàn cảnh cho phép." },
  { id: "N03", dimension: "nghi-ngoi", text: "Mình ngủ một mạch tới sáng, hoặc nếu thức giấc thì ngủ lại được." },
  { id: "S03", dimension: "suc-luc", text: "Mình làm việc thường ngày mà không thấy người nặng nề." },
  { id: "L03", dimension: "lang-nghe", text: "Khi căng thẳng, mình nhận ra hơi thở đang gấp hơn bình thường." },
  { id: "D03", dimension: "dap-ung", text: "Khi đã khuya mà vẫn đang xem điện thoại, mình đặt máy xuống để đi ngủ." },
];

export const M03_INSTRUCTION =
  "Trong 7 ngày vừa qua, điều sau xảy ra thường xuyên thế nào? Với câu có hoàn cảnh cụ thể, hãy trả lời theo những lần bạn gặp hoàn cảnh đó. Không có đáp án đúng hay sai.";

export const M03_SCALE: { value: 0 | 1 | 2 | 3 | 4; label: string; adverb: string }[] = [
  { value: 0, label: "Không bao giờ", adverb: "không bao giờ" },
  { value: 1, label: "Hiếm khi", adverb: "hiếm khi" },
  { value: 2, label: "Thỉnh thoảng", adverb: "thỉnh thoảng" },
  { value: 3, label: "Thường xuyên", adverb: "thường" },
  { value: 4, label: "Gần như luôn luôn", adverb: "gần như luôn" },
];

export const M03_NULL_OPTIONS: { reason: M03SkipReason; label: string }[] = [
  { reason: "not_encountered", label: "Chưa gặp / không nhớ" },
  { reason: "skipped", label: "Bỏ qua câu này" },
];

// Câu sức khỏe duy nhất trên trang kết quả (chị Hằng duyệt 15/12: gộp các câu "không phải…" lại một câu).
export const M03_HEALTH_NOTE =
  "Đây không phải đánh giá sức khỏe. Nếu tình trạng ngủ, mệt hay khó chịu kéo dài, hãy trao đổi với nhân viên y tế.";

export interface M03Response {
  itemId: string;
  value: M03Value;
  skipReason?: M03SkipReason;
}

export interface M03Result {
  moduleId: typeof M03_ID;
  version: string;
  sessionId: string;
  startedAt: string;
  completedAt: string;
  entryContext: "web" | "universe";
  responses: M03Response[];
}

export function isValidValue(v: unknown): v is M03Value {
  return v === null || v === 0 || v === 1 || v === 2 || v === 3 || v === 4;
}

export function validateResult(raw: unknown): raw is M03Result {
  if (!raw || typeof raw !== "object") return false;
  const r = raw as Partial<M03Result>;
  if (r.moduleId !== M03_ID || r.version !== M03_VERSION) return false;
  if (typeof r.sessionId !== "string" || typeof r.completedAt !== "string") return false;
  if (!Array.isArray(r.responses) || r.responses.length !== M03_ITEMS.length) return false;
  return r.responses.every((resp, i) => {
    if (!resp || resp.itemId !== M03_ITEMS[i].id || !isValidValue(resp.value)) return false;
    if (resp.value !== null && resp.skipReason !== undefined) return false;
    return true;
  });
}

export function hasAnyData(responses: M03Response[]): boolean {
  return responses.some((r) => r.value !== null);
}

// ─── Kết quả theo khuôn Bản đồ nội tâm 20 câu (Hanna duyệt hướng này 10/12/2026) ───
// Ghi đè quy tắc "không điểm, không gộp" của spec V1.0 cho M03, theo quyết định của Hanna.
// Điểm chỉ so người làm với chính họ: mỗi chiều = trung bình các câu đã trả lời (0–4).
// Bản 12 câu 14/12: mọi câu nói theo phía dễ chịu nên không câu nào bị đảo, 4 luôn là phía dễ chịu.
// Quy về 0–100 để vẽ thanh giống bài 20 câu. Không phải điểm sức khỏe, không so với ai.

export const M03_REVERSED = new Set<string>();
// Ngưỡng ở giữa thang (2 = "Thỉnh thoảng"). Chỉ dùng để chọn hồ sơ, không hiển thị như "đạt/không đạt".
export const M03_MIDPOINT = 2;

export type M03ProfileKey = "nhip-deu" | "can-them-dau" | "quan-tinh" | "tin-hieu-chim" | "lung-chung";

export interface M03Scores {
  dimensions: Record<M03Dimension, number | null>; // 0–100, null khi cả chiều không có dữ liệu
  state: number | null; // trung bình 0–4 của Nghỉ ngơi + Sức lực
  interaction: number | null; // trung bình 0–4 của Lắng nghe + Chăm sóc (mã dap-ung)
}

function oriented(itemId: string, v: number): number {
  return M03_REVERSED.has(itemId) ? 4 - v : v;
}

function meanOf(responses: M03Response[], ids: Set<string>): number | null {
  const vals = responses.filter((r) => ids.has(r.itemId) && r.value !== null).map((r) => oriented(r.itemId, r.value as number));
  if (vals.length === 0) return null;
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

export function computeScores(responses: M03Response[]): M03Scores {
  const dims = {} as Record<M03Dimension, number | null>;
  for (const d of M03_DIMENSIONS) {
    const m = meanOf(responses, new Set(M03_ITEMS.filter((i) => i.dimension === d.key).map((i) => i.id)));
    dims[d.key] = m === null ? null : Math.round((m / 4) * 100);
  }
  const ids = (ds: M03Dimension[]) => new Set(M03_ITEMS.filter((i) => ds.includes(i.dimension)).map((i) => i.id));
  return {
    dimensions: dims,
    state: meanOf(responses, ids(["nghi-ngoi", "suc-luc"])),
    interaction: meanOf(responses, ids(["lang-nghe", "dap-ung"])),
  };
}

// Hồ sơ = lớp trạng thái (đủ sức / đang cạn) × lớp tương tác (lắng nghe nhiều / ít). null khi thiếu dữ liệu.
// 15/12 (chị Hằng duyệt): một lớp chỉ tính là "đủ sức"/"lắng nghe" khi trung bình trên 2,5 (chọn "Thỉnh thoảng"
// cả 12 câu không còn ra Nhịp đều), và mỗi chiều cần ít nhất 2 trên 3 câu đã trả lời mới gọi tên.
export const M03_THRESHOLD = 2.5;
export const M03_MID_LOW = 1.5;
export const M03_MIN_PER_DIMENSION = 2;
export function answeredPerDimension(responses: M03Response[]): Record<M03Dimension, number> {
  const out = {} as Record<M03Dimension, number>;
  for (const d of M03_DIMENSIONS) out[d.key] = M03_ITEMS.filter((i) => i.dimension === d.key && responses.find((r) => r.itemId === i.id)?.value != null).length;
  return out;
}
export function profileFor(scores: M03Scores, responses: M03Response[]): M03ProfileKey | null {
  if (scores.state === null || scores.interaction === null) return null;
  if (Object.values(answeredPerDimension(responses)).some((n) => n < M03_MIN_PER_DIMENSION)) return null;
  // 29/12 (chị Hằng duyệt): cả hai lớp đều quanh mức "Thỉnh thoảng" thì chưa nói cơ thể đang mệt hay đang khỏe.
  const oGiua = (v: number) => v >= M03_MID_LOW && v <= M03_THRESHOLD;
  if (oGiua(scores.state) && oGiua(scores.interaction)) return "lung-chung";
  const rested = scores.state > M03_THRESHOLD;
  const listening = scores.interaction > M03_THRESHOLD;
  if (rested && listening) return "nhip-deu";
  if (!rested && listening) return "can-them-dau";
  if (rested && !listening) return "quan-tinh";
  return "tin-hieu-chim";
}

/**
 * Tên kết quả sát bên: đổi MỘT câu đúng một mức là ra tên khác (chị Hằng duyệt 29/12).
 * Có nhiều tên thì lấy tên gặp nhiều nhất. null = không có tên nào sát bên.
 */
export function tenSatBen(responses: M03Response[]): M03ProfileKey | null {
  const goc = profileFor(computeScores(responses), responses);
  if (!goc) return null;
  const dem = new Map<M03ProfileKey, number>();
  responses.forEach((r, i) => {
    if (r.value === null) return;
    for (const v of [r.value - 1, r.value + 1]) {
      if (v < 0 || v > 4) continue;
      const thu = responses.map((x, j) => (j === i ? { ...x, value: v as 0 | 1 | 2 | 3 | 4 } : x));
      const k = profileFor(computeScores(thu), thu);
      if (k && k !== goc) dem.set(k, (dem.get(k) ?? 0) + 1);
    }
  });
  let chon: M03ProfileKey | null = null;
  for (const [k, n] of dem) if (chon === null || n > dem.get(chon)!) chon = k;
  return chon;
}

// Chiều rõ nhất và chiều cần để ý nhất (cao nhất / thấp nhất trong 4 chiều của chính người làm).
export function highlights(scores: M03Scores): { strongest: M03Dimension | null; watch: M03Dimension | null } {
  const entries = M03_DIMENSIONS.map((d) => [d.key, scores.dimensions[d.key]] as const).filter(([, v]) => v !== null) as [M03Dimension, number][];
  if (entries.length < 2) return { strongest: null, watch: null };
  const sorted = [...entries].sort((a, b) => b[1] - a[1]);
  if (sorted[0][1] === sorted[sorted.length - 1][1]) return { strongest: null, watch: null };
  return { strongest: sorted[0][0], watch: sorted[sorted.length - 1][0] };
}

// Mã hóa câu trả lời để gắn vào link mở lại kết quả: chữ "b" (bộ câu 14/12) + 12 ký tự (0–4, "x" = null).
// Link của bộ câu cũ (12 ký tự, không có "b") không mở được, để không đọc nhầm sang câu mới.
// Link không chứa email hay tên.
export const M03_CODE_PREFIX = "b";
export function encodeResponses(responses: M03Response[]): string {
  return M03_CODE_PREFIX + M03_ITEMS.map((item) => {
    const r = responses.find((x) => x.itemId === item.id);
    return r && r.value !== null ? String(r.value) : "x";
  }).join("");
}

export function decodeResponses(code: unknown): M03Response[] | null {
  if (typeof code !== "string" || !/^b[0-4x]{12}$/.test(code)) return null;
  return M03_ITEMS.map((item, i) => {
    const ch = code[i + 1];
    return ch === "x" ? { itemId: item.id, value: null, skipReason: "skipped" as const } : { itemId: item.id, value: Number(ch) as 0 | 1 | 2 | 3 | 4 };
  });
}
