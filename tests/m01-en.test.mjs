import test from "node:test";
import assert from "node:assert/strict";
import { CAU_HOI_EN, HO_SO_EN } from "../src/data/m01-en.ts";
import { archetypes } from "../src/data/archetypes.ts";
import { testQuestions } from "../src/data/test-config.ts";
import { giaTriHen } from "../src/lib/nhac-lam-lai.ts";

test("bản tiếng Anh đủ 12 câu, mỗi câu 4 lựa chọn khác nhau", () => {
  assert.deepEqual(Object.keys(CAU_HOI_EN), testQuestions.map((q) => q.id));
  for (const q of testQuestions) assert.equal(new Set(CAU_HOI_EN[q.id].labels).size, q.options.length);
});

test("hồ sơ tiếng Anh có đủ phần và số ý như bản tiếng Việt", () => {
  for (const [k, vi] of Object.entries(archetypes)) {
    const en = HO_SO_EN[k];
    assert.equal(en.behaviorPattern.length, vi.behaviorPattern.length, k);
    assert.equal(en.strengths.length, vi.strengths.length, k);
    for (const f of ["name", "shortName", "tagline", "description", "coreWound", "hiddenFear", "growthEdge"]) assert.ok(en[f], `${k}.${f}`);
  }
});

test("ngày hẹn nhắc: tiếng Việt giữ dạng cũ, tiếng Anh có đuôi riêng", () => {
  assert.equal(giaTriHen("2027-01-23", "vi"), "2027-01-23");
  assert.equal(giaTriHen("2027-01-23", "en"), "2027-01-23-en");
});
