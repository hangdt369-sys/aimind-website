import test from "node:test";
import assert from "node:assert/strict";
import { daBietDuong, laTrangMoi, nenMoi } from "../src/lib/loi-moi-chat.ts";
import { CAU_BAT_DAU } from "../src/data/chat.ts";

const luc = { pathname: "/", bayGio: 100_000, vaoLuc: 70_000, thaoTacCuoi: 88_000, nghiToi: 0, daMoi: false, dangBan: false };

test("chỉ mời khi khách ở lại một lát và đã ngừng thao tác", () => {
  assert.ok(nenMoi(luc));
  assert.ok(!nenMoi({ ...luc, vaoLuc: 92_000 }), "vừa vào web");
  assert.ok(!nenMoi({ ...luc, thaoTacCuoi: 97_000 }), "đang cuộn");
});

test("không mời lại, không mời khi khách đang bận hoặc vừa tắt", () => {
  for (const x of [{ daMoi: true }, { dangBan: true }, { nghiToi: 200_000 }]) assert.ok(!nenMoi({ ...luc, ...x }));
});

test("không mời ở trang đọc, trang làm bài; vào những trang đó là đã biết đường", () => {
  for (const p of ["/kham-pha/ban-do-noi-tam", "/kien-thuc/bai-viet/a", "/than/cham-soc/a", "/blog/a", "/lien-he"]) {
    assert.ok(!laTrangMoi(p) && daBietDuong(p), p);
  }
  for (const p of ["/", "/kham-pha", "/thu-vien", "/than"]) assert.ok(laTrangMoi(p) && !daBietDuong(p), p);
});

test("câu trả lời sẵn đúng là câu bắt đầu từ đâu", () => assert.match(CAU_BAT_DAU.hoi, /bắt đầu từ đâu/));
