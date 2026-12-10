import test from "node:test";
import assert from "node:assert/strict";
import * as m02 from "../src/data/modules/m02.ts";
import * as m04 from "../src/data/modules/m04.ts";
import * as m05 from "../src/data/modules/m05.ts";
import * as m06 from "../src/data/modules/m06.ts";
import { M02_PROFILES } from "../src/data/modules/m02-profiles.ts";
import { M04_PROFILES } from "../src/data/modules/m04-profiles.ts";
import { M05_PROFILES } from "../src/data/modules/m05-profiles.ts";
import { M06_PROFILES } from "../src/data/modules/m06-profiles.ts";
import { articles } from "../src/lib/articles.ts";

const shape = (p) => {
  assert.ok(p.name && p.tagline && p.description && p.observe && p.icon && p.color);
  assert.equal(p.behaviors.length, 5); assert.equal(p.strengths.length, 3); assert.equal(p.practice.length, 3);
  assert.equal(p.understanding.length, 2); assert.equal(p.articles.length, 3);
  for (const s of p.articles) assert.ok(articles.find((a) => a.slug === s), `thiếu bài ${s}`);
};

test("mọi hồ sơ đủ phần như bài 20 câu và bài viết liên quan có thật", () => {
  for (const set of [M02_PROFILES, M04_PROFILES, M05_PROFILES, M06_PROFILES]) for (const p of Object.values(set)) shape(p);
});

// M02 thứ tự: N01,P01,C01,D01,N02,C02,P02,D02,N03,P03,C03,D03
test("M02: 4 hồ sơ theo thấy cảm xúc × xoay xở; câu ngược được đảo", () => {
  const p = (code) => m02.profileFor(m02.computeScores(m02.decodeResponses(code)));
  assert.equal(p("400444444004"), "troi-trong");
  assert.equal(m02.computeScores(m02.decodeResponses("400444444004")).dimensions["chap-nhan"], 100);
  assert.equal(p("444044040440"), "mua-bao-truoc");
  assert.equal(p("040400040004"), "may-che");
  assert.equal(p("044000000440"), "giong-chua-ten");
  assert.equal(p("xxxxxxxxxxxx"), null);
  assert.equal(m02.encodeResponses(m02.decodeResponses("01234x01234x")), "01234x01234x");
  for (const k of ["troi-trong", "mua-bao-truoc", "may-che", "giong-chua-ten"]) assert.ok(M02_PROFILES[k]);
});

test("M04: chọn chiều nghiêng rõ nhất; gần giữa hết thì 'Ở giữa'; thiếu câu thì null chiều đó", () => {
  // tất cả 3 → ở giữa
  assert.equal(m04.profileFor(m04.traitMeans(m04.decodeResponses("3".repeat(20)))), "o-giua");
  // P01,P11 (E thuận) = 5; P06,P16 (E ngược) = 1 → E rất cao, còn lại 3
  const code = "5" + "3".repeat(4) + "1" + "3".repeat(4) + "5" + "3".repeat(4) + "1" + "3".repeat(4);
  assert.equal(m04.profileFor(m04.traitMeans(m04.decodeResponses(code))), "E-hi");
  const missing = m04.traitMeans(m04.decodeResponses("x" + "3".repeat(19)));
  assert.equal(missing.E, null);
  assert.equal(m04.decodeResponses("0".repeat(20)), null);
  for (const t of ["E", "A", "C", "N", "I"]) for (const d of ["hi", "lo"]) assert.ok(M04_PROFILES[`${t}-${d}`]);
});

test("M05: la bàn chỉ theo ưu tiên, hòa thì nhiều kim, không chọn gì thì null", () => {
  assert.equal(m05.computeCompass(["SD", "ST", "SE"], ["SD", "ST"]).profile, "mo");
  assert.equal(m05.computeCompass(["SE", "CO", "BE"], []).profile, "giu");
  assert.equal(m05.computeCompass(["SD", "SE"], ["SD", "SE"]).profile, "nhieu-huong");
  assert.equal(m05.computeCompass([], []).profile, null);
  const code = m05.encodeChoices(["SD", "SE", "UN"], ["UN"]);
  assert.equal(code, "1000010002");
  assert.deepEqual(m05.decodeChoices(code), { selected: ["SD", "SE", "UN"], priorities: ["UN"] });
  assert.equal(m05.decodeChoices("2222000000"), null);
});

test("M06: thói quen theo bước 1 × bước 2; bỏ qua không tính", () => {
  const all = (a, b) => m06.M06_ORDER.map((id) => ({ scenarioId: id, response1: a(id), response2: b(id), answeredAt: "" }));
  const fit1 = (id) => m06.M06_FITS[id].step1[0], fit2 = (id) => m06.M06_FITS[id].step2[0];
  const miss = (fits) => (id) => ["A", "B", "C", "D"].find((x) => !fits(id).includes(x));
  assert.equal(m06.profileFor(m06.computeScores(all(fit1, fit2))), "den-pin");
  assert.equal(m06.profileFor(m06.computeScores(all(miss((id) => m06.M06_FITS[id].step1), fit2))), "doan-nhanh-sua-nhanh");
  assert.equal(m06.profileFor(m06.computeScores(all(fit1, miss((id) => m06.M06_FITS[id].step2)))), "chot-manh-tay");
  assert.equal(m06.profileFor(m06.computeScores(all(() => null, () => null))), null);
  const s = m06.computeScores(all(fit1, () => null));
  assert.equal(s.focus.F, 100); assert.equal(s.step2, null);
  const code = m06.encodeResponses(all(fit1, fit2));
  assert.equal(code.length, 16);
  assert.equal(m06.encodeResponses(m06.decodeResponses(code)), code);
});
