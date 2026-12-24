import test from "node:test";
import assert from "node:assert/strict";
import {
  M03_ITEMS, M03_SCALE, M03_DIMENSIONS, M03_LAYERS, M03_VERSION, M03_REVERSED,
  validateResult, hasAnyData,
} from "../src/data/modules/m03.ts";

const ORDER = ["N01","L01","S01","D01","N02","S02","L02","D02","N03","S03","L03","D03"];
const mk = (vals) => ORDER.map((id, i) => ({ itemId: id, value: vals[i] ?? null, ...((vals[i] ?? null) === null ? { skipReason: "skipped" } : {}) }));
const result = (responses) => ({ moduleId: "M03", version: M03_VERSION, sessionId: "s", startedAt: "a", completedAt: "b", entryContext: "web", responses });

test("đúng 12 câu, đúng ID và thứ tự xen kẽ 4 chiều", () => {
  assert.deepEqual(M03_ITEMS.map((i) => i.id), ORDER);
});
test("câu chữ bản 14/12 đúng nguyên văn (kiểm vài câu)", () => {
  const t = (id) => M03_ITEMS.find((i) => i.id === id).text;
  assert.equal(t("N01"), "Sáng thức dậy, mình thấy người nhẹ nhõm, như đã được nghỉ đủ.");
  assert.equal(t("S02"), "Cuối ngày, mình vẫn còn sức cho một việc mình thích, như đọc vài trang sách hay đi dạo.");
  assert.equal(t("D03"), "Khi đã khuya mà vẫn đang xem điện thoại, mình đặt máy xuống để đi ngủ.");
});
test("mỗi chiều 3 câu; hai lớp N,S và L,D", () => {
  for (const d of M03_DIMENSIONS) assert.equal(M03_ITEMS.filter((i) => i.dimension === d.key).length, 3);
  assert.deepEqual(M03_LAYERS.map((l) => l.dimensions), [["nghi-ngoi","suc-luc"],["lang-nghe","dap-ung"]]);
});
test("không câu nào bị đảo điểm; phiên bản đã đổi khỏi 0.2", () => {
  assert.equal(M03_REVERSED.size, 0);
  assert.notEqual(M03_VERSION, "0.2");
});
test("tất cả null: không có dữ liệu", () => {
  assert.equal(hasAnyData(mk([])), false);
  assert.equal(hasAnyData(mk([0])), true);
});
test("thang 0–4 đủ 5 mức", () => {
  assert.deepEqual(M03_SCALE.map((s) => s.value), [0,1,2,3,4]);
});
test("validateResult; kết quả lưu từ bộ câu cũ (0.2) bị từ chối", () => {
  const ok = mk([1,2,3,4,0,1,2,3,4,0,1,2]);
  assert.equal(validateResult(result(ok)), true);
  assert.equal(validateResult({ ...result(ok), version: "0.2" }), false);
  assert.equal(validateResult(result([ok[1], ok[0], ...ok.slice(2)])), false);
  assert.equal(validateResult(result(ok.slice(1))), false);
});

import { computeScores, profileFor, highlights, encodeResponses, decodeResponses } from "../src/data/modules/m03.ts";
import { M03_PROFILES } from "../src/data/modules/m03-profiles.ts";
const pf = (vals) => { const r = mk(vals); return profileFor(computeScores(r), r); };

