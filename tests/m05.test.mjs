import test from "node:test";
import assert from "node:assert/strict";
import {
  M05_CARDS, M05_VERSION, M05_MAX_PRIORITIES,
  validateResult, buildView, orderSelected, priorityOptions, normalizeCustom, normalizeReflection,
} from "../src/data/modules/m05.ts";

const base = (over = {}) => ({
  moduleId: "M05", version: M05_VERSION, sessionId: "s1",
  startedAt: "2026-12-10T00:00:00Z", completedAt: "2026-12-10T00:04:00Z", entryContext: "web",
  step1Status: "selected", selected_ids: ["SD", "BE"], custom_values: [],
  priorityStatus: "set", priority_ids: ["BE"], reflections: [null, null], ...over,
});

test("đúng 10 thẻ, đúng ID ổn định theo spec", () => {
  assert.deepEqual(M05_CARDS.map((c) => c.id), ["SD","ST","HE","AC","PO","SE","CO","TR","BE","UN"]);
});
test("thứ tự bấm không thành thứ hạng: luôn xếp theo thứ tự thẻ", () => {
  assert.deepEqual(orderSelected(["UN", "SD", "SE"]), ["SD", "SE", "UN"]);
});
test("bước 2 chỉ cho chọn trong thẻ đã chọn và thẻ riêng", () => {
  const opts = priorityOptions(["BE", "SD"], ["Sự tĩnh lặng"]).map((o) => o.key);
  assert.deepEqual(opts, ["SD", "BE", "custom:0"]);
});
test("bản ghi hợp lệ được chấp nhận, kể cả ưu tiên là thẻ riêng", () => {
  assert.equal(validateResult(base()), true);
  assert.equal(validateResult(base({ custom_values: ["Sự tĩnh lặng"], priority_ids: ["custom:0", "SD"] })), true);
});
test("tối đa 3 ưu tiên; ưu tiên ngoài danh sách đã chọn bị từ chối", () => {
  assert.equal(validateResult(base({ selected_ids: ["SD","ST","HE","AC"], priority_ids: ["SD","ST","HE","AC"] })), false);
  assert.equal(validateResult(base({ priority_ids: ["UN"] })), false);
  assert.equal(M05_MAX_PRIORITIES, 3);
});
test("'chưa chắc', 'bỏ qua' và 'không chọn gì' là ba trạng thái khác nhau", () => {
  const unsure = base({ step1Status: "unsure", selected_ids: [], priorityStatus: "skipped", priority_ids: null });
  const skipped = base({ step1Status: "skipped", selected_ids: [], priorityStatus: "skipped", priority_ids: null });
  assert.equal(validateResult(unsure), true);
  assert.equal(validateResult(skipped), true);
  assert.equal(validateResult(base({ selected_ids: [], priority_ids: null, priorityStatus: "skipped" })), false); // "selected" mà rỗng
  assert.notEqual(buildView(unsure).valuedNote, buildView(skipped).valuedNote);
});
test("chưa xác định ưu tiên được hiển thị rõ, không suy ra ưu tiên", () => {
  const v = buildView(base({ priorityStatus: "undetermined", priority_ids: null }));
  assert.deepEqual(v.priorities, []);
  assert.equal(v.priorityNote, "Chưa xác định ưu tiên.");
});
test("kết quả chỉ nhắc lại lựa chọn: không điểm, phần trăm, hướng giá trị hay xếp loại", () => {
  const v = buildView(base({ selected_ids: M05_CARDS.map((c) => c.id), priority_ids: ["SD","SE","UN"] }));
  const json = JSON.stringify(v);
  assert.doesNotMatch(json, /score|điểm|%|percent/i);
  for (const d of new Set(M05_CARDS.map((c) => c.direction))) assert.ok(!json.includes(d), `không lộ hướng "${d}"`);
  assert.equal(v.valued.length, 10);
});
test("ghi chú phản tư: rỗng thành null, có giới hạn độ dài, hiển thị đúng nguyên văn", () => {
  assert.equal(normalizeReflection("   "), null);
  assert.equal(normalizeReflection("x".repeat(2000)).length, 1000);
  const v = buildView(base({ reflections: ["Tôi chọn nghỉ việc", null] }));
  assert.equal(v.reflections.length, 1);
  assert.equal(v.reflections[0].answer, "Tôi chọn nghỉ việc");
});
test("thẻ riêng được chuẩn hóa khoảng trắng và giới hạn độ dài", () => {
  assert.equal(normalizeCustom("  Sự   tĩnh  lặng "), "Sự tĩnh lặng");
  assert.equal(normalizeCustom("a".repeat(100)).length, 60);
});
test("từ chối sai version, ID lạ, trùng ID, thiếu ô phản tư", () => {
  assert.equal(validateResult(base({ version: "9" })), false);
  assert.equal(validateResult(base({ selected_ids: ["XX"] })), false);
  assert.equal(validateResult(base({ selected_ids: ["SD", "SD"] })), false);
  assert.equal(validateResult(base({ reflections: [null] })), false);
  assert.equal(validateResult(null), false);
});
