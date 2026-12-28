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
.chan{font-size:30px;color:#8A7346;font-weight:600;margin-top:28px}
.tt{height:100vh;display:flex;flex-direction:column} .tt .a{height:360px;background-size:cover;background-position:center}
.tt h1{font-size:66px;padding:46px 60px 34px} .bang{flex:1;margin:0 60px;display:flex;flex-direction:column}
.h{flex:1;border-top:2px solid #E2D6BC;display:grid;grid-template-columns:260px 1fr;gap:10px;align-content:center;font-size:43px;line-height:1.36}
.h span{text-wrap:balance} .h b{color:#8A7346} .cuoi{background:#192B43;color:#F4D69A;font-size:31px;padding:22px 60px}
.cs{height:100vh;display:grid;grid-template-columns:600px 1fr} .cs .a{background-size:cover;background-position:center}
.cs .c{display:flex;flex-direction:column;justify-content:center;padding:0 48px 0 56px;gap:44px} .cs h1{font-size:50px;line-height:1.3} .cs img{width:210px}
`;

const than = {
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
  await chup(`<div class="cd"><h1>${bieuDo.tieuDe}</h1><p class="phu">${bieuDo.phu}</p>${than[bieuDo.kieu](bieuDo)}<p class="chan">AIMIND · aimind.com.vn</p></div>`, 1200, bieuDo.cao, path.join(thuMuc, `${bieuDo.ten}.jpg`));
  await chup(`<div class="tt"><div class="a" style="background-image:url(${anh})"></div><h1>${tomTat.tieuDe}</h1><div class="bang">${tomTat.hang.map(([a, b]) => `<div class="h"><b>${a}</b><span>${b}</span></div>`).join("")}</div><div class="cuoi">AIMIND · aimind.com.vn</div></div>`, 1200, 1500, path.join(thuMuc, `${tomTat.ten}.jpg`));
  await chup(`<div class="cs"><div class="a" style="background-image:url(${anh})"></div><div class="c"><h1>${chiaSe}</h1><img src="${logo}" alt=""></div></div>`, 1200, 630, path.join(thuMuc, `${tenChiaSe ?? `${bia}-chia-se`}.jpg`));
}
await trinhDuyet.close();
