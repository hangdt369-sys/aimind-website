import test from "node:test";
import assert from "node:assert/strict";
import { articles } from "../src/lib/articles.ts";
import { dangNangLong } from "../src/lib/loi-nang.ts";
import { CHU_DE, boDau, timBai } from "../src/lib/tim-bai.ts";

const ds = [
  ...["gua-sha", "con-lan-massage", "chai-kho", "luoc-massage-da-dau"].map((s) => ({ href: `/than/cham-soc/${s}`, title: s, tag: "Chăm sóc cơ thể", doc: "", tomTat: "" })),
  ...articles.map((a) => ({ href: `/kien-thuc/bai-viet/${a.slug}`, title: a.title, tag: a.tag, doc: a.readTime, tomTat: a.excerpt })),
];
const dau = (q) => timBai(ds, q).bai[0]?.href ?? "";

test("bỏ dấu tiếng Việt", () => assert.equal(boDau("  Đặt  RANH giới? "), "dat ranh gioi"));

test("có dấu và không dấu đều ra đúng bài", () => {
  for (const q of ["ranh giới", "ranh gioi", "RANH GIỚI"]) assert.match(dau(q), /ranh-gioi/, q);
  for (const q of ["mất ngủ", "mat ngu"]) assert.match(dau(q), /giac-ngu/, q);
});

test("chữ gõ kiểu tách dấu (NFD) vẫn ra", () => assert.match(dau("giấc ngủ".normalize("NFD")), /giac-ngu/));

test("lời đời thường không có trong tiêu đề vẫn ra bài", () => {
  for (const q of ["sếp", "chia tay", "từ chối", "vai gáy", "điện thoại", "tôi hay bị mất ngủ"]) assert.ok(timBai(ds, q).bai.length, q);
});

test("kèm bài trắc nghiệm hợp chủ đề", () => {
  assert.deepEqual(timBai(ds, "mất ngủ").kham, ["nhip-co-the"]);
  assert.deepEqual(timBai(ds, "ranh giới").kham, []);
});

test("ô trống trả đủ bài, lời lạ trả danh sách rỗng", () => {
  assert.equal(timBai(ds, " ").bai.length, ds.length);
  assert.equal(timBai(ds, "zzzz").bai.length, 0);
});

test("mọi bài đều thuộc đúng một chủ đề", () => {
  for (const b of ds) assert.equal(CHU_DE.filter((c) => c.tag.includes(b.tag)).length, 1, b.tag);
});

test("nhận ra lời nặng lòng, không báo nhầm", () => {
  for (const q of ["tự tử", "tu tu", "em không muốn sống nữa", "Tôi muốn chết", "I want to die", "I don't want to live"]) assert.equal(dangNangLong(q), true, q);
  for (const q of ["tự trọng", "từ từ", "tu trong", "thư viện", "I want to live", "cắt tay áo".slice(4)]) assert.equal(dangNangLong(q), false, q);
});
