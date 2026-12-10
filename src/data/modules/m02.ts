// M02 — Thời tiết cảm xúc (đảo Tâm). Nguồn: MASTER SPEC V1.0, mục 6 (nội dung V0.2 thử nghiệm).
// Tệp này không import gì để cả web lẫn bài kiểm thử Node dùng chung một nguồn.
// Không có điểm tổng, phần trăm, ngưỡng cao/thấp hay phân loại người dùng.

export const M02_ID = "M02";
export const M02_VERSION = "0.2";

export type M02Dimension = "nhan-dien" | "chap-nhan" | "phan-ung" | "dieu-chinh";
export type M02Value = 0 | 1 | 2 | 3 | 4 | null;
export type M02SkipReason = "not_encountered" | "skipped";

export const M02_DIMENSIONS: { key: M02Dimension; label: string }[] = [
  { key: "nhan-dien", label: "Nhận diện" },
  { key: "chap-nhan", label: "Chấp nhận" },
  { key: "phan-ung", label: "Phản ứng" },
  { key: "dieu-chinh", label: "Điều chỉnh" },
];

export interface M02Item {
  id: string;
  dimension: M02Dimension;
  text: string;
  // Câu nhận xét: "[when], bạn cho biết [tần suất] [vị ngữ]." (không có when: "Bạn cho biết …").
  // Giữ đúng nghĩa câu gốc, không thêm suy luận.
  when?: string;
  predicate: string;
}

// Thứ tự hiển thị đúng mục 6 của spec. ID ổn định.
export const M02_ITEMS: M02Item[] = [
  { id: "N01", dimension: "nhan-dien", text: "Tôi nhận ra cảm xúc của mình ngay khi nó bắt đầu thay đổi.", predicate: "nhận ra cảm xúc của mình ngay khi nó bắt đầu thay đổi" },
  { id: "P01", dimension: "phan-ung", text: "Khi tức giận, tôi nói hoặc làm điều gì đó trước khi cân nhắc mình muốn phản ứng thế nào.", when: "Khi tức giận", predicate: "nói hoặc làm điều gì đó trước khi cân nhắc mình muốn phản ứng thế nào" },
  { id: "C01", dimension: "chap-nhan", text: "Khi buồn, tôi tự trách mình vì đã cảm thấy buồn.", when: "Khi buồn", predicate: "tự trách mình vì đã cảm thấy buồn" },
  { id: "D01", dimension: "dieu-chinh", text: "Khi cần xử lý một cảm xúc khó chịu, tôi cân nhắc nhiều cách khác nhau.", when: "Khi cần xử lý một cảm xúc khó chịu", predicate: "cân nhắc nhiều cách khác nhau" },
  { id: "N02", dimension: "nhan-dien", text: "Khi thấy khó chịu, tôi gọi tên được cảm xúc mình đang trải qua.", predicate: "gọi tên được cảm xúc khó chịu của mình" },
  { id: "C02", dimension: "chap-nhan", text: "Khi một cảm xúc khó chịu xuất hiện, tôi cho phép mình cảm nhận nó mà không vội tìm cách gạt đi.", when: "Khi một cảm xúc khó chịu xuất hiện", predicate: "cho phép mình cảm nhận nó mà không vội tìm cách gạt đi" },
  { id: "P02", dimension: "phan-ung", text: "Khi đang buồn, tôi vẫn có thể làm việc cần thiết nếu hoàn cảnh đòi hỏi.", when: "Khi đang buồn", predicate: "vẫn làm được việc cần thiết nếu hoàn cảnh đòi hỏi" },
  { id: "D02", dimension: "dieu-chinh", text: "Sau khi thử một cách xử lý cảm xúc, tôi để ý xem cách đó có giúp mình trong hoàn cảnh hiện tại không.", when: "Sau khi thử một cách xử lý cảm xúc", predicate: "để ý xem cách đó có giúp mình trong hoàn cảnh hiện tại không" },
  { id: "N03", dimension: "nhan-dien", text: "Khi có những cảm xúc đan xen, tôi nhận ra mình đang cảm thấy nhiều hơn một cảm xúc.", when: "Khi có những cảm xúc đan xen", predicate: "nhận ra mình đang cảm thấy nhiều hơn một cảm xúc" },
  { id: "P03", dimension: "phan-ung", text: "Khi quá hào hứng, tôi đưa ra quyết định trước khi cân nhắc hệ quả.", when: "Khi quá hào hứng", predicate: "đưa ra quyết định trước khi cân nhắc hệ quả" },
  { id: "C03", dimension: "chap-nhan", text: "Khi cảm thấy vui vì một điều mình làm được, tôi cảm thấy mình không nên vui như vậy.", when: "Khi vui vì một điều mình làm được", predicate: "cảm thấy mình không nên vui như vậy" },
  { id: "D03", dimension: "dieu-chinh", text: "Khi nhận ra cách xử lý cảm xúc quen thuộc không còn phù hợp, tôi thử một cách khác.", when: "Khi nhận ra cách xử lý cảm xúc quen thuộc không còn phù hợp", predicate: "thử một cách khác" },
];

