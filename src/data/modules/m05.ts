// M05 — La bàn giá trị (đảo Trí). Nguồn: MASTER SPEC V1.0, mục 9 (V0.2, bản thử nghiệm).
// Công cụ tự phản tư, không phải thang đo: không điểm, không phần trăm, không xếp loại,
// không suy ra giá trị "thật", không cộng điểm theo 4 hướng.
// Tệp này không import gì để web và bài kiểm thử Node dùng chung một nguồn.

export const M05_ID = "M05";
export const M05_VERSION = "0.2";
export const M05_MAX_PRIORITIES = 3;
/** Cần ít nhất 3 thẻ ở bước 1 để la bàn có đủ hướng (chị Hằng duyệt 15/12). */
export const M05_MIN_CARDS = 3;
export const M05_STEP1_HINT = "Chọn ít nhất 3 thẻ phù hợp với bạn. Thứ tự bấm không có ý nghĩa gì.";
export const m05ConThieu = (n: number) => `Chọn thêm ${n} thẻ nữa để đi tiếp, hoặc bấm "Mình chưa chắc".`;
export const M05_MAX_CUSTOM = 5;
export const M05_MAX_CUSTOM_LEN = 60;
export const M05_MAX_REFLECTION_LEN = 1000;

export interface M05Card {
  id: string;
  name: string;
  text: string;
  // Hướng khái niệm chỉ để tham chiếu nội bộ. Không hiển thị như điểm, không dùng để cộng gộp.
  direction: string;
}

// 10 thẻ, ID ổn định, lời văn đúng mục 9.2 của spec.
export const M05_CARDS: M05Card[] = [
  { id: "SD", name: "Tự chủ", text: "Được tự quyết định và lựa chọn cách sống của mình.", direction: "Cởi mở với thay đổi" },
  { id: "ST", name: "Khám phá", text: "Được trải nghiệm điều mới và thử thách bản thân.", direction: "Cởi mở với thay đổi" },
  { id: "HE", name: "Tận hưởng", text: "Có niềm vui và những trải nghiệm dễ chịu trong đời sống.", direction: "Giao giữa cởi mở và khẳng định bản thân" },
  { id: "AC", name: "Thành tựu", text: "Đạt mục tiêu, thể hiện năng lực theo những chuẩn mực thành công.", direction: "Khẳng định bản thân" },
  { id: "PO", name: "Ảnh hưởng", text: "Có vị thế, tiếng nói và khả năng tác động đến quyết định hoặc nguồn lực.", direction: "Khẳng định bản thân" },
  { id: "SE", name: "An toàn", text: "Có sự ổn định, an toàn cho bản thân và những người xung quanh.", direction: "Gìn giữ ổn định" },
  { id: "CO", name: "Quy tắc chung", text: "Tôn trọng quy tắc, cân nhắc hành động để không gây hại hoặc làm người khác khó chịu.", direction: "Gìn giữ ổn định" },
  { id: "TR", name: "Truyền thống", text: "Gìn giữ những phong tục, niềm tin và truyền thống mình trân trọng.", direction: "Gìn giữ ổn định" },
  { id: "BE", name: "Chăm sóc", text: "Quan tâm đến sự an lành của những người gần gũi.", direction: "Vượt khỏi lợi ích bản thân" },
  { id: "UN", name: "Công bằng", text: "Quan tâm đến công bằng, phúc lợi của mọi người và thiên nhiên.", direction: "Vượt khỏi lợi ích bản thân" },
];

export const M05_STEP1_QUESTION = "Điều gì quan trọng với bạn lúc này?";
export const M05_STEP2_QUESTION =
  "Nếu cần cân nhắc giữa những điều trên, bạn muốn ưu tiên điều gì trong giai đoạn này?";
export const M05_REFLECTION_QUESTIONS: [string, string] = [
  "Gần đây, bạn đã có lựa chọn nào liên quan đến một trong những giá trị này? Điều gì quan trọng với bạn vào lúc đó?",
  "Có giá trị nào bạn muốn dành nhiều chỗ hơn trong cuộc sống? Điều gì hiện đang giới hạn khả năng thực hiện, nếu có?",
];

// Bước 1: chọn thẻ, hoặc "chưa chắc", hoặc bỏ qua. Ba trạng thái khác nhau, không gộp.
export type M05Step1Status = "selected" | "unsure" | "skipped";
// Bước 2: có ưu tiên, chưa xác định, hoặc bỏ qua.
export type M05PriorityStatus = "set" | "undetermined" | "skipped";

