// Vẽ biểu đồ, bảng tóm tắt và ảnh chia sẻ 1200x630 cho bài viết từ du-lieu.json.
// Bản tiếng Anh: chạy với du-lieu-en.json; tenChiaSe đặt tên riêng để không ghi đè ảnh chia sẻ tiếng Việt.
// Dùng: node scripts/anh-bai-viet/ve.mjs [tệp dữ liệu] (cần playwright và Chrome; CHROME=đường dẫn nếu khác mặc định)
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";

const require = createRequire(path.join(execSync("npm root -g").toString().trim(), "x.js"));
const { chromium } = require("playwright");
const goc = path.resolve(import.meta.dirname, "../..");
const duLieu = JSON.parse(readFileSync(process.argv[2] ?? path.join(import.meta.dirname, "du-lieu.json"), "utf8"));
const uri = (tep, loai) => `data:${loai};base64,${readFileSync(tep).toString("base64")}`;
const logo = uri(path.join(goc, "public/logo-aimind.svg"), "image/svg+xml");
// Mặc định lấy phông từ Google Fonts; FONT_CSS là tệp @font-face khi máy không ra mạng được.
const phong = process.env.FONT_CSS
  ? readFileSync(process.env.FONT_CSS, "utf8")
  : '@import url("https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;600;700&family=Noto+Serif:wght@700&display=block");';

const CHUNG = `${phong}
*{box-sizing:border-box;margin:0} body{background:#FAF9F6;color:#192B43;font-family:'Be Vietnam Pro',sans-serif;overflow:hidden}
h1{font-family:'Noto Serif',serif;font-weight:700;line-height:1.25;text-wrap:balance}
.cd{display:flex;flex-direction:column;height:100vh;padding:64px 60px 48px}
.cd h1{font-size:60px} .phu{font-size:36px;color:#4A5568;margin:16px 0 36px}
.nd{flex:1;display:flex;flex-direction:column;justify-content:space-evenly}
.ten{font-size:42px;font-weight:700;margin-bottom:14px} .dong{margin-bottom:20px}
.nhan{font-size:36px;margin-bottom:8px} .th{display:flex;align-items:center;gap:20px;font-size:38px;font-weight:700}
.th i{display:block;height:44px;border-radius:0 8px 8px 0;background:#192B43} .dong.b .th i{background:#B99A61}
.o{display:grid;grid-template-columns:1fr 1fr;gap:24px;flex:1} .o div{background:#fff;border:2px solid #E2D6BC;border-radius:26px;padding:38px 36px}
.o b{display:block;font-size:46px;line-height:1.25;color:#8A7346;margin-bottom:16px} .o span{font-size:40px;line-height:1.45}
.cham{display:flex;align-items:center;gap:14px} .cham i{width:62px;height:62px;border-radius:50%;border:4px solid #CDBB93} .cham i.d{background:#192B43;border-color:#192B43}
.cham b{font-size:52px;margin-left:22px}
.vong{position:relative;flex:1} .vong svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.vong .n{position:absolute;width:450px;height:226px;display:flex;align-items:center;gap:22px;padding:0 24px 0 26px;font-size:39px;line-height:1.3;font-weight:600;text-wrap:balance}
.vong .n svg{position:static;flex:none;width:92px;height:92px}
.ra{background:#192B43;color:#fff;border-radius:26px;padding:28px 36px;font-size:40px;line-height:1.35;margin-top:34px;text-wrap:balance} .ra b{color:#F4D69A}
.chan{font-size:30px;color:#8A7346;font-weight:600;margin-top:28px}
.tt{height:100vh;display:flex;flex-direction:column} .tt .a{height:360px;background-size:cover;background-position:center}
.tt h1{font-size:66px;padding:46px 60px 34px} .bang{flex:1;margin:0 60px;display:flex;flex-direction:column}
.h{flex:1;border-top:2px solid #E2D6BC;display:grid;grid-template-columns:260px 1fr;gap:10px;align-content:center;font-size:43px;line-height:1.36}
.h span{text-wrap:balance} .h b{color:#8A7346} .cuoi{background:#192B43;color:#F4D69A;font-size:31px;padding:22px 60px}
.cs{height:100vh;display:grid;grid-template-columns:600px 1fr} .cs .a{background-size:cover;background-position:center}
.cs .c{display:flex;flex-direction:column;justify-content:center;padding:0 48px 0 56px;gap:44px} .cs h1{font-size:50px;line-height:1.3} .cs img{width:210px}
`;

