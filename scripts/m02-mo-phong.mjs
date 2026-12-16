// Mô phỏng 10.000 lượt chọn ngẫu nhiên cho Thời tiết cảm xúc (mỗi câu chọn đều 0–4, không bỏ qua).
// Chạy: node --experimental-strip-types scripts/m02-mo-phong.mjs [số lượt]
import { computeOutcome, decodeResponses } from "../src/data/modules/m02.ts";
import { M02_PROFILES } from "../src/data/modules/m02-profiles.ts";

const N = Number(process.argv[2] ?? 10000);
// Bộ sinh số ngẫu nhiên có hạt giống để chạy lại ra cùng con số.
let seed = 20261214;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const count = Object.fromEntries(Object.keys(M02_PROFILES).map((k) => [k, 0]));
let same = 0;
for (let n = 0; n < N; n++) {
  const code = Array.from({ length: 12 }, () => String(Math.floor(rand() * 5))).join("");
  const o = computeOutcome(decodeResponses(code));
  count[o.profile]++;
  if (o.sameLevelEverywhere) same++;
}
for (const [k, c] of Object.entries(count)) console.log(`${M02_PROFILES[k].name}: ${c} (${((c / N) * 100).toFixed(1)}%)`);
console.log(`Chọn cùng một mức cho 11–12 câu: ${same}`);
