import test from "node:test";
import assert from "node:assert/strict";
import {
  M02_ITEMS, M02_CORE_ITEMS, computeAround, tenSatBen, M02_SCALE, M02_DIMENSIONS, M02_VERSION, M02_INSTRUCTION,
  computeOutcome, levelOf, pickTold, toldSentence, validateResult, encodeResponses, decodeResponses,
} from "../src/data/modules/m02.ts";
import { M02_PROFILES, M02_CARE_NOTE, M02_SAME_LEVEL_NOTE, M02_RESULT_TEXT, M02_AROUND_TEXT } from "../src/data/modules/m02-profiles.ts";

const r = (code) => decodeResponses(code);
const outcome = (code) => computeOutcome(r(code));

// 12 câu bản 3, đúng thứ tự và đúng chữ Hằng duyệt 14/12.
const APPROVED = [
  ["Mình nhận ra mình đang bực qua cơ thể, như nóng mặt hay tim đập nhanh.", "nhan-dien"],
  ["Khi đọc một tin nhắn làm mình bực, mình đợi bình tĩnh lại rồi mới trả lời.", "khoang-dung"],
  ["Khi buồn, mình cho phép mình ngồi yên với nỗi buồn một lúc.", "don-nhan"],
  ["Khi buồn mấy ngày liền, mình chủ động làm việc giúp mình nhẹ hơn, như đi bộ hay trò chuyện.", "dieu-chinh"],
  ["Khi thấy khó chịu trong lòng, mình gọi được đúng tên: buồn, lo, giận hay xấu hổ.", "nhan-dien"],
  ["Khi mình làm hỏng việc gì đó, mình nói với bản thân nhẹ nhàng như nói với một người bạn thân.", "don-nhan"],
  ["Khi rất muốn mua một món không cần gấp, mình để qua hôm sau rồi mới quyết.", "khoang-dung"],
  ["Khi làm gì đó cho đỡ buồn, như lướt điện thoại hay ăn vặt, mình để ý xem có nhẹ hơn không.", "dieu-chinh"],
  ["Khi vừa mừng vừa lo về cùng một chuyện, như bắt đầu việc mới, mình nhận ra cả hai cảm xúc.", "nhan-dien"],
  ["Khi sắp to tiếng với người nhà, mình dừng lại vài giây rồi mới nói tiếp.", "khoang-dung"],
  ["Khi làm xong một việc khó, mình dành chút thời gian để vui với điều đó.", "don-nhan"],
  ["Khi có chuyện bực với ai đó, mình chọn nói ngay hay để sau, tùy người và tùy lúc.", "dieu-chinh"],
  // 3 câu chị Hằng duyệt 29/12.
  ["Khi nói chuyện, mình nhận ra người kia đang không ổn dù họ chưa nói ra.", "nguoi-xung-quanh"],
  ["Khi ai đó bực với mình, mình hỏi xem chuyện gì đang xảy ra với họ trước khi đáp lại.", "nguoi-xung-quanh"],
  ["Mình chọn lúc và cách nói hợp với tâm trạng của người nghe.", "nguoi-xung-quanh"],
];