// Vòng lặp sáu bước: đi theo chiều kim đồng hồ, bước 1 ở góc trên bên trái, mỗi bước [nét mặt, chữ].
const MIENG = { met: "M32 66 H60", vui: "M28 58 Q46 78 64 58", buon: "M30 70 Q46 56 62 70", gian: "M30 70 Q46 58 62 70", lo: "M28 66 q6 -8 12 0 t12 0 t12 0" };
const MAT = { met: "M24 42 H38 M54 42 H68", gian: "M24 32 L38 39 M68 32 L54 39 M32 45 v2 M60 45 v2" };
const mat = (net) => `<svg viewBox="0 0 92 92" fill="none" stroke="#192B43" stroke-width="5" stroke-linecap="round"><path d="M47 5 C73 4 88 22 87 46 C86 72 70 87 45 87 C20 87 5 69 6 45 C7 21 23 6 49 6" fill="#F4E6C8"/><path d="${MAT[net] ?? "M32 38 v5 M60 38 v5"}"/><path d="${MIENG[net]}"/></svg>`;
const CHO = [[0, 0], [630, 0], [630, 320], [630, 640], [0, 640], [0, 320]];
const MUI = ["M468 98 Q540 62 612 104", "M850 240 Q872 272 852 308", "M850 560 Q872 592 852 628", "M612 768 Q540 804 468 762", "M230 626 Q208 594 228 558", "M230 306 Q208 274 228 238"];
const khung = ([x, y], i) => `<path d="M${x + 26} ${y + 3 + (i % 2)} Q${x + 225} ${y - 5} ${x + 424} ${y + 4} Q${x + 450} ${y + 6} ${x + 447} ${y + 30} Q${x + 454} ${y + 113} ${x + 446} ${y + 198} Q${x + 444} ${y + 225} ${x + 420} ${y + 222} Q${x + 225} ${y + 230} ${x + 28} ${y + 222} Q${x + 2} ${y + 222} ${x + 4} ${y + 196} Q${x - 4} ${y + 113} ${x + 3} ${y + 28} Q${x + 4} ${y + 3} ${x + 30} ${y + 4}" fill="#fff" stroke="#B99A61" stroke-width="4"/>`;

const than = {
  vong: (b) => `<div class="vong"><svg><defs><marker id="m" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="5" markerHeight="5" orient="auto"><path d="M2 1 L10 6 L2 11" fill="none" stroke="#192B43" stroke-width="2.4" stroke-linecap="round"/></marker></defs>${CHO.map(khung).join("")}${MUI.map((d) => `<path d="${d}" fill="none" stroke="#192B43" stroke-width="6" stroke-linecap="round" marker-end="url(#m)"/>`).join("")}</svg>${b.buoc
    .map(([net, chu], i) => `<div class="n" style="left:${CHO[i][0]}px;top:${CHO[i][1]}px">${mat(net)}<span>${chu}</span></div>`).join("")}</div><div class="ra"><b>${b.nhanRa ?? "Lối ra:"}</b> ${b.loiRa}</div>`,
  o: (b) => `<div class="o">${b.o.map(([t, c]) => `<div><b>${t}</b><span>${c}</span></div>`).join("")}</div>`,
  thanh: (b) => `<div class="nd">${b.nhom.map(([t, ds]) => `<section><div class="ten">${t}</div>${ds
    .map(([ten, so, chu], i) => `<div class="dong ${i ? "b" : ""}"><div class="nhan">${ten}</div><div class="th"><i style="width:${(so / b.max) * 800}px"></i>${chu}</div></div>`)
    .join("")}</section>`).join("")}</div>`,
  cham: (b) => `<div class="nd">${b.nhom.map(([t, n]) => `<section><div class="ten">${t}</div><div class="cham">${Array.from({ length: 10 }, (_, i) => `<i class="${i < n ? "d" : ""}"></i>`).join("")}<b>${n}</b></div></section>`).join("")}</div>`,
};

const trinhDuyet = await chromium.launch({ executablePath: process.env.CHROME ?? "/usr/bin/google-chrome" });
const trang = await trinhDuyet.newPage();
async function chup(html, rong, cao, ra) {
  await trang.setViewportSize({ width: rong, height: cao });
  await trang.setContent(`<!doctype html><html lang="vi"><style>${CHUNG}</style><body>${html}</body></html>`, { waitUntil: "load" });
  await trang.evaluate(() => document.fonts.ready);
  const tran = await trang.evaluate(() => document.documentElement.scrollHeight > innerHeight || document.documentElement.scrollWidth > innerWidth);
  if (tran) console.warn("TRÀN KHUNG:", ra);
  await trang.screenshot({ path: ra, type: "jpeg", quality: 80 });
  console.log(path.relative(goc, ra));
}
for (const { slug, bia, chiaSe, tenChiaSe, bieuDo, tomTat } of duLieu) {
  const thuMuc = path.join(goc, "public/anh/bai-viet", slug);
  const anh = uri(path.join(thuMuc, `${bia}.jpg`), "image/jpeg");
  if (bieuDo) await chup(`<div class="cd"><h1>${bieuDo.tieuDe}</h1><p class="phu">${bieuDo.phu}</p>${than[bieuDo.kieu](bieuDo)}<p class="chan">AIMIND · aimind.com.vn</p></div>`, 1200, bieuDo.cao, path.join(thuMuc, `${bieuDo.ten}.jpg`));
  if (tomTat) await chup(`<div class="tt"><div class="a" style="background-image:url(${anh})"></div><h1>${tomTat.tieuDe}</h1><div class="bang">${tomTat.hang.map(([a, b]) => `<div class="h"><b>${a}</b><span>${b}</span></div>`).join("")}</div><div class="cuoi">AIMIND · aimind.com.vn</div></div>`, 1200, 1500, path.join(thuMuc, `${tomTat.ten}.jpg`));
  await chup(`<div class="cs"><div class="a" style="background-image:url(${anh})"></div><div class="c"><h1>${chiaSe}</h1><img src="${logo}" alt=""></div></div>`, 1200, 630, path.join(thuMuc, `${tenChiaSe ?? `${bia}-chia-se`}.jpg`));
}
await trinhDuyet.close();
