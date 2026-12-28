import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { articles } from "../src/lib/articles.ts";
import { anhCuaBai } from "../src/data/anh-bai-viet.ts";

const thuMuc = "content/bai-viet";
const slugSau = readdirSync(thuMuc).filter((x) => x.endsWith(".json")).map((x) => x.slice(0, -5));

test("bài để trống sections phải có bản sâu, và ngược lại", () => {
  const trong = articles.filter((a) => a.sections.length === 0).map((a) => a.slug);
  assert.deepEqual(trong.sort(), [...slugSau].sort());
});

test("bản sâu có đủ ảnh, nguồn, hỏi đáp và liên kết trong trang không gãy", () => {
  const duong = new Set(articles.map((a) => `/kien-thuc/bai-viet/${a.slug}`));
  for (const slug of slugSau) {
    const bai = JSON.parse(readFileSync(`${thuMuc}/${slug}.json`, "utf8"));
    const anh = anhCuaBai(slug);
    assert.deepEqual([anh.src, anh.alt], [bai.anhBia.src, bai.anhBia.alt], slug);
    const hinh = [anh.src, anh.nho, anh.chiaSe, ...bai.khoi.filter((k) => k.src).map((k) => k.src)];
    for (const h of hinh) assert.ok(existsSync(`public${h}`), h);
    for (const k of bai.khoi.filter((x) => x.src)) assert.ok(k.alt.length > 20, `${slug}: ${k.src}`);
    assert.ok(bai.hoiDap.length >= 3 && bai.nguonNhom.every((n) => n.ds.length > 0), slug);
    for (const [, d] of JSON.stringify(bai.khoi).matchAll(/\]\((\/[^)]*)\)/g)) assert.ok(duong.has(d), `${slug}: ${d}`);
    const a = articles.find((x) => x.slug === slug);
    assert.ok(a.seoTitle.length < 60 && a.seoDescription.length >= 120 && a.seoDescription.length <= 155, slug);
    assert.equal(a.readTime, `${bai.phut} phút`);
  }
});