export const M02_INSTRUCTION =
  "Trong 4 tuần gần đây, khi gặp hoàn cảnh được mô tả, điều này xảy ra với bạn thường xuyên đến mức nào? Không có đáp án đúng hay sai.";

export const M02_SCALE: { value: 0 | 1 | 2 | 3 | 4; label: string; adverb: string }[] = [
  { value: 0, label: "Không bao giờ", adverb: "không bao giờ" },
  { value: 1, label: "Hiếm khi", adverb: "hiếm khi" },
  { value: 2, label: "Thỉnh thoảng", adverb: "thỉnh thoảng" },
  { value: 3, label: "Thường xuyên", adverb: "thường" },
  { value: 4, label: "Gần như luôn luôn", adverb: "gần như luôn luôn" },
];

export const M02_NULL_OPTIONS: { reason: M02SkipReason; label: string }[] = [
  { reason: "not_encountered", label: "Chưa gặp tình huống này / không nhớ" },
  { reason: "skipped", label: "Bỏ qua câu này" },
];

// Câu hỏi phản tư cố định ở cuối kết quả. Chờ Hanna duyệt câu chữ.
export const M02_REFLECTION =
  "Trong những điều vừa đọc, có điều nào bạn muốn quan sát để ý thêm trong vài ngày tới không?";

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

export interface M02Observation {
  itemId: string;
  text: string;
  hasData: boolean;
}

export interface M02DimensionView {
  key: M02Dimension;
  label: string;
  observations: M02Observation[];
  enough: boolean; // false khi cả chiều không có dữ liệu
}

export function isValidValue(v: unknown): v is M02Value {
  return v === null || v === 0 || v === 1 || v === 2 || v === 3 || v === 4;
}

// Kiểm tra bản ghi đọc từ sessionStorage: đủ 12 ID đúng thứ tự, đúng version, giá trị hợp lệ.
export function validateResult(raw: unknown): raw is M02Result {
  if (!raw || typeof raw !== "object") return false;
  const r = raw as Partial<M02Result>;
  if (r.moduleId !== M02_ID || r.version !== M02_VERSION) return false;
  if (typeof r.sessionId !== "string" || typeof r.completedAt !== "string") return false;
  if (!Array.isArray(r.responses) || r.responses.length !== M02_ITEMS.length) return false;
  return r.responses.every((resp, i) => {
    if (!resp || resp.itemId !== M02_ITEMS[i].id || !isValidValue(resp.value)) return false;
    if (resp.value !== null && resp.skipReason !== undefined) return false;
    return true;
  });
}

export function observationFor(item: M02Item, value: M02Value): string {
  if (value === null) return "Chưa có thông tin về mục này.";
  const scale = M02_SCALE.find((s) => s.value === value);
  if (!scale) return "Chưa có thông tin về mục này.";
  const lead = item.when ? `${item.when}, bạn cho biết` : "Bạn cho biết";
  return `${lead} ${scale.adverb} ${item.predicate}.`;
}

