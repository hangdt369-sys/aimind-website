import test from "node:test";
import assert from "node:assert/strict";
import { kiemLoiNhan, laDienThoaiHopLe, laEmailHopLe } from "../src/lib/nhan-aimind.ts";
import { CAC_BAI } from "../src/data/cac-bai-kham-pha.ts";
import { CAU_BAT_DAU, CAU_HOI, cauGoiY, chaoLai, traLoiNgay } from "../src/data/chat.ts";

const SP = ["gua-sha"];
const dung = { nhan: "Cho mình hỏi", dienThoai: "0901 234 567", email: "ban@example.com", dongY: true };

test("lời nhắn đủ thông tin thì qua, tên bị bỏ xuống dòng", () => {
  const r = kiemLoiNhan({ ...dung, ten: "An\r\nBcc: x@y.z" }, SP);
  assert.equal(r.ok, true);
  assert.equal(r.tin.ten, "An Bcc: x@y.z");
});

test("hỏi chuyện chỉ cần email, số điện thoại có ghi thì phải đúng", () => {
  assert.equal(kiemLoiNhan({ ...dung, dienThoai: "" }, SP).ok, true);
  assert.deepEqual(kiemLoiNhan({ ...dung, dienThoai: "123", email: "" }, SP).loi, ["dienThoai", "email"]);
  assert.deepEqual(kiemLoiNhan({ ...dung, nhan: " ", dongY: "true" }, SP).loi, ["nhan", "dongY"]);
  assert.equal(kiemLoiNhan(null, SP).ok, false);
});

test("đặt hàng cần cả số điện thoại, email, họ tên và địa chỉ, không bắt buộc lời nhắn", () => {
  const datHang = { ...dung, nhan: "", sanPham: "gua-sha" };
  assert.deepEqual(kiemLoiNhan(datHang, SP).loi, ["ten", "diaChi"]);
  assert.deepEqual(kiemLoiNhan({ ...datHang, dienThoai: "" }, SP).loi, ["ten", "dienThoai", "diaChi"]);
  const r = kiemLoiNhan({ ...datHang, ten: "An", diaChi: "1 Lê Lợi", soLuong: "999" }, SP);
  assert.equal(r.tin.sanPham, "gua-sha");
  assert.equal(r.tin.soLuong, 20);
  assert.deepEqual(kiemLoiNhan({ ...datHang, sanPham: "la" }, SP).loi, ["nhan"]);
});

test("số điện thoại và email", () => {
  for (const s of ["0901234567", "+84 901 234 567", "090.123.4567", "+1 415 555 0132"]) assert.ok(laDienThoaiHopLe(s), s);
  for (const s of ["12345", "1234567890", "09012345678", "0901x34567"]) assert.ok(!laDienThoaiHopLe(s), s);
  assert.ok(!laEmailHopLe("a@b.com\nBcc: c@d.com"));
});

test("cửa hàng chưa mở thì không trang nào gợi ý hay tự trả lời câu mua hàng", () => {
  for (const p of ["/", "/than", "/thu-vien"]) {
    assert.deepEqual(cauGoiY(p, null, new Set()).map((c) => c.id), ["bat-dau", "la-gi", "mien-phi", "hoi-khac"]);
  }
  assert.equal(traLoiNgay("Đặt hàng thế nào?"), null);
});

test("câu nào cũng có gợi ý tiếp, id gợi ý đều có thật, và đi hết được các câu chung", () => {
  const chung = CAU_HOI.filter((c) => c.nhom === "chung");
  const ids = new Set(chung.map((c) => c.id));
  for (const c of chung) assert.ok(c.tiep.length && c.tiep.every((x) => ids.has(x) && x !== c.id), c.id);
  const toi = new Set(["bat-dau", "la-gi", "mien-phi", "hoi-khac"]);
  for (const id of toi) chung.find((c) => c.id === id).tiep.forEach((x) => toi.add(x));
  assert.deepEqual([...ids].filter((x) => !toi.has(x)), []);
  assert.ok(cauGoiY("/", "bat-dau", new Set(["bat-dau"])).length <= 4);
});

test("nút chọn bài test ghi đúng thời lượng trong danh mục", () => {
  for (const l of CAU_BAT_DAU.luaChon.filter((x) => x.href.startsWith("/kham-pha/"))) {
    const bai = CAC_BAI.find((b) => b.href === l.href);
    assert.ok(bai.meta.endsWith(l.phu.split(", ")[1]) && l.phu.startsWith(bai.ten), l.phu);
  }
});

test("khách tự gõ câu thường gặp thì trả lời ngay", () => {
  const ca = {
    "bat-dau": ["mình nên bắt đầu từ đâu", "khong biet bat dau tu dau"],
    "la-gi": ["AIMIND là gì vậy", "trang web này là gì"],
    "mien-phi": ["Làm bài test có mất phí không?", "có mất tiền không ạ", "test nay mien phi ha"],
    email: ["Mình chưa nhận được email", "không thấy mail kết quả"],
    "chinh-xac": ["test này có chính xác không", "kết quả có đáng tin không"],
    "ai-doc": ["thông tin của mình có được bảo mật không", "có ai đọc được câu trả lời không"],
    "lam-lai": ["làm lại bài test được không"],
    "ai-tra-loi": ["đang chat với người thật hay robot"],
  };
  for (const [id, ds] of Object.entries(ca)) for (const x of ds) assert.equal(traLoiNgay(x)?.id, id, x);
});

test("chuyện riêng thì để người trả lời, không trả lời bằng câu soạn sẵn", () => {
  for (const x of [
    "Mình buồn quá, không biết nói với ai", "Mình không biết làm gì với chồng mình", "Mình không có email",
    "Dạo này mình hay cãi nhau với mẹ", "Mình mới vào công ty mà áp lực quá", "Gua sha giá bao nhiêu tiền",
    "Mình muốn hợp tác với AIMIND", "Mình bị mất tiền nên stress lắm", "Mình muốn được tư vấn",
  ]) { assert.equal(traLoiNgay(x), null, x); assert.equal(chaoLai(x), null, x); }
});

test("chào và cảm ơn thì chào lại", () => {
  for (const x of ["hi", "Xin chào", "Chào bạn", "chào shop ạ".replace(" ạ", ""), "Cảm ơn bạn nhiều", "ok cảm ơn"]) assert.ok(chaoLai(x), x);
});
