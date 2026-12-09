import test from "node:test";
import assert from "node:assert/strict";
import {
  M02_ITEMS, M02_SCALE, M02_DIMENSIONS, M02_VERSION,
  buildDimensionViews, observationFor, validateResult, hasAnyData,
} from "../src/data/modules/m02.ts";

const ORDER = ["N01","P01","C01","D01","N02","C02","P02","D02","N03","P03","C03","D03"];
const mk = (vals, reasons = {}) => ORDER.map((id, i) => ({
  itemId: id, value: vals[i] ?? null,
  ...((vals[i] ?? null) === null ? { skipReason: reasons[id] ?? "skipped" } : {}),
}));
const result = (responses) => ({
  moduleId: "M02", version: M02_VERSION, sessionId: "s1",
  startedAt: "2026-12-09T00:00:00Z", completedAt: "2026-12-09T00:03:00Z",
  entryContext: "web", responses,
});

test("đúng 12 câu, đúng ID và thứ tự theo spec", () => {
  assert.deepEqual(M02_ITEMS.map((i) => i.id), ORDER);
});
test("mỗi chiều có đúng 3 câu", () => {
  for (const d of M02_DIMENSIONS) assert.equal(M02_ITEMS.filter((i) => i.dimension === d.key).length, 3);
});
test("thang 0–4 gồm đúng 5 mức, 0 là giá trị hợp lệ", () => {
  assert.deepEqual(M02_SCALE.map((s) => s.value), [0,1,2,3,4]);
});
test("ví dụ spec: N02=3 cho câu nhận xét đúng ngôi 'Bạn cho biết'", () => {
  const n02 = M02_ITEMS.find((i) => i.id === "N02");
  assert.equal(observationFor(n02, 3), "Bạn cho biết thường gọi tên được cảm xúc khó chịu của mình.");
});
test("0 khác null: 0 có dữ liệu, null thì không", () => {
  const views = buildDimensionViews(mk([0, null, null, null, null, null, null, null, null, null, null, null]));
  const nd = views.find((v) => v.key === "nhan-dien");
  assert.equal(nd.observations.find((o) => o.itemId === "N01").hasData, true);
  assert.match(nd.observations.find((o) => o.itemId === "N01").text, /không bao giờ/);
  assert.equal(nd.observations.find((o) => o.itemId === "N02").hasData, false);
  assert.equal(nd.enough, true);
});
test("tất cả null: không chiều nào đủ thông tin, không kết luận", () => {
  const r = mk([]);
  assert.equal(hasAnyData(r), false);
  assert.ok(buildDimensionViews(r).every((v) => v.enough === false));
});
test("chiều chỉ có null thì 'chưa đủ thông tin', chiều khác vẫn hiển thị", () => {
  const vals = [3, null, null, null, 2, null, null, null, 1, null, null, null]; // chỉ Nhận diện có dữ liệu
  const views = buildDimensionViews(mk(vals));
  assert.equal(views.find((v) => v.key === "nhan-dien").enough, true);
  assert.equal(views.find((v) => v.key === "dieu-chinh").enough, false);
});
test("không đảo điểm: câu mang nghĩa 'khó' (C01=4) vẫn được mô tả nguyên văn, không gán tốt/xấu", () => {
  const c01 = M02_ITEMS.find((i) => i.id === "C01");
  const t = observationFor(c01, 4);
  assert.match(t, /Khi buồn, bạn cho biết gần như luôn luôn tự trách mình vì đã cảm thấy buồn/);
  assert.doesNotMatch(t, /tốt|xấu|cao|thấp|điểm|%/i);
});
test("kết quả không chứa điểm gộp hay phần trăm", () => {
  const views = buildDimensionViews(mk([4,3,2,1,0,4,3,2,1,0,4,3]));
  const json = JSON.stringify(views);
  assert.doesNotMatch(json, /score|total|percent|%/i);
});
test("validateResult chấp nhận bản ghi hợp lệ", () => {
  assert.equal(validateResult(result(mk([1,2,3,4,0,1,2,3,4,0,1,2]))), true);
});
test("validateResult từ chối sai version, thiếu câu, sai thứ tự, giá trị lạ, lý do trên câu có đáp án", () => {
  const ok = mk([1,2,3,4,0,1,2,3,4,0,1,2]);
  assert.equal(validateResult({ ...result(ok), version: "9.9" }), false);
  assert.equal(validateResult(result(ok.slice(0, 11))), false);
  assert.equal(validateResult(result([ok[1], ok[0], ...ok.slice(2)])), false);
  assert.equal(validateResult(result(ok.map((r, i) => (i === 0 ? { ...r, value: 7 } : r)))), false);
  assert.equal(validateResult(result(ok.map((r, i) => (i === 0 ? { ...r, skipReason: "skipped" } : r)))), false);
  assert.equal(validateResult(null), false);
});
