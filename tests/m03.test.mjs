import test from "node:test";
import assert from "node:assert/strict";
import {
  M03_ITEMS, M03_SCALE, M03_DIMENSIONS, M03_LAYERS, M03_VERSION,
  buildDimensionViews, observationFor, validateResult, hasAnyData,
} from "../src/data/modules/m03.ts";

const ORDER = ["N01","L01","S01","D01","N02","S02","L02","D02","N03","S03","L03","D03"];
const mk = (vals) => ORDER.map((id, i) => ({ itemId: id, value: vals[i] ?? null, ...((vals[i] ?? null) === null ? { skipReason: "skipped" } : {}) }));
const result = (responses) => ({ moduleId: "M03", version: M03_VERSION, sessionId: "s", startedAt: "a", completedAt: "b", entryContext: "web", responses });
const obs = (views, id) => views.flatMap((v) => v.observations).find((o) => o.itemId === id);

test("đúng 12 câu, đúng ID và thứ tự UI theo spec", () => {
  assert.deepEqual(M03_ITEMS.map((i) => i.id), ORDER);
});
test("mỗi chiều 3 câu; hai lớp N,S và L,D", () => {
  for (const d of M03_DIMENSIONS) assert.equal(M03_ITEMS.filter((i) => i.dimension === d.key).length, 3);
  assert.deepEqual(M03_LAYERS.map((l) => l.dimensions), [["nghi-ngoi","suc-luc"],["lang-nghe","dap-ung"]]);
});
test("ví dụ spec: N01=3 và S02=4 đúng nguyên văn", () => {
  assert.equal(observationFor(M03_ITEMS.find((i) => i.id === "N01"), 3), "Bạn cho biết thường cảm thấy đã được nghỉ ngơi sau khi thức dậy.");
  assert.equal(observationFor(M03_ITEMS.find((i) => i.id === "S02"), 4), "Bạn cho biết mệt mỏi gần như luôn ảnh hưởng đến những việc thường ngày.");
});
test("N01=3 và S02=4 cùng tồn tại: phản ánh cả hai, không suy nguyên nhân", () => {
  const vals = Array(12).fill(null); vals[0] = 3; vals[5] = 4;
  const v = buildDimensionViews(mk(vals));
  assert.match(obs(v, "N01").text, /thường cảm thấy đã được nghỉ ngơi/);
  assert.match(obs(v, "S02").text, /gần như luôn ảnh hưởng/);
});
test("0 khác null; null ghi 'Chưa có thông tin', cả chiều null thì chưa đủ thông tin", () => {
  const vals = Array(12).fill(null); vals[0] = 0;
  const v = buildDimensionViews(mk(vals));
  assert.equal(obs(v, "N01").hasData, true);
  assert.match(obs(v, "N01").text, /không bao giờ/);
  assert.equal(obs(v, "N02").text, "Chưa có thông tin về mục này.");
  assert.equal(v.find((d) => d.key === "suc-luc").enough, false);
});
test("tất cả null: không kết luận", () => {
  assert.equal(hasAnyData(mk([])), false);
  assert.ok(buildDimensionViews(mk([])).every((v) => !v.enough));
});
test("không điểm, phần trăm hay nhãn khỏe/yếu", () => {
  const json = JSON.stringify(buildDimensionViews(mk([4,3,2,1,0,4,3,2,1,0,4,3])));
  assert.doesNotMatch(json, /score|total|percent|%|khỏe|yếu|tốt|xấu/i);
});
test("thang 0–4 đủ 5 mức", () => {
  assert.deepEqual(M03_SCALE.map((s) => s.value), [0,1,2,3,4]);
});
test("validateResult", () => {
  const ok = mk([1,2,3,4,0,1,2,3,4,0,1,2]);
  assert.equal(validateResult(result(ok)), true);
  assert.equal(validateResult({ ...result(ok), version: "x" }), false);
  assert.equal(validateResult(result([ok[1], ok[0], ...ok.slice(2)])), false);
  assert.equal(validateResult(result(ok.slice(1))), false);
});
