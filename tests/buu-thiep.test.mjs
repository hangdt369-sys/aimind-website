import test from "node:test";
import assert from "node:assert/strict";
import { postcardSendAt, M02_POSTCARD_EMAIL, M02_COVER } from "../src/data/modules/m02-postcard.ts";

// Giờ Việt Nam = UTC+7, nên 20:00 VN = 13:00 UTC.
test("bưu thiếp hẹn 20:00 tối nay khi còn sớm", () => {
  const r = postcardSendAt(new Date("2026-12-11T06:00:00Z")); // 13:00 VN
  assert.equal(r.tonight, true);
  assert.equal(r.at.toISOString(), "2026-12-11T13:00:00.000Z");
});

test("bưu thiếp chuyển sang 20:00 tối mai khi đã muộn", () => {
  const r = postcardSendAt(new Date("2026-12-11T12:58:00Z")); // 19:58 VN
  assert.equal(r.tonight, false);
  assert.equal(r.at.toISOString(), "2026-12-12T13:00:00.000Z");
  const late = postcardSendAt(new Date("2026-12-11T16:30:00Z")); // 23:30 VN
  assert.equal(late.at.toISOString(), "2026-12-12T13:00:00.000Z");
});

test("qua nửa đêm giờ VN vẫn hẹn đúng tối cùng ngày VN", () => {
  const r = postcardSendAt(new Date("2026-12-11T18:00:00Z")); // 01:00 ngày 12 giờ VN
  assert.equal(r.tonight, true);
  assert.equal(r.at.toISOString(), "2026-12-12T13:00:00.000Z");
});

test("hẹn giờ luôn trong 72 giờ của Brevo", () => {
  for (let h = 0; h < 48; h++) {
    const now = new Date(Date.UTC(2026, 11, 11, h, 7));
    const diff = postcardSendAt(now).at.getTime() - now.getTime();
    assert.ok(diff >= 5 * 60 * 1000 && diff <= 72 * 3600 * 1000);
  }
});

test("lời thư bỏ các câu đã thống nhất cắt", () => {
  const all = JSON.stringify({ ...M02_POSTCARD_EMAIL, ...M02_COVER });
  for (const cut of ["001", "Có lẽ điều đáng", "Hy vọng một ngày", "Một chút thời tiết trong lòng"]) assert.ok(!all.includes(cut), cut);
  assert.equal(M02_POSTCARD_EMAIL.signature, "AIMIND");
});