// Nhóm nhận xét theo 4 chiều. Không điểm gộp, không chọn lọc, không đảo điểm.
export function buildDimensionViews(responses: M02Response[]): M02DimensionView[] {
  const byId = new Map(responses.map((r) => [r.itemId, r.value] as const));
  return M02_DIMENSIONS.map((d) => {
    const items = M02_ITEMS.filter((i) => i.dimension === d.key);
    const observations = items.map((item) => {
      const value = byId.has(item.id) ? (byId.get(item.id) as M02Value) : null;
      return { itemId: item.id, text: observationFor(item, value), hasData: value !== null };
    });
    return { key: d.key, label: d.label, observations, enough: observations.some((o) => o.hasData) };
  });
}

export function hasAnyData(responses: M02Response[]): boolean {
  return responses.some((r) => r.value !== null);
}

// ─── Kết quả theo khuôn bài 20 câu (Hanna duyệt 10/12/2026, ghi đè quy tắc không điểm của spec) ───
// Mỗi chiều = trung bình các câu đã trả lời (0–4), câu nói theo chiều khó khăn được đảo để 4 luôn là
// phía dễ chịu hơn, quy về 0–100. Chỉ so người làm với chính họ, không phải chẩn đoán.

export const M02_REVERSED = new Set(["P01", "P03", "C01", "C03"]);
export const M02_MIDPOINT = 2;
export type M02ProfileKey = "troi-trong" | "mua-bao-truoc" | "may-che" | "giong-chua-ten";

export interface M02Scores {
  dimensions: Record<M02Dimension, number | null>;
  seeing: number | null; // Nhận diện + Chấp nhận (0–4)
  handling: number | null; // Phản ứng + Điều chỉnh (0–4)
}

function m02Mean(responses: M02Response[], ids: Set<string>): number | null {
  const vals = responses
    .filter((r) => ids.has(r.itemId) && r.value !== null)
    .map((r) => (M02_REVERSED.has(r.itemId) ? 4 - (r.value as number) : (r.value as number)));
  return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
}

export function computeScores(responses: M02Response[]): M02Scores {
  const idsOf = (ds: M02Dimension[]) => new Set(M02_ITEMS.filter((i) => ds.includes(i.dimension)).map((i) => i.id));
  const dimensions = {} as Record<M02Dimension, number | null>;
  for (const d of M02_DIMENSIONS) {
    const m = m02Mean(responses, idsOf([d.key]));
    dimensions[d.key] = m === null ? null : Math.round((m / 4) * 100);
  }
  return { dimensions, seeing: m02Mean(responses, idsOf(["nhan-dien", "chap-nhan"])), handling: m02Mean(responses, idsOf(["phan-ung", "dieu-chinh"])) };
}

export function profileFor(s: M02Scores): M02ProfileKey | null {
  if (s.seeing === null || s.handling === null) return null;
  const see = s.seeing >= M02_MIDPOINT;
  const handle = s.handling >= M02_MIDPOINT;
  if (see && handle) return "troi-trong";
  if (see && !handle) return "mua-bao-truoc";
  if (!see && handle) return "may-che";
  return "giong-chua-ten";
}

export function highlights(s: M02Scores): { strongest: M02Dimension | null; watch: M02Dimension | null } {
  const e = M02_DIMENSIONS.map((d) => [d.key, s.dimensions[d.key]] as const).filter(([, v]) => v !== null) as [M02Dimension, number][];
  if (e.length < 2) return { strongest: null, watch: null };
  const sorted = [...e].sort((a, b) => b[1] - a[1]);
  if (sorted[0][1] === sorted[sorted.length - 1][1]) return { strongest: null, watch: null };
  return { strongest: sorted[0][0], watch: sorted[sorted.length - 1][0] };
}

export function encodeResponses(responses: M02Response[]): string {
  return M02_ITEMS.map((item) => {
    const r = responses.find((x) => x.itemId === item.id);
    return r && r.value !== null ? String(r.value) : "x";
  }).join("");
}

export function decodeResponses(code: unknown): M02Response[] | null {
  if (typeof code !== "string" || !/^[0-4x]{12}$/.test(code)) return null;
  return M02_ITEMS.map((item, i) =>
    code[i] === "x" ? { itemId: item.id, value: null, skipReason: "skipped" as const } : { itemId: item.id, value: Number(code[i]) as 0 | 1 | 2 | 3 | 4 },
  );
}
