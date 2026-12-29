import test from "node:test";
import assert from "node:assert/strict";
import * as m04 from "../src/data/modules/m04.ts";
import * as m05 from "../src/data/modules/m05.ts";
import * as m06 from "../src/data/modules/m06.ts";
import { M04_PROFILES, hoSoTheoChieu } from "../src/data/modules/m04-profiles.ts";
import { M05_LOI_THE, hoSoLaBan } from "../src/data/modules/m05-profiles.ts";
import { M06_PROFILES } from "../src/data/modules/m06-profiles.ts";
import { articles } from "../src/lib/articles.ts";

const shape = (p) => {
  assert.ok(p.name && p.tagline && p.description && p.observe && p.icon && p.color);
  assert.equal(p.behaviors.length, 5); assert.equal(p.strengths.length, 3); assert.equal(p.practice.length, 3);
  assert.equal(p.understanding.length, 2); assert.equal(p.articles.length, 3);
  for (const s of p.articles) assert.ok(articles.find((a) => a.slug === s), `thiếu bài ${s}`);
};

test("mọi hồ sơ đủ phần như bài 20 câu và bài viết liên quan có thật", () => {
  for (const set of [M04_PROFILES, M06_PROFILES]) for (const p of Object.values(set)) {
    shape(p);
    assert.doesNotMatch(p.name, /^Người/);
  }
});

test("M04: chọn chiều nghiêng rõ nhất; gần giữa hết thì 'Ở giữa'; thiếu câu thì null chiều đó", () => {
  // tất cả 3 → ở giữa
  assert.deepEqual(m04.profilesFor(m04.traitMeans(m04.decodeResponses("3".repeat(20)))), ["o-giua"]);
  // P01,P11 (E thuận) = 5; P06,P16 (E ngược) = 1 → E rất cao, còn lại 3
  const code = "5" + "3".repeat(4) + "1" + "3".repeat(4) + "5" + "3".repeat(4) + "1" + "3".repeat(4);
  assert.deepEqual(m04.profilesFor(m04.traitMeans(m04.decodeResponses(code))), ["E-hi"]);
  const missing = m04.traitMeans(m04.decodeResponses("x" + "3".repeat(19)));
  assert.equal(missing.E, null);
  assert.equal(m04.decodeResponses("0".repeat(20)), null);
  for (const t of ["E", "A", "C", "N", "I"]) for (const d of ["hi", "lo"]) assert.ok(M04_PROFILES[`${t}-${d}`]);
});

test("M04: hòa hai chiều nêu cả hai tên, từ ba chiều gọi chung; 20 câu cùng một mức thì không vẽ", () => {
  const hai = hoSoTheoChieu(["N-lo", "I-lo"]);
  assert.equal(hai.name, "Tâm trạng khá êm, và thích điều cụ thể");
  assert.ok(hai.practice.length === 3 && hai.articles.length === 3);
  const ba = hoSoTheoChieu(["A-hi", "N-lo", "I-hi"]);
  assert.equal(ba.name, "Nhiều chiều cùng rõ như nhau");
  assert.equal(ba.tagline, "Dễ cảm được lòng người khác, tâm trạng khá êm và thích tưởng tượng");
  for (const k of "1245") assert.equal(m04.cungMotMuc(m04.decodeResponses(k.repeat(20))), true);
  assert.equal(m04.cungMotMuc(m04.decodeResponses("3".repeat(20))), false);
  assert.equal(m04.cungMotMuc(m04.decodeResponses("4".repeat(19) + "5")), false);
  assert.deepEqual([3, 3.25, 3.5, 2.25, 2, 5].map(m04.mucNghieng), ["ở giữa", "ở giữa", "hơi nghiêng", "hơi nghiêng", "nghiêng rõ", "nghiêng rõ"]);
});

test("M05: gọi tên theo thẻ ưu tiên; mọi thẻ đều có lời, việc nhỏ và bài viết có thật", () => {
  assert.deepEqual(Object.keys(M05_LOI_THE), m05.M05_CARDS.map((c) => c.id));
  for (const l of Object.values(M05_LOI_THE)) for (const a of l.articles) assert.ok(articles.find((x) => x.slug === a), a);
  const p = hoSoLaBan(["SD", "SE", "BE"], ["SD", "BE"]);
  assert.equal(p.name, "Bạn đang ưu tiên Tự\u00a0chủ và Chăm\u00a0sóc");
  assert.equal(p.tagline, "Lúc này, bạn muốn được tự quyết cách sống của mình, và muốn những người gần mình được bình an.");
  assert.equal(p.understanding.length, 0);
  const keo = hoSoLaBan(["SD", "ST", "SE"], ["SD", "ST", "SE"]);
  assert.equal(keo.understanding[0].title, "Khi Tự chủ và Khám phá đi cùng An toàn");
  assert.match(hoSoLaBan(["AC", "UN"], ["AC", "UN"]).understanding[0].body, /^Có lúc lo cho mục tiêu/);
  assert.equal(hoSoLaBan(["SE", "CO", "BE"], []).name, "Bạn đang coi trọng An\u00a0toàn, Quy\u00a0tắc\u00a0chung và Chăm\u00a0sóc");
  assert.equal(hoSoLaBan(["SD", "ST", "SE", "BE"], []).name, "Bạn đang coi trọng nhiều điều cùng lúc");
  assert.equal(hoSoLaBan([], []), null);
  const code = m05.encodeChoices(["SD", "SE", "UN"], ["UN"]);
  assert.equal(code, "1000010002");
  assert.deepEqual(m05.decodeChoices(code), { selected: ["SD", "SE", "UN"], priorities: ["UN"] });
  assert.equal(m05.decodeChoices("2222000000"), null);
});

test("M05: một thẻ dài bằng nhau ở mọi hướng, không thiên về hướng ít thẻ", () => {
  const doan = (ds) => Object.fromEntries(m05.computeCompass(ds, []).directions.map((d) => [d.key, d.doan]));
  assert.deepEqual(doan(["SD", "AC", "SE", "BE"]), { mo: 1, "khang-dinh": 1, giu: 1, vuot: 1 });
  assert.deepEqual(doan(["HE"]), { mo: 0.5, "khang-dinh": 0.5, giu: 0, vuot: 0 });
  assert.equal(Object.values(doan(m05.M05_CARDS.map((c) => c.id))).reduce((a, b) => a + b), 10);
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
