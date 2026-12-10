// M03 — Nhịp cơ thể (đảo Thân). Nguồn: MASTER SPEC V1.0, mục 7 (V0.2, bản thử nghiệm, chưa kiểm định).
// Tự quan sát 7 ngày gần nhất. Không chẩn đoán, không điểm sức khỏe, không tổng, trung bình,
// phần trăm hay ngưỡng khỏe/yếu, không đảo điểm. Không import gì để web và test Node dùng chung.

export const M03_ID = "M03";
export const M03_VERSION = "0.2";

export type M03Dimension = "nghi-ngoi" | "suc-luc" | "lang-nghe" | "dap-ung";
export type M03Value = 0 | 1 | 2 | 3 | 4 | null;
export type M03SkipReason = "not_encountered" | "skipped";

// Hai lớp độc lập theo spec: trạng thái cảm nhận (N, S) và cách tương tác với cơ thể (L, D).
export const M03_LAYERS: { label: string; dimensions: M03Dimension[] }[] = [
  { label: "Trạng thái bạn cảm nhận", dimensions: ["nghi-ngoi", "suc-luc"] },
  { label: "Cách bạn tương tác với cơ thể", dimensions: ["lang-nghe", "dap-ung"] },
];

export const M03_DIMENSIONS: { key: M03Dimension; label: string }[] = [
  { key: "nghi-ngoi", label: "Nghỉ ngơi" },
  { key: "suc-luc", label: "Sức lực" },
  { key: "lang-nghe", label: "Lắng nghe" },
  { key: "dap-ung", label: "Đáp ứng" },
];

export interface M03Item {
  id: string;
  dimension: M03Dimension;
  text: string;
  // Câu nhận xét; {f} là trạng từ tần suất. Giữ đúng nghĩa câu gốc, không thêm suy luận.
  observation: string;
}

