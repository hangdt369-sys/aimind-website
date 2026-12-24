import test from "node:test";
import assert from "node:assert/strict";
import { kiemLoiNhan, laDienThoaiHopLe, laEmailHopLe } from "../src/lib/nhan-aimind.ts";
import { SAN_PHAM } from "../src/data/cua-hang.ts";
import { existsSync, readFileSync } from "node:fs";

const SP = ["gua-sha"];
const dung = { nhan: "Cho mình hỏi", lienHe: "ban@example.com", dongY: true };

test("lời nhắn đủ thông tin thì qua, tên bị bỏ xuống dòng", () => {
  const r = kiemLoiNhan({ ...dung, ten: "An\r\nBcc: x@y.z" }, SP);
  assert.equal(r.ok, true);
  assert.equal(r.tin.ten, "An Bcc: x@y.z");
  assert.equal(r.tin.laEmail, true);
});

test("thiếu lời nhắn, liên hệ sai, chưa đồng ý thì báo đúng chỗ", () => {
  assert.equal(kiemLoiNhan({ ...dung, nhan: " " }, SP).loi, "nhan");
  assert.equal(kiemLoiNhan({ ...dung, lienHe: "abc" }, SP).loi, "lienHe");
  assert.equal(kiemLoiNhan({ ...dung, dongY: "true" }, SP).loi, "dongY");
  assert.equal(kiemLoiNhan(null, SP).ok, false);
});

test("đặt hàng không bắt buộc lời nhắn, sản phẩm lạ bị bỏ qua", () => {
  assert.equal(kiemLoiNhan({ ...dung, nhan: "", sanPham: "gua-sha" }, SP).tin.sanPham, "gua-sha");
  assert.equal(kiemLoiNhan({ ...dung, nhan: "", sanPham: "la" }, SP).loi, "nhan");
});

test("số điện thoại và email", () => {
  for (const s of ["0901234567", "+84 901 234 567", "090.123.4567"]) assert.ok(laDienThoaiHopLe(s), s);
  for (const s of ["12345", "09012345678901", "0901x34567"]) assert.ok(!laDienThoaiHopLe(s), s);
  assert.ok(!laEmailHopLe("a@b.com\nBcc: c@d.com"));
});

test("mỗi sản phẩm có ảnh, bài chuyên sâu, cách dùng và lưu ý an toàn", () => {
  for (const x of SAN_PHAM) {
    for (const a of x.anh) assert.ok(existsSync(`public${a.src}`), a.src);
    const bai = JSON.parse(readFileSync(`content/cham-soc/${x.baiViet}.json`, "utf8"));
    assert.ok(bai.khoi.some((k) => k.loai === "buoc"));
    assert.ok(bai.khoi.some((k) => k.loai === "h" && k.text.startsWith("Khi nào nên để")));
  }
});

test("chỉ được bán khi đã có giá, đủ thông số và ảnh thật", () => {
  for (const x of SAN_PHAM.filter((y) => y.trangThai === "dang-ban")) {
    assert.ok(x.gia > 0 && Object.values(x.thongSo).every(Boolean) && x.anh.every((a) => a.that), x.slug);
  }
});
