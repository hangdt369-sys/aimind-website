import test from "node:test";
import assert from "node:assert/strict";
import { CAP_TRANG, hienNutNgonNgu, ngonNguCua, trangTuongUng } from "../src/data/ngon-ngu.ts";

test("đổi ngôn ngữ đi và về đúng trang", () => {
  for (const c of CAP_TRANG) {
    assert.equal(trangTuongUng(c.vi, "en"), c.en);
    assert.equal(trangTuongUng(c.en, "vi"), c.vi);
  }
});

test("trang chưa dịch thì về trang chủ tiếng Anh", () => {
  assert.equal(trangTuongUng("/thu-vien", "en"), "/en");
  assert.equal(ngonNguCua("/english"), "vi");
});

test("không hiện nút VI/EN khi đang làm bài khám phá", () => {
  assert.equal(hienNutNgonNgu("/kham-pha/ban-do-noi-tam"), false);
  assert.equal(hienNutNgonNgu("/kham-pha"), true);
});
