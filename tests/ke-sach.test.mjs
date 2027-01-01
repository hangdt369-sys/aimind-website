import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { KE_SACH, choCuaBai, choCuaChuDe } from "../src/data/ke-sach.ts";
import { CAP_BAI } from "../src/data/ngon-ngu.ts";
import { articles } from "../src/lib/articles.ts";

const chamSoc = readdirSync("content/cham-soc").map((t) => t.replace(".json", ""));
const moiBai = [...articles.map((a) => a.slug), ...chamSoc];
const ngan = KE_SACH.flatMap((k) => k.ngan);

test("mỗi bài nằm ở đúng một ngăn, không ngăn nào có bài lạ", () => {
  const daXep = ngan.flatMap((n) => n.bai);
  assert.deepEqual([...daXep].sort(), [...moiBai].sort());
});

test("tên mỏ neo không trùng nhau, chủ đề không lặp ở hai ngăn", () => {
  const id = ngan.map((n) => n.id);
  assert.equal(new Set(id).size, id.length);
  const href = ngan.flatMap((n) => n.chuDe.map((c) => c.href));
  assert.equal(new Set(href).size, href.length);
});

test("tra được chỗ của bài và của chủ đề", () => {
  assert.equal(choCuaBai("tuyen-uc-la-gi")?.ngan.id, "an-uong");
  assert.equal(choCuaChuDe("/tam/hieu-tam-ly/habit")?.ke.khoa, "tri");
  assert.equal(choCuaBai("khong-co"), null);
});

test("bài tiếng Anh nào cũng tìm được ngăn qua bài gốc", () => {
  for (const { vi } of CAP_BAI) assert.ok(choCuaBai(vi.split("/").pop()), vi);
});