// thứ tự: N01,L01,S01,D01,N02,S02,L02,D02,N03,S03,L03,D03
test("trả lời 4 hết → Nhịp đều, 100 mỗi chiều (không đảo câu nào)", () => {
  const s = computeScores(mk(Array(12).fill(4)));
  assert.deepEqual(s.dimensions, { "nghi-ngoi": 100, "suc-luc": 100, "lang-nghe": 100, "dap-ung": 100 });
  assert.equal(pf(Array(12).fill(4)), "nhip-deu");
});
test("mệt nhưng lắng nghe → Ngọn đèn cần thêm dầu", () => {
  assert.equal(pf([0,4,0,4,0,0,4,4,0,0,4,4]), "can-them-dau");
});
test("còn sức nhưng ít lắng nghe → Đôi chân quen đường (mã quan-tinh)", () => {
  const k = pf([4,0,4,0,4,4,0,0,4,4,0,0]);
  assert.equal(k, "quan-tinh");
  assert.equal(M03_PROFILES[k].name, "Đôi chân quen đường");
});
test("mệt và ít lắng nghe → Tiếng thì thầm của cơ thể (mã tin-hieu-chim)", () => {
  const k = pf(Array(12).fill(0));
  assert.equal(k, "tin-hieu-chim");
  assert.equal(M03_PROFILES[k].name, "Tiếng thì thầm của cơ thể");
});
test("15/12: chọn Thỉnh thoảng cả 12 câu không còn ra Nhịp đều (ngưỡng trên 2,5)", () => {
  // 22/12: cả hai lớp quanh "Thỉnh thoảng" → Nhịp đang lưng chừng, không nói cơ thể đang mệt.
  assert.equal(pf(Array(12).fill(2)), "lung-chung");
  assert.equal(M03_PROFILES["lung-chung"].name, "Nhịp đang lưng chừng");
  assert.equal(pf(Array(12).fill(3)), "nhip-deu");
});
test("22/12: lưng chừng chỉ khi CẢ HAI lớp ở 1,5–2,5; một lớp lệch hẳn thì vẫn ra 4 kết quả cũ", () => {
  // Trạng thái 2 (giữa), tương tác 4 → Ngọn đèn cần thêm dầu như trước.
  // Thứ tự câu: N L S D N S L D N S L D.
  assert.equal(pf([2,4,2,4,2,2,4,4,2,2,4,4]), "can-them-dau");
  assert.equal(pf([4,2,4,2,4,4,2,2,4,4,2,2]), "quan-tinh");
  assert.equal(pf(Array(12).fill(1)), "tin-hieu-chim");
  assert.equal(pf(Array(12).fill(0)), "tin-hieu-chim");
});
test("15/12: mỗi chiều cần ít nhất 2 trên 3 câu mới gọi tên", () => {
  // Lắng nghe chỉ còn L01 (L02, L03 bỏ qua) → chưa gọi tên.
  assert.equal(pf([4,4,4,4,4,4,null,4,4,4,null,4]), null);
  // Lắng nghe còn 2 câu → gọi tên.
  assert.equal(pf([4,4,4,4,4,4,4,4,4,4,null,4]), "nhip-deu");
});
test("thiếu cả một lớp → chưa có hồ sơ; chiều trống là null", () => {
  const s = computeScores(mk([4,null,null,null,4,null,null,null,null,null,null,null]));
  assert.equal(pf([4,null,null,null,4,null,null,null,null,null,null,null]), null);
  assert.equal(s.dimensions["lang-nghe"], null);
});
test("chiều rõ nhất và cần để ý; bằng nhau thì không chọn", () => {
  const h = highlights(computeScores(mk([0,4,2,4,0,2,4,4,0,2,4,4])));
  assert.equal(h.strongest === "lang-nghe" || h.strongest === "dap-ung", true);
  assert.equal(h.watch, "nghi-ngoi");
  assert.deepEqual(highlights(computeScores(mk(Array(12).fill(2)))), { strongest: null, watch: null });
});
test("mã link: có chữ b ở đầu, mã hóa rồi giải mã giữ nguyên; mã cũ 12 ký tự và mã sai bị từ chối", () => {
  const r = mk([4,3,2,1,0,null,4,3,2,1,0,null]);
  const code = encodeResponses(r);
  assert.equal(code, "b43210x43210x");
  assert.deepEqual(decodeResponses(code).map((x) => x.value), r.map((x) => x.value));
  for (const bad of ["", "43210x43210x", "b43210x43210", "b5321043210xx", null, 123]) assert.equal(decodeResponses(bad), null);
});
test("đủ 5 hồ sơ (22/12 thêm Nhịp đang lưng chừng), mỗi hồ sơ đủ các phần như bài 20 câu, không chữ lâm sàng", () => {
  assert.deepEqual(Object.keys(M03_PROFILES).sort(), ["can-them-dau","lung-chung","nhip-deu","quan-tinh","tin-hieu-chim"]);
  for (const p of Object.values(M03_PROFILES)) {
    assert.ok(p.name && p.tagline && p.description && p.observe);
    assert.equal(p.behaviors.length, 5); assert.equal(p.strengths.length, 3); assert.equal(p.practice.length, 3);
    // 15/12: "Tiếng thì thầm" bỏ khối "Điều cần nói rõ" (câu sức khỏe chỉ hiện một lần ở cuối trang).
    assert.ok(p.understanding.length >= 1 && p.understanding.length <= 2); assert.equal(p.articles.length, 3);
  }
  assert.doesNotMatch(JSON.stringify(M03_PROFILES), /không phải đánh giá sức khỏe/i);
  const moi = JSON.stringify([M03_PROFILES["quan-tinh"], M03_PROFILES["tin-hieu-chim"]]);
  assert.doesNotMatch(moi, /rối loạn|bệnh|tổn thương|triệu chứng|chìm|quán tính/i);
});
