// M04 — Chân dung tính cách (đảo Trí). Nguồn: MASTER SPEC V1.0, mục 8 (V0.2).
// Mini-IPIP (Donnellan et al., 2006), 20 mục, 5 chiều độc lập. Bản dịch tiếng Việt là dự thảo, chưa kiểm định.
// Không điểm tổng, không percentile, không cao/thấp theo chuẩn dân số, không chọn "tính cách trội",
// không gán kiểu. Không import gì để web và test Node dùng chung.

export const M04_ID = "M04";
export const M04_VERSION = "0.2";

export type M04Trait = "E" | "A" | "C" | "N" | "I";
export type M04Value = 1 | 2 | 3 | 4 | 5 | null;

export const M04_TRAITS: { key: M04Trait; label: string; note?: string }[] = [
  { key: "E", label: "Hướng ngoại" },
  { key: "A", label: "Hòa hợp" },
  { key: "C", label: "Tận tâm" },
  { key: "N", label: "Nhạy cảm cảm xúc", note: "Chiều này khác với cách bạn điều chỉnh cảm xúc trong Thời tiết cảm xúc." },
  { key: "I", label: "Trí tưởng tượng", note: "Chiều này chỉ phản ánh nội dung về trí tưởng tượng và ý tưởng trừu tượng trong 4 câu, không đại diện cho toàn bộ sự cởi mở." },
];

export interface M04Item {
  id: string;
  trait: M04Trait;
  reversed: boolean;
  text: string;
}

// Thứ tự UI và khóa chiều đúng mục 8.2 của spec.
export const M04_ITEMS: M04Item[] = [
  { id: "P01", trait: "E", reversed: false, text: "Tôi thường là người làm cho các buổi tụ họp trở nên sôi nổi." },
  { id: "P02", trait: "A", reversed: false, text: "Tôi đồng cảm với cảm xúc của người khác." },
  { id: "P03", trait: "C", reversed: false, text: "Tôi làm ngay những công việc thường ngày cần làm." },
  { id: "P04", trait: "N", reversed: false, text: "Tâm trạng tôi thường xuyên thay đổi." },
  { id: "P05", trait: "I", reversed: false, text: "Tôi có trí tưởng tượng sống động." },
  { id: "P06", trait: "E", reversed: true, text: "Tôi không nói nhiều." },
  { id: "P07", trait: "A", reversed: true, text: "Tôi không thực sự quan tâm đến người khác." },
  { id: "P08", trait: "C", reversed: true, text: "Tôi thường quên đặt đồ vật trở lại đúng chỗ." },
  { id: "P09", trait: "N", reversed: true, text: "Phần lớn thời gian tôi cảm thấy thư thái." },
  { id: "P10", trait: "I", reversed: true, text: "Tôi khó hiểu những ý tưởng trừu tượng." },
  { id: "P11", trait: "E", reversed: false, text: "Tôi trò chuyện với nhiều người khác nhau trong các buổi tụ họp." },
  { id: "P12", trait: "A", reversed: false, text: "Tôi cảm nhận được cảm xúc của người khác." },
  { id: "P13", trait: "C", reversed: false, text: "Tôi thích sự ngăn nắp." },
  { id: "P14", trait: "N", reversed: false, text: "Tôi dễ cảm thấy buồn bực." },
  { id: "P15", trait: "I", reversed: true, text: "Tôi không hứng thú với những ý tưởng trừu tượng." },
  { id: "P16", trait: "E", reversed: true, text: "Tôi thường giữ mình ở vị trí ít được chú ý." },
  { id: "P17", trait: "A", reversed: true, text: "Tôi không quan tâm đến những vấn đề của người khác." },
  { id: "P18", trait: "C", reversed: true, text: "Tôi thường làm mọi thứ rối tung lên." },
  { id: "P19", trait: "N", reversed: true, text: "Tôi hiếm khi cảm thấy buồn bã." },
  { id: "P20", trait: "I", reversed: true, text: "Tôi không có trí tưởng tượng tốt." },
];

export const M04_INSTRUCTION =
  "Các phát biểu sau mô tả bạn nói chung chính xác đến mức nào? Hãy nghĩ đến cách bạn thường cư xử trong nhiều hoàn cảnh, không chỉ tâm trạng hôm nay.";

export const M04_SCALE: { value: 1 | 2 | 3 | 4 | 5; label: string }[] = [
  { value: 1, label: "Rất không đúng với tôi" },
  { value: 2, label: "Khá không đúng" },
  { value: 3, label: "Không đúng cũng không sai" },
  { value: 4, label: "Khá đúng" },
  { value: 5, label: "Rất đúng" },
];

export const M04_NULL_LABEL = "Không biết / không muốn trả lời";

export interface M04Response {
  itemId: string;
  value: M04Value;
}

export interface M04Result {
  moduleId: typeof M04_ID;
  version: string;
  sessionId: string;
  startedAt: string;
  completedAt: string;
  entryContext: "web" | "universe";
  responses: M04Response[];
}

export function isValidValue(v: unknown): v is M04Value {
  return v === null || v === 1 || v === 2 || v === 3 || v === 4 || v === 5;
}

export function keyed(item: M04Item, raw: 1 | 2 | 3 | 4 | 5): number {
  return item.reversed ? 6 - raw : raw;
}