export interface M05Result {
  moduleId: typeof M05_ID;
  version: string;
  sessionId: string;
  startedAt: string;
  completedAt: string;
  entryContext: "web" | "universe";
  step1Status: M05Step1Status;
  selected_ids: string[]; // ID trong M05_CARDS, theo thứ tự thẻ (không theo thứ tự bấm)
  custom_values: string[]; // thẻ riêng do người dùng tự đặt, không ánh xạ sang 10 nhóm
  priorityStatus: M05PriorityStatus;
  // Chỉ chứa ID thẻ có sẵn hoặc "custom:<chỉ số>"; null khi chưa xác định hoặc bỏ qua.
  priority_ids: string[] | null;
  reflections: [string | null, string | null];
}

const CARD_IDS = new Set(M05_CARDS.map((c) => c.id));

export function customKey(i: number): string {
  return `custom:${i}`;
}

export function normalizeCustom(raw: string): string {
  return raw.replace(/\s+/g, " ").trim().slice(0, M05_MAX_CUSTOM_LEN);
}

export function normalizeReflection(raw: string | null | undefined): string | null {
  if (typeof raw !== "string") return null;
  const t = raw.trim().slice(0, M05_MAX_REFLECTION_LEN);
  return t.length > 0 ? t : null;
}

// Sắp xếp các ID đã chọn theo thứ tự thẻ cố định, để thứ tự bấm không thành thứ hạng.
export function orderSelected(ids: string[]): string[] {
  return M05_CARDS.map((c) => c.id).filter((id) => ids.includes(id));
}

// Các lựa chọn hợp lệ ở bước 2: thẻ đã chọn ở bước 1 và thẻ riêng.
export function priorityOptions(selected: string[], custom: string[]): { key: string; label: string }[] {
  return [
    ...orderSelected(selected).map((id) => ({ key: id, label: M05_CARDS.find((c) => c.id === id)!.name })),
    ...custom.map((label, i) => ({ key: customKey(i), label })),
  ];
}

export function labelFor(key: string, custom: string[]): string | null {
  if (key.startsWith("custom:")) {
    const i = Number(key.slice(7));
    return Number.isInteger(i) && i >= 0 && i < custom.length ? custom[i] : null;
  }
  return M05_CARDS.find((c) => c.id === key)?.name ?? null;
}

export function validateResult(raw: unknown): raw is M05Result {
  if (!raw || typeof raw !== "object") return false;
  const r = raw as Partial<M05Result>;
  if (r.moduleId !== M05_ID || r.version !== M05_VERSION) return false;
  if (typeof r.sessionId !== "string" || typeof r.completedAt !== "string") return false;
  if (!["selected", "unsure", "skipped"].includes(r.step1Status as string)) return false;
  if (!Array.isArray(r.selected_ids) || !r.selected_ids.every((id) => CARD_IDS.has(id))) return false;
  if (new Set(r.selected_ids).size !== r.selected_ids.length) return false;
  if (!Array.isArray(r.custom_values) || r.custom_values.length > M05_MAX_CUSTOM) return false;
  if (!r.custom_values.every((v) => typeof v === "string" && v.length > 0 && v.length <= M05_MAX_CUSTOM_LEN)) return false;
  const hasChoice = r.selected_ids.length + r.custom_values.length > 0;
  if (r.step1Status === "selected" && !hasChoice) return false;
  if (r.step1Status !== "selected" && hasChoice) return false;
  if (!["set", "undetermined", "skipped"].includes(r.priorityStatus as string)) return false;
  if (r.priorityStatus === "set") {
    const p = r.priority_ids;
    if (!Array.isArray(p) || p.length === 0 || p.length > M05_MAX_PRIORITIES) return false;
    if (new Set(p).size !== p.length) return false;
    const allowed = new Set(priorityOptions(r.selected_ids, r.custom_values).map((o) => o.key));
    if (!p.every((k) => allowed.has(k))) return false;
  } else if (r.priority_ids !== null) {
    return false;
  }
  if (!Array.isArray(r.reflections) || r.reflections.length !== 2) return false;
  return r.reflections.every((t) => t === null || (typeof t === "string" && t.length > 0 && t.length <= M05_MAX_REFLECTION_LEN));
}