// Thứ tự hiển thị đúng "UI order" của spec. ID ổn định.
export const M03_ITEMS: M03Item[] = [
  { id: "N01", dimension: "nghi-ngoi", text: "Sau khi thức dậy, tôi cảm thấy mình đã được nghỉ ngơi.", observation: "Bạn cho biết {f} cảm thấy đã được nghỉ ngơi sau khi thức dậy." },
  { id: "L01", dimension: "lang-nghe", text: "Tôi nhận ra khi cơ thể bắt đầu căng mỏi.", observation: "Bạn cho biết {f} nhận ra khi cơ thể bắt đầu căng mỏi." },
  { id: "S01", dimension: "suc-luc", text: "Tôi cảm thấy cơ thể mệt mỏi trong ngày.", observation: "Bạn cho biết {f} cảm thấy cơ thể mệt mỏi trong ngày." },
  { id: "D01", dimension: "dap-ung", text: "Khi nhận ra mình cần nghỉ, tôi tìm cách nghỉ nếu hoàn cảnh cho phép.", observation: "Khi nhận ra mình cần nghỉ, bạn cho biết {f} tìm cách nghỉ nếu hoàn cảnh cho phép." },
  { id: "N02", dimension: "nghi-ngoi", text: "Tôi khó đi vào giấc ngủ khi muốn ngủ.", observation: "Bạn cho biết {f} khó đi vào giấc ngủ khi muốn ngủ." },
  { id: "S02", dimension: "suc-luc", text: "Cảm giác mệt khiến tôi khó thực hiện những việc thường ngày.", observation: "Bạn cho biết mệt mỏi {f} ảnh hưởng đến những việc thường ngày." },
  { id: "L02", dimension: "lang-nghe", text: "Tôi nhận ra khi cơ thể bắt đầu cần nghỉ ngơi.", observation: "Bạn cho biết {f} nhận ra khi cơ thể bắt đầu cần nghỉ ngơi." },
  { id: "D02", dimension: "dap-ung", text: "Khi nhận thấy mình khát, tôi tìm cách uống nước nếu có điều kiện.", observation: "Khi nhận thấy mình khát, bạn cho biết {f} tìm cách uống nước nếu có điều kiện." },
  { id: "N03", dimension: "nghi-ngoi", text: "Giấc ngủ của tôi bị gián đoạn ngoài ý muốn.", observation: "Bạn cho biết giấc ngủ {f} bị gián đoạn ngoài ý muốn." },
  { id: "S03", dimension: "suc-luc", text: "Tôi cảm thấy có đủ sức cho những việc mình muốn làm.", observation: "Bạn cho biết {f} cảm thấy có đủ sức cho những việc mình muốn làm." },
  { id: "L03", dimension: "lang-nghe", text: "Tôi nhận ra cảm giác khát trước khi trở nên rất rõ.", observation: "Bạn cho biết {f} nhận ra cảm giác khát trước khi nó trở nên rất rõ." },
  { id: "D03", dimension: "dap-ung", text: "Khi một tư thế khiến cơ thể khó chịu, tôi điều chỉnh tư thế nếu có thể.", observation: "Khi một tư thế khiến cơ thể khó chịu, bạn cho biết {f} điều chỉnh tư thế nếu có thể." },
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

export const M03_HEALTH_NOTE =
  "Đây không phải đánh giá sức khỏe. Nếu tình trạng ngủ, mệt hay khó chịu của cơ thể kéo dài, khiến bạn lo lắng hoặc ảnh hưởng nhiều đến cuộc sống, hãy trao đổi với nhân viên y tế.";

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

export function observationFor(item: M03Item, value: M03Value): string {
  if (value === null) return "Chưa có thông tin về mục này.";
  const scale = M03_SCALE.find((s) => s.value === value);
  if (!scale) return "Chưa có thông tin về mục này.";
  return item.observation.replace("{f}", scale.adverb);
}

export interface M03DimensionView {
  key: M03Dimension;
  label: string;
  observations: { itemId: string; text: string; hasData: boolean }[];
  enough: boolean;
}

// Nhóm nhận xét theo 4 chiều, giữ thứ tự câu trong chiều theo ID. Không điểm gộp, không chọn lọc.
export function buildDimensionViews(responses: M03Response[]): M03DimensionView[] {
  const byId = new Map(responses.map((r) => [r.itemId, r.value] as const));
  return M03_DIMENSIONS.map((d) => {
    const items = M03_ITEMS.filter((i) => i.dimension === d.key).sort((a, b) => a.id.localeCompare(b.id));
    const observations = items.map((item) => {
      const value = byId.has(item.id) ? (byId.get(item.id) as M03Value) : null;
      return { itemId: item.id, text: observationFor(item, value), hasData: value !== null };
    });
    return { key: d.key, label: d.label, observations, enough: observations.some((o) => o.hasData) };
  });
}

export function hasAnyData(responses: M03Response[]): boolean {
  return responses.some((r) => r.value !== null);
}

// ─── Kết quả theo khuôn Bản đồ nội tâm 20 câu (Hanna duyệt hướng này 10/12/2026) ───
// Ghi đè quy tắc "không điểm, không gộp" của spec V1.0 cho M03, theo quyết định của Hanna.
// Điểm chỉ so người làm với chính họ: mỗi chiều = trung bình các câu đã trả lời (0–4),
// câu nói theo chiều ngược (khó ngủ, ngủ gián đoạn, mệt) được đảo để 4 luôn là phía dễ chịu.
// Quy về 0–100 để vẽ thanh giống bài 20 câu. Không phải điểm sức khỏe, không so với ai.

export const M03_REVERSED = new Set(["N02", "N03", "S01", "S02"]);
// Ngưỡng ở giữa thang (2 = "Thỉnh thoảng"). Chỉ dùng để chọn hồ sơ, không hiển thị như "đạt/không đạt".
export const M03_MIDPOINT = 2;

export type M03ProfileKey = "nhip-deu" | "can-them-dau" | "quan-tinh" | "tin-hieu-chim";

export interface M03Scores {
  dimensions: Record<M03Dimension, number | null>; // 0–100, null khi cả chiều không có dữ liệu
  state: number | null; // trung bình 0–4 của Nghỉ ngơi + Sức lực
  interaction: number | null; // trung bình 0–4 của Lắng nghe + Đáp ứng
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

// Hồ sơ = lớp trạng thái (đủ sức / đang cạn) × lớp tương tác (lắng nghe nhiều / ít). null khi thiếu một lớp.
export function profileFor(scores: M03Scores): M03ProfileKey | null {
  if (scores.state === null || scores.interaction === null) return null;
  const rested = scores.state >= M03_MIDPOINT;
  const listening = scores.interaction >= M03_MIDPOINT;
  if (rested && listening) return "nhip-deu";
  if (!rested && listening) return "can-them-dau";
  if (rested && !listening) return "quan-tinh";
  return "tin-hieu-chim";
}

// Chiều rõ nhất và chiều cần để ý nhất (cao nhất / thấp nhất trong 4 chiều của chính người làm).
export function highlights(scores: M03Scores): { strongest: M03Dimension | null; watch: M03Dimension | null } {
  const entries = M03_DIMENSIONS.map((d) => [d.key, scores.dimensions[d.key]] as const).filter(([, v]) => v !== null) as [M03Dimension, number][];
  if (entries.length < 2) return { strongest: null, watch: null };
  const sorted = [...entries].sort((a, b) => b[1] - a[1]);
  if (sorted[0][1] === sorted[sorted.length - 1][1]) return { strongest: null, watch: null };
  return { strongest: sorted[0][0], watch: sorted[sorted.length - 1][0] };
}

// Mã hóa câu trả lời thành chuỗi 12 ký tự (0–4, "x" = null) để gắn vào link mở lại kết quả.
// Link không chứa email hay tên.
export function encodeResponses(responses: M03Response[]): string {
  return M03_ITEMS.map((item) => {
    const r = responses.find((x) => x.itemId === item.id);
    return r && r.value !== null ? String(r.value) : "x";
  }).join("");
}

export function decodeResponses(code: unknown): M03Response[] | null {
  if (typeof code !== "string" || !/^[0-4x]{12}$/.test(code)) return null;
  return M03_ITEMS.map((item, i) => {
    const ch = code[i];
    return ch === "x" ? { itemId: item.id, value: null, skipReason: "skipped" as const } : { itemId: item.id, value: Number(ch) as 0 | 1 | 2 | 3 | 4 };
  });
}
