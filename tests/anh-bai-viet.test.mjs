import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { articles } from "../src/lib/articles.ts";
import { CANH_CUA_BAI, anhCuaBai } from "../src/data/anh-bai-viet.ts";

test("mỗi bài viết có tranh, có lời mô tả và tệp tranh tồn tại", () => {
  for (const a of articles) {
    const anh = anhCuaBai(a.slug);
    assert.ok(anh, a.slug);
    assert.ok(anh.alt.length > 10, a.slug);
    for (const p of [anh.src, anh.nho]) assert.ok(existsSync(`public${p}`), p);
  }
  assert.equal(Object.keys(CANH_CUA_BAI).length, articles.length);
});

test("không cảnh nào lặp quá hai bài", () => {
  const dem = {};
  for (const ma of Object.values(CANH_CUA_BAI)) dem[ma] = (dem[ma] ?? 0) + 1;
  for (const [ma, n] of Object.entries(dem)) assert.ok(n <= 2, ma);
});