test("15 câu đúng chữ, đúng thứ tự, đúng chiều", () => {
  assert.deepEqual(M02_ITEMS.map((i) => [i.text, i.dimension]), APPROVED);
});
test("tên chiều mới: Nhận diện, Đón nhận, Khoảng dừng, Điều chỉnh; mỗi chiều 3 câu", () => {
  assert.deepEqual(M02_DIMENSIONS.map((d) => d.label), ["Nhận diện", "Đón nhận", "Khoảng dừng", "Điều chỉnh"]);
  for (const d of M02_DIMENSIONS) assert.equal(M02_ITEMS.filter((i) => i.dimension === d.key).length, 3);
});
test("hướng dẫn mỗi màn đúng chữ; thang 0–4 giữ nguyên", () => {
  assert.equal(M02_INSTRUCTION, "Nghĩ về 7 ngày gần đây. Chọn mức gần với bạn nhất. Không có đáp án đúng.");
  assert.deepEqual(M02_SCALE.map((s) => s.value), [0, 1, 2, 3, 4]);
});
test("ngưỡng mức: dưới 1,5 / từ 1,5 đến 2,5 / trên 2,5", () => {
  assert.equal(levelOf(1.49), "it-khi");
  assert.equal(levelOf(1.5), "luc-co-luc-khong");
  assert.equal(levelOf(2.5), "luc-co-luc-khong");
  assert.equal(levelOf(2.51), "thuong");
});
test("chiều cần ít nhất 2 trên 3 câu", () => {
  // Bỏ 2 câu Nhận diện (Q01, Q05): chiều đó không đủ, không gọi tên.
  const o = outcome("x222x2222222");
  assert.equal(o.dimensions.find((d) => d.key === "nhan-dien").mean, null);
  assert.equal(o.enough, false);
  assert.equal(o.profile, null);
  // Bỏ 1 câu: vẫn đủ.
  assert.equal(outcome("x22222222222").enough, true);
});
test("phía Thấy hơn Giữ nhịp từ 2 điểm: Thấy mưa mà chưa kịp che", () => {
  // Thấy (Q1,3,5,6,9,11) = 3 mỗi câu = 18; Giữ nhịp = 2 mỗi câu = 12.
  assert.equal(outcome("323233223232").profile, "thay-mua-chua-kip-che");
});
test("chênh từ 4 điểm và phía yếu dưới 75% mới gọi theo phía (15/12)", () => {
  // Thấy 16, Giữ 12 → gọi theo phía Thấy.
  assert.equal(outcome("323233222222").profile, "thay-mua-chua-kip-che");
  // Thấy 15, Giữ 12 → chênh 3 → mức chung 2,25 → Trời đang đổi.
  assert.equal(outcome("323232222222").profile, "troi-dang-doi");
  // Thấy 24, Giữ 18 (75%) → phía yếu không dưới 75% → mức chung → Thấy mây từ xa.
  assert.equal(outcome("434344334343").profile, "thay-may-tu-xa");
});
test("phía Giữ nhịp hơn: Đi trong sương", () => {
  assert.equal(outcome("131311131313").profile, "di-trong-suong");
});
test("mức chung: thường / lúc có lúc không / ít khi", () => {
  assert.equal(outcome("444444444444").profile, "thay-may-tu-xa");
  assert.equal(outcome("222222222222").profile, "troi-dang-doi");
  assert.equal(outcome("000000000000").profile, "mua-den-bat-chot");
});
test("có câu bỏ qua: hai phía quy về 6 câu để so", () => {
  // Thấy: 5 câu × 4 (bỏ Q01) → 24; Giữ nhịp: 6 câu × 2 → 12.
  assert.equal(outcome("x24244224242").profile, "thay-mua-chua-kip-che");
});
test("chọn cùng một mức cho 11 hoặc 12 câu thì có dòng nhắc", () => {
  assert.equal(outcome("333333333333").sameLevelEverywhere, true);
  assert.equal(outcome("333333333331").sameLevelEverywhere, true);
  assert.equal(outcome("333333333311").sameLevelEverywhere, false);
  assert.equal(M02_SAME_LEVEL_NOTE, "Bạn chọn gần như cùng một mức cho mọi câu, nên kết quả chưa tách rõ các phần.");
});
test("5 kết quả đúng tên, câu để nhớ và việc thử 7 ngày", () => {
  const want = {
    "thay-may-tu-xa": ["Thấy mây từ xa", "Bạn thường thấy cảm xúc đến và giữ được nhịp của mình.", "Khi dừng lại được trước một phản ứng, mình ghi lại điều gì đã giúp."],
    "thay-mua-chua-kip-che": ["Thấy mưa mà chưa kịp che", "Bạn biết mình đang cảm thấy gì, nhưng lúc cảm xúc lên cao vẫn dễ bị cuốn.", "Khi muốn trả lời tin nhắn lúc đang bực, mình sẽ đợi 10 hơi thở."],
    "di-trong-suong": ["Đi trong sương", "Bạn giữ được bình tĩnh và làm tiếp, nhưng ít khi gọi tên được mình đang cảm thấy gì.", "Mỗi tối, mình chọn một từ cho cảm xúc rõ nhất trong ngày, kể cả 'không rõ'."],
    "troi-dang-doi": ["Trời đang đổi", "Có lúc bạn thấy rõ và giữ được nhịp, có lúc thì chưa.", "Tối nay, nhớ lại một lúc bạn vẫn bình tĩnh được và một lúc cảm xúc cuốn bạn đi. Ghi lại lúc đó bạn đang mệt, đang vội hay đang ở cạnh ai."],
    "mua-den-bat-chot": ["Cơn mưa mùa hạ", "7 ngày qua, cảm xúc thường đến nhanh và khó gọi tên. Đây là chuyện của tuần này, không phải con người bạn.", "Khi thấy khó chịu, mình chỉ cần gõ một từ vào ghi chú."],
  };
  assert.deepEqual(Object.keys(M02_PROFILES).sort(), Object.keys(want).sort());
  for (const [k, [name, remember, tryWeek]] of Object.entries(want)) {
    assert.equal(M02_PROFILES[k].name, name);
    assert.equal(M02_PROFILES[k].remember, remember);
    assert.equal(M02_PROFILES[k].tryWeek, tryWeek);
  }
  assert.equal(M02_CARE_NOTE, "Nếu bạn đang thấy quá sức, hãy nói chuyện với một người bạn tin hoặc chuyên gia.");
});
test("% mỗi chiều = trung bình / 4 × 100; chữ kết quả không có x/100", () => {
  const o = outcome("4x3222013440");
  // Nhận diện 4,2,3 · Đón nhận 3,2,4 · Khoảng dừng 0,4 (bỏ 1 câu) · Điều chỉnh 2,1,0
  assert.deepEqual(o.dimensions.map((d) => d.percent), [75, 75, 50, 25]);
  assert.equal(outcome("x222x2222222").dimensions[0].percent, null);
  const visible = JSON.stringify({ M02_PROFILES, M02_RESULT_TEXT });
  assert.doesNotMatch(visible, /\/100|điểm số/);
  for (const code of ["444444444444", "000000000000", "323233223232", "x24244224242"]) {
    for (const t of pickTold(r(code))) assert.doesNotMatch(t.text, /\d/);
  }
});
test("Bạn đã kể: 3 câu, lấy câu cao nhất và thấp nhất, theo thứ tự câu hỏi", () => {
  const told = pickTold(r("402222222222"));
  assert.equal(told.length, 3);
  assert.equal(told[0].itemId, "Q01");
  assert.equal(told[1].itemId, "Q02");
  assert.equal(told[0].text, "Bạn gần như luôn nhận ra mình đang bực qua cơ thể, như nóng mặt hay tim đập nhanh.");
  assert.equal(told[1].text, "Khi đọc một tin nhắn làm bạn bực, bạn hầu như không đợi bình tĩnh lại rồi mới trả lời.");
});
test("vế câu của cả 12 câu ghép được với mọi mức", () => {
  for (const item of M02_CORE_ITEMS) for (const v of [0, 1, 2, 3, 4]) {
    const s = toldSentence(item, v);
    assert.match(s, /^[A-ZĐ].*\.$/u);
    assert.doesNotMatch(s, /mình bực, bạn|  /);
  }
});
test("mã link: mã hóa rồi giải mã giữ nguyên; mã sai bị từ chối", () => {
  const code = "01234x432104";
  assert.equal(encodeResponses(r(code)), code);
  assert.equal(decodeResponses("0123"), null);
  assert.equal(decodeResponses("01234543210x"), null);
});
test("validateResult: chấp nhận bản ghi bản 3, từ chối bản cũ", () => {
  const rec = { moduleId: "M02", version: M02_VERSION, sessionId: "s", startedAt: "a", completedAt: "b", entryContext: "web", responses: r("012340123401") };
  assert.equal(validateResult(rec), true);
  assert.equal(validateResult({ ...rec, version: "0.2" }), false);
});
test("3 câu Với người xung quanh không đổi tên kết quả, dòng nhắc hay tên sát bên", () => {
  let seed = 7;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  for (let n = 0; n < 500; n++) {
    const core = Array.from({ length: 12 }, () => "01234x"[Math.floor(rand() * 6)]).join("");
    for (const duoi of ["000", "444", "xxx", "024"]) {
      assert.deepEqual(outcome(core + duoi), outcome(core));
      assert.equal(tenSatBen(r(core + duoi)), tenSatBen(r(core)));
    }
  }
});
test("phần Với người xung quanh: ngưỡng thấp, câu bỏ qua, kết quả 12 câu cũ", () => {
  const c = "222222222222";
  assert.equal(computeAround(r(c)), null);
  assert.deepEqual(computeAround(r(c + "000")), { percent: 0, level: "it-khi", low: true });
  assert.deepEqual(computeAround(r(c + "211")), { percent: 33, level: "it-khi", low: true });
  assert.equal(computeAround(r(c + "21x")).low, false); // đúng 1,5
  assert.deepEqual(computeAround(r(c + "444")), { percent: 100, level: "thuong", low: false });
  assert.deepEqual(computeAround(r(c + "0xx")), { percent: null, level: null, low: false });
  assert.doesNotMatch(JSON.stringify(M02_AROUND_TEXT), /\d/);
});
test("link và bản ghi 12 câu cũ vẫn mở được; độ dài khác bị từ chối", () => {
  for (const code of ["01234x432104", "01234x432104x21"]) {
    assert.equal(encodeResponses(r(code)), code);
    assert.equal(validateResult({ moduleId: "M02", version: M02_VERSION, sessionId: "s", completedAt: "b", responses: r(code) }), true);
  }
  assert.equal(decodeResponses("0123401234012"), null);
  assert.equal(decodeResponses("0123401234012340"), null);
});
