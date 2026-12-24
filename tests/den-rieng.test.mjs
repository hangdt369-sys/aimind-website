import test from "node:test";
import assert from "node:assert/strict";
import { ganKhoa, themDen, xoaDen } from "../src/lib/den-rieng.ts";

const kho = (dau) => {
  const m = new Map(dau ? [["vu_tru_den_v1", dau]] : []);
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), ds: () => JSON.parse(m.get("vu_tru_den_v1") ?? "[]") };
};

test("đèn mới nối sau đèn cũ của vũ trụ, mặc định riêng tư", () => {
  const k = kho(JSON.stringify([{ id: "m7", type: 0, text: "cũ", t: 1 }]));
  assert.equal(themDen(k, "nhớ mẹ", 5), "m8");
  assert.deepEqual(k.ds(), [{ id: "m7", type: 0, text: "cũ", t: 1 }, { id: "m8", type: 1, text: "nhớ mẹ", t: 5 }]);
});

test("đèn chia sẻ giữ khóa để khách tự xóa", () => {
  const k = kho();
  const id = themDen(k, "a b c", 1);
  ganKhoa(k, id, { id: "x", khoa: "y" }, "shared");
  assert.deepEqual(k.ds()[0].srv, { id: "x", khoa: "y" });
  xoaDen(k, id);
  assert.deepEqual(k.ds(), []);
});

test("dữ liệu hỏng không làm mất đèn mới, trình duyệt chặn lưu thì trả null", () => {
  assert.equal(themDen(kho("{hỏng"), "xin chào", 1), "m1");
  assert.equal(themDen({ getItem: () => null, setItem: () => { throw new Error("đầy"); } }, "xin chào", 1), null);
});
