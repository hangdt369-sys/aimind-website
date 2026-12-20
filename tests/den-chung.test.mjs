import test from "node:test";
import assert from "node:assert/strict";
import { kiemNoiDung, cauHinh, kyDuyet, kiemKyDuyet, taoId, taoKhoa, idHopLe, khoaHopLe, bam, dungKhoa, bamIp, loaiHopLe } from "../src/lib/den-chung.ts";

test("đèn bình thường qua được, khoảng trắng được gọn lại", () => {
  const r = kiemNoiDung("  Mong mình học được cách   nghỉ ngơi mà không thấy có lỗi.  ");
  assert.deepEqual(r, { ok: true, text: "Mong mình học được cách nghỉ ngơi mà không thấy có lỗi." });
});
test("quá ngắn, quá dài, sai kiểu", () => {
  assert.equal(kiemNoiDung("ngắn").ok, false);
  assert.deepEqual(kiemNoiDung("a".repeat(241)), { ok: false, loi: "dai" });
  assert.deepEqual(kiemNoiDung(42), { ok: false, loi: "ngan" });
});
test("chặn cách liên lạc", () => {
  for (const t of ["Nhắn mình qua 0912 345 678 nhé bạn", "Email mình là ai@gmail.com nha", "Vào www.abc.vn xem thử", "Theo dõi mình @ten_minh nhé", "Kết bạn zalo với mình nhé mọi người"]) {
    assert.deepEqual(kiemNoiDung(t), { ok: false, loi: "lien-he" }, t);
  }
});
test("chặn từ thô tục nhưng không bắt nhầm chữ thường", () => {
  assert.deepEqual(kiemNoiDung("Đéo hiểu sao hôm nay mệt thế"), { ok: false, loi: "tu-ngu" });
  assert.equal(kiemNoiDung("Mình đã cố gắng rất nhiều trong năm nay").ok, true);
  assert.equal(kiemNoiDung("Admin ơi, cảm ơn vì nơi này dễ chịu").ok, true);
});
test("tín hiệu khủng hoảng: không bao giờ được lưu", () => {
  for (const t of ["Dạo này mình thật sự muốn chết cho xong", "Mình không muốn sống nữa, mệt lắm rồi", "Tối nay mình nghĩ đến chuyện tự tử", "chan song qua di thoi moi nguoi"]) {
    assert.deepEqual(kiemNoiDung(t), { ok: false, loi: "cham-soc" }, t);
  }
  // khủng hoảng thắng cả lỗi liên lạc, để luôn hiện lời chăm sóc
  assert.deepEqual(kiemNoiDung("Mình muốn chết, gọi mình 0912345678"), { ok: false, loi: "cham-soc" });
});
test("thiếu một env thì bầu trời chung tự tắt", () => {
  const du = { DEN_CHUNG_BAT: "1", KV_REST_API_URL: "https://x.upstash.io/", KV_REST_API_TOKEN: "t", DEN_NGUOI_DUYET: "a@b.vn", DEN_SECRET: "0123456789abcdef" };
  assert.equal(cauHinh(du)?.url, "https://x.upstash.io");
  for (const k of Object.keys(du)) assert.equal(cauHinh({ ...du, [k]: "" }), null, k);
  assert.equal(cauHinh({ ...du, DEN_CHUNG_BAT: "0" }), null);
  assert.equal(cauHinh({ ...du, DEN_SECRET: "ngan" }), null);
  assert.ok(cauHinh({ DEN_CHUNG_BAT: "1", UPSTASH_REDIS_REST_URL: "https://y", UPSTASH_REDIS_REST_TOKEN: "t", DEN_NGUOI_DUYET: "a@b.vn", DEN_SECRET: "0123456789abcdef" }));
});
test("link duyệt chỉ đúng với đúng đèn và đúng khóa bí mật", () => {
  const id = taoId();
  const t = kyDuyet(id, "bi-mat-dai-hon-16-ky-tu");
  assert.ok(kiemKyDuyet(id, t, "bi-mat-dai-hon-16-ky-tu"));
  assert.ok(!kiemKyDuyet(id, t, "bi-mat-khac-dai-hon-16"));
  assert.ok(!kiemKyDuyet(taoId(), t, "bi-mat-dai-hon-16-ky-tu"));
  assert.ok(!kiemKyDuyet(id, "x", "bi-mat-dai-hon-16-ky-tu"));
});
test("mã đèn, khóa xóa và kiểm khóa", () => {
  const id = taoId(), khoa = taoKhoa();
  assert.ok(idHopLe(id) && khoaHopLe(khoa));
  assert.ok(!idHopLe("../den:1") && !khoaHopLe("ngan"));
  const den = { id, type: 0, text: "x", t: 0, st: "cho", kh: bam(khoa), sig: [] };
  assert.ok(dungKhoa(den, khoa));
  assert.ok(!dungKhoa(den, taoKhoa()));
});
test("IP chỉ lưu dạng băm, đổi theo ngày", () => {
  const a = bamIp("1.2.3.4", "s".repeat(16), "2026-12-20");
  assert.ok(!a.includes("1.2.3.4"));
  assert.notEqual(a, bamIp("1.2.3.4", "s".repeat(16), "2026-12-21"));
});
test("loại đèn và tín hiệu hợp lệ", () => {
  assert.ok(loaiHopLe(4, 5) && !loaiHopLe(5, 5) && !loaiHopLe(1.5, 5) && !loaiHopLe("1", 5));
});
