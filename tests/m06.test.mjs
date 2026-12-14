import test from "node:test";
import assert from "node:assert/strict";
import { M06_SCENARIOS, M06_ORDER, M06_FOCUS, M06_VERSION, feedbackFor, validateResult, buildGroups, scenarioById } from "../src/data/modules/m06.ts";

const resp = (fn) => M06_ORDER.map((id, i) => ({ scenarioId: id, ...fn(id, i), answeredAt: "t" }));
const result = (responses) => ({ moduleId: "M06", version: M06_VERSION, sessionId: "s", startedAt: "a", completedAt: "b", entryContext: "web", responses });

test("8 tình huống, 2 mỗi trọng tâm, thứ tự xen kẽ theo spec", () => {
  assert.equal(M06_SCENARIOS.length, 8);
  for (const f of M06_FOCUS) assert.equal(M06_SCENARIOS.filter((s) => s.focus === f.key).length, 2);
  assert.deepEqual(M06_ORDER, ["F01","H01","E01","U01","F02","H02","E02","U02"]);
});
test("mỗi bước có đủ 4 lựa chọn và phản hồi cho cả 4", () => {
  for (const s of M06_SCENARIOS) for (const st of [s.step1, s.step2]) {
    for (const l of ["A","B","C","D"]) { assert.ok(st.options[l]); assert.ok(st.feedback[l]); }
  }
});
test("bỏ qua (null) không bị coi là sai", () => {
  const t = feedbackFor(scenarioById("F01").step1, null);
  assert.match(t, /không phải là sai/);
});
test("phản hồi theo mapping spec: F02 B1=B là dữ kiện trực tiếp, E01 B2=B mô tả đúng mẫu", () => {
  assert.match(feedbackFor(scenarioById("F02").step1, "B"), /dữ kiện trực tiếp/);
  assert.match(feedbackFor(scenarioById("E01").step2, "B"), /đúng nhóm người đã phản hồi/);
  assert.match(feedbackFor(scenarioById("E01").step2, "A"), /suy rộng/);
});
test("phản hồi không đánh giá con người, không điểm hay IQ", () => {
  const all = JSON.stringify(M06_SCENARIOS.map((s) => [s.step1.feedback, s.step2.feedback]));
  assert.doesNotMatch(all, /\bbạn (sai|giỏi|kém)|IQ|điểm|thông minh|thiên kiến/i);
});
test("kết quả chỉ nhắc lại lựa chọn theo 4 nhóm, không đếm, không nhóm trội", () => {
  const g = buildGroups(resp(() => ({ response1: "D", response2: "B" })));
  assert.deepEqual(g.map((x) => x.key), ["F","H","E","U"]);
  assert.ok(g.every((x) => x.scenarios.length === 2));
  assert.doesNotMatch(JSON.stringify(g), /score|count|điểm|%|trội/i);
  const skipped = buildGroups(resp(() => ({ response1: null, response2: null })));
  assert.equal(skipped[0].scenarios[0].choice1, "Bạn đã bỏ qua bước này.");
});
test("validateResult", () => {
  const ok = resp(() => ({ response1: "A", response2: null }));
  assert.equal(validateResult(result(ok)), true);
  assert.equal(validateResult(result(ok.slice(1))), false);
  assert.equal(validateResult(result(ok.map((r, i) => (i === 0 ? { ...r, response1: "E" } : r)))), false);
  assert.equal(validateResult(result([ok[1], ok[0], ...ok.slice(2)])), false);
});