export interface M05View {
  valued: { label: string; text?: string; custom: boolean }[];
  valuedNote: string | null; // câu thay thế khi bước 1 là "chưa chắc" hoặc bỏ qua
  priorities: string[];
  priorityNote: string | null;
  reflections: { question: string; answer: string }[];
}

// Trình bày lại đúng điều người dùng đã chọn và viết. Không thêm nhận định.
export function buildView(r: M05Result): M05View {
  const valued = [
    ...orderSelected(r.selected_ids).map((id) => {
      const c = M05_CARDS.find((x) => x.id === id)!;
      return { label: c.name, text: c.text, custom: false };
    }),
    ...r.custom_values.map((v) => ({ label: v, custom: true })),
  ];
  const valuedNote =
    r.step1Status === "unsure"
      ? "Bạn cho biết mình chưa chắc điều gì quan trọng lúc này."
      : r.step1Status === "skipped"
        ? "Bạn đã bỏ qua bước này."
        : null;
  const priorities =
    r.priorityStatus === "set" && r.priority_ids
      ? r.priority_ids.map((k) => labelFor(k, r.custom_values)).filter((x): x is string => !!x)
      : [];
  const priorityNote =
    r.priorityStatus === "set" ? null : r.step1Status !== "selected" ? null : "Chưa xác định ưu tiên.";
  const reflections = r.reflections
    .map((a, i) => (a ? { question: M05_REFLECTION_QUESTIONS[i], answer: a } : null))
    .filter((x): x is { question: string; answer: string } => !!x);
  return { valued, valuedNote, priorities, priorityNote, reflections };
}

// ─── Kết quả theo khuôn bài 20 câu (Hanna duyệt 10/12/2026, ghi đè quy tắc không gộp theo hướng của spec) ───
// La bàn chỉ về hướng có nhiều thẻ ưu tiên nhất (chưa có ưu tiên thì dùng thẻ đã chọn).
// Tận hưởng (HE) nằm giữa hai hướng nên tính cho cả hai. Hòa: hồ sơ "La bàn nhiều kim".
export const M05_DIRECTIONS: { key: string; label: string; cards: string[] }[] = [
  { key: "mo", label: "Cởi mở với thay đổi", cards: ["SD", "ST", "HE"] },
  { key: "khang-dinh", label: "Khẳng định bản thân", cards: ["HE", "AC", "PO"] },
  { key: "giu", label: "Gìn giữ ổn định", cards: ["SE", "CO", "TR"] },
  { key: "vuot", label: "Vượt khỏi lợi ích bản thân", cards: ["BE", "UN"] },
];

export interface M05Compass {
  selected: string[];
  priorities: string[];
  directions: { key: string; label: string; chosen: number; total: number; prio: number }[];
  profile: string | null;
}

export function computeCompass(selected: string[], priorities: string[]): M05Compass {
  const directions = M05_DIRECTIONS.map((d) => ({
    key: d.key, label: d.label, total: d.cards.length,
    chosen: d.cards.filter((c) => selected.includes(c)).length,
    prio: d.cards.filter((c) => priorities.includes(c)).length,
  }));
  const basis = priorities.length > 0 ? "prio" : "chosen";
  const max = Math.max(...directions.map((d) => d[basis]));
  let profile: string | null = null;
  if (max > 0) {
    const top = directions.filter((d) => d[basis] === max);
    profile = top.length === 1 ? top[0].key : "nhieu-huong";
  }
  return { selected, priorities, directions, profile };
}

// Mã link: 10 ký tự theo thứ tự thẻ, 0 = không chọn, 1 = chọn, 2 = chọn và ưu tiên.
// Thẻ tự đặt và câu viết tự do không nằm trong link.
export function encodeChoices(selected: string[], priorities: string[]): string {
  return M05_CARDS.map((c) => (priorities.includes(c.id) ? "2" : selected.includes(c.id) ? "1" : "0")).join("");
}

export function decodeChoices(code: unknown): { selected: string[]; priorities: string[] } | null {
  if (typeof code !== "string" || !/^[0-2]{10}$/.test(code)) return null;
  const priorities = M05_CARDS.filter((_, i) => code[i] === "2").map((c) => c.id);
  if (priorities.length > M05_MAX_PRIORITIES) return null;
  return { selected: M05_CARDS.filter((_, i) => code[i] !== "0").map((c) => c.id), priorities };
}
