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

import { computeScores, profileFor, highlights, encodeResponses, decodeResponses } from "../src/data/modules/m03.ts";
import { M03_PROFILES } from "../src/data/modules/m03-profiles.ts";

// thứ tự: N01,L01,S01,D01,N02,S02,L02,D02,N03,S03,L03,D03
test("đảo chiều câu nói ngược: ngủ tốt, không mệt, lắng nghe tốt → Nhịp đều, 100 điểm mỗi chiều", () => {
  const s = computeScores(mk([4,4,0,4,0,0,4,4,0,4,4,4]));
  assert.deepEqual(s.dimensions, { "nghi-ngoi": 100, "suc-luc": 100, "lang-nghe": 100, "dap-ung": 100 });
  assert.equal(profileFor(s), "nhip-deu");
});
test("mệt nhưng lắng nghe → Ngọn đèn cần thêm dầu", () => {
  assert.equal(profileFor(computeScores(mk([0,4,4,4,4,4,4,4,4,0,4,4]))), "can-them-dau");
});
test("còn sức nhưng ít lắng nghe → Chạy theo quán tính", () => {
  assert.equal(profileFor(computeScores(mk([4,0,0,0,0,0,0,0,0,4,0,0]))), "quan-tinh");
});
test("mệt và ít lắng nghe → Tín hiệu bị chìm", () => {
  assert.equal(profileFor(computeScores(mk([0,0,4,0,4,4,0,0,4,0,0,0]))), "tin-hieu-chim");
});
test("thiếu cả một lớp → chưa có hồ sơ; chiều trống là null", () => {
  const s = computeScores(mk([4,null,null,null,4,null,null,null,null,null,null,null]));
  assert.equal(profileFor(s), null);
  assert.equal(s.dimensions["lang-nghe"], null);
});
test("chiều rõ nhất và cần để ý; bằng nhau thì không chọn", () => {
  const h = highlights(computeScores(mk([0,4,2,4,4,2,4,4,4,2,4,4])));
  assert.equal(h.strongest === "lang-nghe" || h.strongest === "dap-ung", true);
  assert.equal(h.watch, "nghi-ngoi");
  assert.deepEqual(highlights(computeScores(mk([2,2,2,2,2,2,2,2,2,2,2,2]))), { strongest: null, watch: null });
});
test("mã link mở lại: mã hóa rồi giải mã giữ nguyên, mã sai bị từ chối", () => {
  const r = mk([4,3,2,1,0,null,4,3,2,1,0,null]);
  const code = encodeResponses(r);
  assert.equal(code, "43210x43210x");
  assert.deepEqual(decodeResponses(code).map((x) => x.value), r.map((x) => x.value));
  for (const bad of ["", "43210x43210", "5321043210xx", null, 123]) assert.equal(decodeResponses(bad), null);
});
test("đủ 4 hồ sơ, mỗi hồ sơ đủ các phần như bài 20 câu", () => {
  assert.deepEqual(Object.keys(M03_PROFILES).sort(), ["can-them-dau","nhip-deu","quan-tinh","tin-hieu-chim"]);
  for (const p of Object.values(M03_PROFILES)) {
    assert.ok(p.name && p.tagline && p.description && p.observe);
    assert.equal(p.behaviors.length, 5); assert.equal(p.strengths.length, 3); assert.equal(p.practice.length, 3);
    assert.equal(p.understanding.length, 2); assert.equal(p.articles.length, 3);
  }
});
