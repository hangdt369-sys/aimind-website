import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { CAP_BAI, CAP_TRANG, hienNutNgonNgu, hienThanhDuoi, nenMoiTiengAnh, ngonNguCua, trangTuongUng } from "../src/data/ngon-ngu.ts";
import { BAI_VIET_EN } from "../src/data/cham-soc-chu.ts";

test("đổi ngôn ngữ đi và về đúng trang", () => {
  for (const c of CAP_TRANG) {
    assert.equal(trangTuongUng(c.vi, "en"), c.en);
    assert.equal(trangTuongUng(c.en, "vi"), c.vi);
  }
});

test("trang chưa dịch thì về trang chủ tiếng Anh", () => {
  assert.equal(trangTuongUng("/blog", "en"), "/en");
  assert.equal(ngonNguCua("/english"), "vi");
});

test("không hiện nút VI/EN khi đang làm bài khám phá", () => {
  assert.equal(hienNutNgonNgu("/kham-pha/ban-do-noi-tam"), false);
  assert.equal(hienNutNgonNgu("/kham-pha"), true);
});

test("thanh bấm nhanh ẩn khi làm bài, xem kết quả, thực hành và trong vũ trụ", () => {
  for (const p of ["/kham-pha/nhip-co-the", "/kham-pha/ket-qua", "/en/explore/inner-map", "/thuc-hanh", "/en/practice", "/vu-tru"]) {
    assert.equal(hienThanhDuoi(p), false, p);
  }
  for (const p of ["/", "/kham-pha", "/thu-vien", "/en", "/en/explore"]) assert.equal(hienThanhDuoi(p), true, p);
});

test("mời xem tiếng Anh: chỉ khi máy không có tiếng Việt và ở ngoài Việt Nam", () => {
  assert.equal(nenMoiTiengAnh(["en-US", "en"], "America/New_York"), true);
  assert.equal(nenMoiTiengAnh(["de-DE"], "Europe/Berlin"), true);
  assert.equal(nenMoiTiengAnh(["en-US", "vi"], "America/Los_Angeles"), false, "người Việt ở nước ngoài");
  assert.equal(nenMoiTiengAnh(["en-US"], "Asia/Ho_Chi_Minh"), false, "máy tiếng Anh ở Việt Nam");
  assert.equal(nenMoiTiengAnh([], "UTC"), false);
});

const doc = (thuMuc) => readdirSync(thuMuc).map((f) => JSON.parse(readFileSync(`${thuMuc}/${f}`, "utf8")));

test("bài tiếng Anh: khớp cặp địa chỉ, cùng khối, cùng nguồn với bài gốc", () => {
  const goc = doc("content/cham-soc");
  const anh = doc("content/cham-soc-en");
  assert.deepEqual(
    [
      ...anh.map((b) => `/than/cham-soc/${b.goc} /en/articles/${b.slug}`),
      ...doc("content/bai-viet-en").map((b) => `/kien-thuc/bai-viet/${b.goc} /en/articles/${b.slug}`),
    ].sort(),
    CAP_BAI.map((c) => `${c.vi} ${c.en}`).sort(),
  );
  for (const b of anh) {
    const g = goc.find((x) => x.slug === b.goc);
    assert.deepEqual(b.khoi.map((k) => k.loai), g.khoi.map((k) => k.loai), b.slug);
    for (const n of ["nguonDong", "nguonNay"]) assert.deepEqual(b[n].map((x) => x.url), g[n].map((x) => x.url), b.slug);
    assert.equal(b.hoiDap.length, g.hoiDap.length);
  }
});

test("bài Thư viện tiếng Anh: cùng khối, cùng nguồn với bài gốc, ảnh có thật, liên kết đúng", () => {
  const goc = doc("content/bai-viet");
  const diaChiEn = CAP_BAI.map((c) => c.en);
  for (const b of doc("content/bai-viet-en")) {
    const g = goc.find((x) => x.slug === b.goc);
    assert.deepEqual(b.khoi.map((k) => k.loai), g.khoi.map((k) => k.loai), b.slug);
    const url = (x) => x.nguonNhom.flatMap((n) => n.ds.map((d) => d.url));
    assert.deepEqual(url(b), url(g), b.slug);
    assert.equal(b.hoiDap.length, g.hoiDap.length);
    const anh = [b.anhBia.src, b.anhBia.src.replace(/\.jpg$/, "-share-en.jpg"), ...b.khoi.flatMap((k) => (k.src ? [k.src] : []))];
    for (const a of anh) assert.ok(existsSync(`public${a}`), a);
    for (const [, chu, den] of JSON.stringify(b.khoi).matchAll(/\[([^\]"]+)\]\((\/[^)]*)\)/g)) {
      if (den.startsWith("/en/")) assert.ok(diaChiEn.includes(den), den);
      else {
        assert.match(chu, /in Vietnamese/);
        assert.ok(!CAP_BAI.some((c) => c.vi === den), `${den} đã có bản tiếng Anh`);
      }
    }
  }
});

test("mỗi bài Thư viện tiếng Anh nằm đúng một nhóm trên trang danh sách", () => {
  for (const b of doc("content/bai-viet-en")) {
    assert.equal(BAI_VIET_EN.nhomTamTri.filter((n) => n.the.includes(b.the)).length, 1, `${b.slug}: ${b.the}`);
  }
});
