import test from "node:test";
import assert from "node:assert/strict";
import { M04_ITEMS, M04_TRAITS, M04_VERSION, traitMean, validateResult, buildTraitViews } from "../src/data/modules/m04.ts";

const all = (v) => M04_ITEMS.map((i) => ({ itemId: i.id, value: v }));
const set = (base, over) => base.map((r) => (r.itemId in over ? { ...r, value: over[r.itemId] } : r));

test("20 mục, đúng thứ tự P01–P20, 4 mục mỗi chiều", () => {
  assert.deepEqual(M04_ITEMS.map((i) => i.id), Array.from({ length: 20 }, (_, i) => `P${String(i + 1).padStart(2, "0")}`));
  for (const t of M04_TRAITS) assert.equal(M04_ITEMS.filter((i) => i.trait === t.key).length, 4);
});
test("khóa đảo điểm đúng ma trận spec", () => {
  const R = M04_ITEMS.filter((i) => i.reversed).map((i) => i.id);
  assert.deepEqual(R, ["P06","P07","P08","P09","P10","P15","P16","P17","P18","P19","P20"]);
});
test("test case spec: tất cả 3 thì cả 5 chiều bằng 3", () => {
  for (const t of M04_TRAITS) assert.equal(traitMean(t.key, all(3)), 3);
});
test("test case spec: E P01=5 P06=1 P11=5 P16=1 thì E=5", () => {
  assert.equal(traitMean("E", set(all(3), { P01: 5, P06: 1, P11: 5, P16: 1 })), 5);
});
test("test case spec: I P05=1 P10=5 P15=5 P20=5 thì I=1; P20=null thì I=null", () => {
  const r = set(all(3), { P05: 1, P10: 5, P15: 5, P20: 5 });
  assert.equal(traitMean("I", r), 1);
  assert.equal(traitMean("I", set(r, { P20: null })), null);
});
test("3 là đáp án hợp lệ, không phải thiếu dữ liệu; null không thành 0", () => {
  assert.equal(traitMean("C", all(3)), 3);
  const v = buildTraitViews(set(all(3), { P03: null }));
  assert.equal(v.find((x) => x.key === "C").mean, null);
  assert.equal(v.find((x) => x.key === "A").mean, 3);
});
test("không điểm tổng, percentile, nhãn cao/thấp hay kiểu tính cách", () => {
  const json = JSON.stringify(buildTraitViews(all(4)));
  assert.doesNotMatch(json, /total|percent|%|cao|thấp|trội|kiểu|type/i);
});
test("validateResult", () => {
  const r = { moduleId: "M04", version: M04_VERSION, sessionId: "s", startedAt: "a", completedAt: "b", entryContext: "web", responses: all(2) };
  assert.equal(validateResult(r), true);
  assert.equal(validateResult({ ...r, responses: all(0) }), false);
  assert.equal(validateResult({ ...r, responses: all(2).slice(1) }), false);
});
