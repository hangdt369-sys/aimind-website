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

import { duocVao, BIET_DANH } from "../src/lib/den-chung.ts";
const TU_DO = { DEN_CHUNG_BAT: "1", DEN_CHUNG_CHE_DO: "tu-do", KV_REST_API_URL: "https://x", KV_REST_API_TOKEN: "t", DEN_SECRET: "0123456789abcdef" };
test("chế độ tự do: không cần người duyệt, không lọc từ thô tục, vẫn chặn liên lạc và khủng hoảng", () => {
  const cfg = cauHinh(TU_DO);
  assert.ok(cfg && cfg.tuDo && cfg.nguoiDuyet === "");
  assert.equal(cauHinh({ ...TU_DO, DEN_CHUNG_CHE_DO: "" }), null, "chế độ duyệt vẫn bắt buộc có người duyệt");
  assert.equal(kiemNoiDung("Đéo hiểu sao năm nay trôi nhanh thế", { tuDo: true }).ok, true);
  assert.deepEqual(kiemNoiDung("Gọi mình 0912345678 nhé", { tuDo: true }), { ok: false, loi: "lien-he" });
  assert.deepEqual(kiemNoiDung("mình muốn chết", { tuDo: true, min: 2, max: 140 }), { ok: false, loi: "cham-soc" });
  assert.deepEqual(kiemNoiDung("chào", { min: 2, max: 140, tuDo: true }), { ok: true, text: "chào" });
});
test("mã thử nghiệm: không đặt thì ai cũng vào, đặt thì phải đúng mã", () => {
  const mo = cauHinh(TU_DO);
  assert.ok(duocVao(mo, new Headers()));
  const kin = cauHinh({ ...TU_DO, DEN_CHUNG_MA: "thu-2026" });
  assert.ok(!duocVao(kin, new Headers()));
  assert.ok(!duocVao(kin, new Headers({ "x-thu-nghiem": "sai" })));
  assert.ok(duocVao(kin, new Headers({ "x-thu-nghiem": "thu-2026" })));
});
test("24 biệt danh, khớp với số trong scene.js", () => {
  assert.equal(BIET_DANH.length, 24);
  assert.equal(new Set(BIET_DANH).size, 24);
});

import { docCuoc, docTinRieng, dungKhoaCuoc } from "../src/lib/den-chung.ts";
test("trò chuyện riêng: chỉ đúng khóa mới vào được, dữ liệu hỏng bị bỏ qua", () => {
  const khoa = taoKhoa();
  const c = docCuoc(JSON.stringify({ cid: taoId(), den: taoId(), kh: bam(khoa), a: 2, t: 1 }));
  assert.ok(c);
  assert.equal(dungKhoaCuoc(c, khoa), true);
  assert.equal(dungKhoaCuoc(c, taoKhoa()), false);
  assert.equal(docCuoc("{hỏng"), null);
  assert.equal(docTinRieng(JSON.stringify({ id: "x", ai: "z", t: 1, text: "a" })), null);
  assert.ok(docTinRieng(JSON.stringify({ id: "x", ai: "c", t: 1, text: "a" })));
});

import { khoaChuCuoc, dungKhoaChuCuoc, dangGiu, docSo, docBao } from "../src/lib/den-chung.ts";
test("giữ liên lạc: khóa chủ đèn theo từng cuộc, chỉ giữ khi cả hai cùng chọn", () => {
  const sec = "abcdefghijklmnopqrstuvwxyz";
  const k = khoaChuCuoc("abcdefghijkl", sec);
  assert.ok(khoaHopLe(k));
  assert.ok(dungKhoaChuCuoc("abcdefghijkl", k, sec));
  assert.ok(!dungKhoaChuCuoc("abcdefghijkm", k, sec));
  assert.ok(!dungKhoaChuCuoc("abcdefghijkl", k, sec + "x"));
  const c = { cid: "x", den: "y", kh: "z", a: 0, t: 0 };
  assert.ok(!dangGiu(c));
  assert.ok(!dangGiu({ ...c, giu: { k: true } }));
  assert.ok(dangGiu({ ...c, giu: { k: true, c: true } }));
});
test("số người đọc và tín hiệu: đọc được cả dạng mảng lẫn đối tượng", () => {
  assert.deepEqual(docSo(["doc", "5", "s1", "2"]), { doc: 5, s: [0, 2, 0] });
  assert.deepEqual(docSo({ s0: "1", s2: 3 }), { doc: 0, s: [1, 0, 3] });
  assert.deepEqual(docSo(null), { doc: 0, s: [0, 0, 0] });
  assert.deepEqual(docBao('{"t":1,"k":2}'), { t: 1, k: 2 });
  assert.equal(docBao("hỏng"), null);
});

import { locGoi, emailHopLe, LUU_O } from "../src/lib/den-chung.ts";
test("lưu qua email: chỉ giữ các ô được phép, chặn gói quá lớn, kiểm email", () => {
  assert.deepEqual(locGoi({ sky_planet_v1: '{"name":"A"}', aimind_manh_ghep_v1: "kết quả bài", la: "x" }), { sky_planet_v1: '{"name":"A"}' });
  assert.equal(locGoi({ aimind_test_result: "x" }), null);
  assert.equal(locGoi([1, 2]), null);
  assert.equal(locGoi({ vu_tru_den_v1: "x".repeat(70 * 1024) }), null);
  assert.ok(!LUU_O.some((k) => k.startsWith("aimind_")));
  assert.ok(emailHopLe("ban@example.com"));
  assert.ok(!emailHopLe("ban@example"));
  assert.ok(!emailHopLe("a".repeat(130) + "@x.co"));
});

test("danh sách công khai: CDN giữ vài giây, trình duyệt không lưu; có mã thử nghiệm thì không giữ", async () => {
  const { dauCongKhai } = await import("../src/lib/den-chung.ts");
  const env = { DEN_CHUNG_BAT: "1", KV_REST_API_URL: "https://x.upstash.io", KV_REST_API_TOKEN: "t", DEN_SECRET: "a".repeat(32), DEN_CHUNG_CHE_DO: "tu-do" };
  const h = dauCongKhai(cauHinh(env));
  assert.equal(h["cache-control"], "no-store");
  assert.match(h["vercel-cdn-cache-control"], /max-age=5/);
  assert.equal(dauCongKhai(cauHinh({ ...env, DEN_CHUNG_MA: "abc" }))["vercel-cdn-cache-control"], undefined);
  assert.match(dauCongKhai(null)["vercel-cdn-cache-control"], /max-age=5/);
});