// Trung bình 4 câu của một chiều. Thiếu bất kỳ câu nào: null (chưa đủ dữ liệu), không tự điền.
export function traitMean(trait: M04Trait, responses: M04Response[]): number | null {
  const byId = new Map(responses.map((r) => [r.itemId, r.value] as const));
  const items = M04_ITEMS.filter((i) => i.trait === trait);
  let sum = 0;
  for (const item of items) {
    const v = byId.get(item.id);
    if (v === null || v === undefined) return null;
    sum += keyed(item, v);
  }
  return sum / items.length;
}

export function validateResult(raw: unknown): raw is M04Result {
  if (!raw || typeof raw !== "object") return false;
  const r = raw as Partial<M04Result>;
  if (r.moduleId !== M04_ID || r.version !== M04_VERSION) return false;
  if (typeof r.sessionId !== "string" || typeof r.completedAt !== "string") return false;
  if (!Array.isArray(r.responses) || r.responses.length !== M04_ITEMS.length) return false;
  return r.responses.every((x, i) => !!x && x.itemId === M04_ITEMS[i].id && isValidValue(x.value));
}

export interface M04TraitView {
  key: M04Trait;
  label: string;
  note?: string;
  mean: number | null;
  // Nhắc lại từng câu và lựa chọn của người dùng, theo thứ tự câu.
  answers: { itemId: string; text: string; choice: string }[];
}

export function buildTraitViews(responses: M04Response[]): M04TraitView[] {
  const byId = new Map(responses.map((r) => [r.itemId, r.value] as const));
  return M04_TRAITS.map((t) => ({
    key: t.key,
    label: t.label,
    note: t.note,
    mean: traitMean(t.key, responses),
    answers: M04_ITEMS.filter((i) => i.trait === t.key).map((i) => {
      const v = byId.get(i.id);
      const choice = v === null || v === undefined ? M04_NULL_LABEL : M04_SCALE.find((s) => s.value === v)!.label;
      return { itemId: i.id, text: i.text, choice };
    }),
  }));
}

export function formatMean(m: number): string {
  return (Math.round(m * 100) / 100).toLocaleString("vi-VN", { maximumFractionDigits: 2 });
}

// ─── Kết quả theo khuôn bài 20 câu (Hanna duyệt 10/12/2026) ───
// Hồ sơ chọn theo chiều bạn nghiêng rõ nhất so với điểm giữa thang (3), không so với chuẩn dân số.
// Nghiêng dưới 0,5 ở mọi chiều: hồ sơ "Ở giữa nhiều chiều".
export const M04_LEAN_MIN = 0.5;

export function traitMeans(responses: M04Response[]): Record<M04Trait, number | null> {
  const out = {} as Record<M04Trait, number | null>;
  for (const t of M04_TRAITS) out[t.key] = traitMean(t.key, responses);
  return out;
}

export function leans(means: Record<M04Trait, number | null>): { trait: M04Trait; dir: "hi" | "lo"; dev: number }[] {
  return M04_TRAITS.map((t) => t.key)
    .filter((k) => means[k] !== null)
    .map((k) => ({ trait: k, dir: (means[k]! >= 3 ? "hi" : "lo") as "hi" | "lo", dev: Math.abs(means[k]! - 3) }))
    .sort((a, b) => b.dev - a.dev);
}

/** Các hồ sơ đang nghiêng rõ nhất; hòa thì trả về đủ các chiều bằng nhau (29/12). */
export function profilesFor(means: Record<M04Trait, number | null>): string[] {
  const l = leans(means);
  if (l.length === 0) return [];
  if (l[0].dev < M04_LEAN_MIN) return ["o-giua"];
  return l.filter((x) => Math.abs(x.dev - l[0].dev) < 1e-9).map((x) => `${x.trait}-${x.dir}`);
}

/** Cả 20 câu chọn cùng một mức khác "Không đúng cũng không sai": các câu hỏi ngược nhau nên chưa nói được gì (29/12). */
export function cungMotMuc(responses: M04Response[]): boolean {
  const v = responses[0]?.value;
  return v !== null && v !== undefined && v !== 3 && responses.length === M04_ITEMS.length && responses.every((r) => r.value === v);
}

/** Từ mức này trở lên là "nghiêng rõ"; từ M04_LEAN_MIN tới đây là "hơi nghiêng". */
export const M04_LEAN_RO = 1;
export function mucNghieng(mean: number): string {
  const d = Math.abs(mean - 3);
  return d >= M04_LEAN_RO ? "nghiêng rõ" : d >= M04_LEAN_MIN ? "hơi nghiêng" : "ở giữa";
}

export function encodeResponses(responses: M04Response[]): string {
  return M04_ITEMS.map((item) => {
    const r = responses.find((x) => x.itemId === item.id);
    return r && r.value !== null ? String(r.value) : "x";
  }).join("");
}

export function decodeResponses(code: unknown): M04Response[] | null {
  if (typeof code !== "string" || !/^[1-5x]{20}$/.test(code)) return null;
  return M04_ITEMS.map((item, i) => ({ itemId: item.id, value: code[i] === "x" ? null : (Number(code[i]) as 1 | 2 | 3 | 4 | 5) }));
}
