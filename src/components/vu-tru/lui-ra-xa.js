/* Lùi ra xa: trải nghiệm quy mô, 4 bước.
 * 1. Trái Đất và Mặt Trăng đúng tỉ lệ kích thước và khoảng cách.
 * 2. Trái Đất đặt cạnh Mặt Trời đúng tỉ lệ kích thước.
 * 3. Nhìn về từ Sao Thổ (mô phỏng theo ảnh Cassini của NASA, 19/7/2013).
 * 4. Ngân Hà (hình minh họa do AIMIND tạo).
 * Dùng chung renderer và canvas với /vu-tru, chỉ tải khi người xem bấm. Đơn vị: bán kính Trái Đất = 1.
 */

const BUOC = [
  {
    ten: 'Trái Đất và Mặt Trăng',
    nhan: 'Mô hình đúng tỉ lệ kích thước và khoảng cách',
    chu: 'Mặt Trăng không nằm sát bên ta. Khoảng trống ở giữa vừa đủ để xếp khoảng 30 Trái Đất thành một hàng.',
    so: 'Khoảng cách trung bình: khoảng 384.400 km.',
    nguon: { ten: 'NASA: Moon Facts', url: 'https://science.nasa.gov/moon/facts/' },
  },
  {
    ten: 'Trái Đất cạnh Mặt Trời',
    nhan: 'Mô hình đúng tỉ lệ kích thước. Ngoài đời, hai bên cách nhau khoảng 150 triệu km.',
    chu: 'Bề ngang Mặt Trời gấp khoảng 109 lần Trái Đất. Chấm xanh nhỏ bên cạnh là nơi chúng ta đang sống.',
    so: 'Bên trong Mặt Trời có thể chứa khoảng 1,3 triệu Trái Đất.',
    nguon: { ten: 'NASA: Sun Facts', url: 'https://science.nasa.gov/sun/facts/' },
  },
  {
    ten: 'Nhìn về từ Sao Thổ',
    nhan: 'Mô phỏng theo bức ảnh tàu Cassini của NASA chụp ngày 19/7/2013',
    chu: 'Từ cách xa khoảng 1,4 tỉ km, cả Trái Đất chỉ còn là một chấm sáng nhỏ giữa khoảng tối.',
    so: 'Mọi người bạn từng biết đều đang ở trên chấm sáng ấy.',
    nguon: { ten: 'Xem ảnh thật của NASA', url: 'https://science.nasa.gov/photojournal/the-day-the-earth-smiled-sneak-preview/' },
  },
  {
    ten: 'Ngân Hà',
    nhan: 'Hình minh họa do AIMIND tạo. Chưa ai chụp được Ngân Hà từ bên ngoài.',
    chu: 'Cả Hệ Mặt Trời nằm trên một nhánh nhỏ của Ngân Hà, gọi là nhánh Orion, cách tâm thiên hà khoảng 26.000 năm ánh sáng.',
    so: 'Hệ Mặt Trời mất khoảng 230 triệu năm để đi hết một vòng quanh tâm Ngân Hà.',
    nguon: { ten: 'NASA: Solar System Overview', url: 'https://science.nasa.gov/solar-system/overview/' },
    nguon2: { ten: 'NASA Hubble: tâm Ngân Hà', url: 'https://science.nasa.gov/asset/hubble/milky-way-center-in-multiple-wavelengths' },
  },
];

const CSS = `
#app.lx-on>*:not(#gl):not(#lxLayer):not(#thFade){visibility:hidden!important}
.lx{position:absolute;inset:0;z-index:50;color:#F1F0FF;touch-action:none;user-select:none;-webkit-user-select:none}
.lx button{font:inherit;color:inherit}
.lx-top{position:absolute;left:max(14px,env(safe-area-inset-left,0px));right:max(14px,env(safe-area-inset-right,0px));top:max(12px,env(safe-area-inset-top,0px));display:flex;justify-content:space-between;align-items:center}
.lx-b{background:rgba(20,28,69,.42);border:1px solid rgba(169,149,212,.28);border-radius:20px;height:38px;padding:0 14px;cursor:pointer;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-size:13.5px;white-space:nowrap}
.lx-b:hover,.lx-b:focus-visible{border-color:rgba(244,214,154,.6);outline:none}
.lx-dots{display:flex;gap:9px;opacity:.6}.lx-dots i{width:7px;height:7px;border-radius:50%;background:rgba(241,240,255,.3)}.lx-dots i.on{background:#F4D69A}
.lx-card{position:absolute;left:50%;transform:translateX(-50%);bottom:max(16px,env(safe-area-inset-bottom,0px));width:min(480px,calc(100vw - 24px));background:rgba(8,12,34,.82);border:1px solid rgba(169,149,212,.28);border-radius:18px;padding:14px 18px 14px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 18px 50px rgba(0,0,0,.45);transition:opacity .6s}
.lx-card .tag{display:inline-block;font-size:11.5px;color:rgba(241,240,255,.7);border:1px solid rgba(169,149,212,.35);border-radius:10px;padding:2px 8px;margin-bottom:8px;line-height:1.4}
.lx-card h3{margin:0 0 6px;font-family:'Cormorant Garamond','Noto Serif','Times New Roman',serif;font-weight:500;font-size:21px;color:#F4D69A}
.lx-card p{margin:0 0 6px;font-size:15px;line-height:1.55}
.lx-card .so{font-size:13px;color:rgba(241,240,255,.72)}
.lx-card .src{font-size:12px;color:rgba(241,240,255,.55)}.lx-card .src a{color:#A995D4}
.lx-row{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.lx-go{height:40px;border-radius:20px;border:0;padding:0 18px;font-weight:600;font-size:14px;cursor:pointer;background:linear-gradient(180deg,#F4D69A,#e2b768);color:#1b1430!important}
.lx-ghost{height:40px;border-radius:20px;padding:0 16px;font-size:14px;cursor:pointer;background:rgba(20,28,69,.5);border:1px solid rgba(169,149,212,.35)}
.lx-lbl{position:absolute;transform:translate(-50%,-100%);font-size:12.5px;color:#F1F0FF;white-space:nowrap;pointer-events:none;text-shadow:0 1px 8px rgba(0,0,0,.9);transition:opacity .6s;opacity:0;text-align:center}
.lx-lbl.on{opacity:1}
.lx-lbl .ring{display:block;margin:4px auto 0;width:22px;height:22px;border-radius:50%;border:1.5px solid #F4D69A;box-shadow:0 0 10px rgba(244,214,154,.6)}
.lx-lbl.r{transform:translate(-50%,-50%)}
.lx-lbl.r span{display:block;margin-top:34px}
.lx-lbl.r .ring{position:absolute;left:50%;top:50%;margin:0;transform:translate(-50%,-50%)}
@media (max-height:500px) and (orientation:landscape){.lx-card{left:auto;right:max(12px,env(safe-area-inset-right,0px));transform:none;width:min(360px,46vw);bottom:10px;padding:10px 14px;max-height:calc(100vh - 66px);overflow:auto}.lx-card h3{font-size:18px}.lx-card p{font-size:13.5px;line-height:1.45}.lx-card .tag{font-size:11px}}
@media (max-width:720px){.lx-card{padding:12px 15px}.lx-card h3{font-size:19px}.lx-card p{font-size:14px}}
`;

function el(tag, cls, txt) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt) e.textContent = txt.normalize ? txt.normalize('NFC') : txt;
  return e;
}

export function createLuiRaXa(THREE, ctx) {
  const { renderer, REDUCE, LITE, MOB, onExit, trk, fade } = ctx;
  const V3 = THREE.Vector3;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = (x) => { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  let seed = 4242;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const gauss = () => { let u = 0, v = 0; while (u === 0) u = rnd(); while (v === 0) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  const disposables = [];
  const keep = (x) => { disposables.push(x); return x; };
  const loader = new THREE.TextureLoader();
  function tex(url) { const t = keep(loader.load(url)); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t; }
  const IMG = '/vu-tru/anh/';

  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.01, 1e7);
  const scenes = [];

  /* nền sao chung (vô cực) */
  function starfield(n) {
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const v = new V3(gauss(), gauss(), gauss()).normalize().multiplyScalar(5e6);
      pos.set([v.x, v.y, v.z], i * 3);
      const b = 0.4 + rnd() * 0.6; col.set([b, b, b * (0.95 + rnd() * 0.1)], i * 3);
    }
    const g = keep(new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = keep(new THREE.PointsMaterial({ size: 1.4, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false }));
    const p = new THREE.Points(g, m); p.frustumCulled = false; return p;
  }
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.45)'); gr.addColorStop(0.6, 'rgba(255,255,255,.08)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return keep(new THREE.CanvasTexture(c));
  })();
  function glow(color, size, op) {
    const m = keep(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(color).convertSRGBToLinear(), transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending }));
    const s = new THREE.Sprite(m); s.scale.set(size, size, 1); return s;
  }
  const seg = MOB || LITE ? 48 : 72;
  const sphere = keep(new THREE.SphereGeometry(1, seg, Math.round(seg / 2)));
  function earthMesh() {
    const m = keep(new THREE.MeshLambertMaterial({ map: tex(IMG + (LITE ? 'trai-dat-1k.jpg' : 'trai-dat-2k.jpg')) }));
    const e = new THREE.Mesh(sphere, m); e.rotation.z = 0.41; return e;
  }

  /* ---------- Bước 1: Trái Đất và Mặt Trăng ---------- */
  const MOON_D = 60.3; // 384.400 km / 6.371 km
  {
    const s = new THREE.Scene();
    s.add(starfield(LITE ? 1200 : 2500));
    const sun = new THREE.DirectionalLight(0xffffff, 1.5); sun.position.set(-1, 0.25, 0.9); s.add(sun);
    s.add(new THREE.AmbientLight(0x30365a, 0.35));
    const earth = earthMesh(); s.add(earth);
    const moon = new THREE.Mesh(sphere, keep(new THREE.MeshLambertMaterial({ map: tex(IMG + 'mat-trang-1k.jpg') })));
    moon.scale.setScalar(0.273); s.add(moon);
    // hàng 30 vòng tròn mờ: 30 Trái Đất xếp hàng
    const ringGeo = keep(new THREE.RingGeometry(0.97, 1.0, 48));
    const rings = [];
    for (let i = 0; i < 30; i++) {
      const rm = keep(new THREE.MeshBasicMaterial({ color: 0x9fb4ff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
      const r = new THREE.Mesh(ringGeo, rm); s.add(r); rings.push(r);
    }
    scenes.push({
      scene: s,
      layout(vertical) {
        const ax = vertical ? new V3(0, -1, 0) : new V3(1, 0, 0);
        earth.position.set(0, 0, 0); moon.position.copy(ax).multiplyScalar(MOON_D);
        rings.forEach((r, i) => { r.position.copy(ax).multiplyScalar(1 + (i + 0.5) * ((MOON_D - 1.27) / 30) * 1.0); r.scale.setScalar(((MOON_D - 1.27) / 30) / 2 * 0.96); });
        return { center: ax.clone().multiplyScalar(MOON_D / 2), span: MOON_D + 4, start: new V3(0, 0, 0), startD: 4.2, marks: [[earth.position, 'Trái Đất', 1.25], [moon.position, 'Mặt Trăng', 0.5]] };
      },
      tick(t) {
        earth.rotation.y = t * 0.05; moon.lookAt(earth.position);
        rings.forEach((r, i) => { r.lookAt(camera.position); r.material.opacity = 0.32 * clamp((st.local - 3.2 - i * 0.06) / 0.5, 0, 1); });
      },
    });
  }

  /* ---------- Bước 2: Trái Đất cạnh Mặt Trời ---------- */
  {
    const s = new THREE.Scene();
    s.add(starfield(LITE ? 1200 : 2500));
    const sunM = keep(new THREE.MeshBasicMaterial({ map: tex(IMG + 'mat-troi-1k.jpg'), color: new THREE.Color(1.25, 1.05, 0.85) }));
    const sunMesh = new THREE.Mesh(sphere, sunM); sunMesh.scale.setScalar(109); s.add(sunMesh);
    const g1 = glow('#ffcf7a', 109 * 2.9, 0.55), g2 = glow('#ff9a4a', 109 * 4.6, 0.22); s.add(g1, g2);
    const light = new THREE.PointLight(0xffffff, 2.2, 0, 0); s.add(light);
    s.add(new THREE.AmbientLight(0x30365a, 0.25));
    const earth = earthMesh(); s.add(earth);
    const eg = glow('#9fc2ff', 7, 0.8); s.add(eg);
    scenes.push({
      scene: s,
      layout(vertical) {
        const ax = vertical ? new V3(0, 1, 0) : new V3(-1, 0, 0);
        earth.position.copy(ax).multiplyScalar(109 + 14); eg.position.copy(earth.position);
        return { center: ax.clone().multiplyScalar(8), span: 2 * 109 + 40, start: earth.position.clone(), startD: 5, marks: [[earth.position, 'Trái Đất', 1, true]] };
      },
      tick(t) { earth.rotation.y = t * 0.05; sunMesh.rotation.y = t * 0.004; },
    });
  }

  /* ---------- Bước 3: nhìn về từ Sao Thổ (mô phỏng) ---------- */
  {
    const s = new THREE.Scene();
    s.add(starfield(LITE ? 1500 : 3000));
    const R = 9.45; // bán kính Sao Thổ ≈ 9,45 bán kính Trái Đất
    const sat = new THREE.Group(); s.add(sat);
    const satBody = new THREE.Mesh(sphere, keep(new THREE.MeshLambertMaterial({ map: tex(IMG + 'sao-tho.jpg') })));
    satBody.scale.setScalar(R); sat.add(satBody);
    const ringG = keep(new THREE.RingGeometry(R * 1.24, R * 2.27, 128, 1));
    const p = ringG.attributes.position, uv = ringG.attributes.uv;
    for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)); uv.setXY(i, (r - R * 1.24) / (R * 1.03), 0.5); }
    const ringM = keep(new THREE.MeshLambertMaterial({ map: tex(IMG + 'vanh-sao-tho.png'), transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    const ring = new THREE.Mesh(ringG, ringM); ring.rotation.x = -Math.PI / 2; sat.add(ring);
    sat.rotation.z = 0.47;
    // Mặt Trời ở phía sau Sao Thổ: ánh sáng ngược, Sao Thổ che Mặt Trời
    const SUN_DIR = new V3(0, 0.05, -1).normalize();
    const light = new THREE.DirectionalLight(0xfff3dc, 1.6); light.position.copy(SUN_DIR).multiplyScalar(100); s.add(light);
    s.add(new THREE.AmbientLight(0x3a3f66, 0.55));
    const halo = glow('#fff0d0', R * 7, 0.5); halo.position.copy(SUN_DIR).multiplyScalar(400); s.add(halo);
    // Trái Đất: một chấm sáng xanh nhạt, đặt xa (khoảng cách không theo tỉ lệ)
    const dotPos = new V3(R * 1.6, -R * 0.75, -60);
    const dot = glow('#bcd6ff', 0.7, 1); dot.position.copy(dotPos); s.add(dot);
    const dot2 = glow('#9fc2ff', 2.4, 0.35); dot2.position.copy(dotPos); s.add(dot2);
    scenes.push({
      scene: s,
      layout() {
        return { center: new V3(R * 0.35, -R * 0.35, 0), span: R * 5.6, start: new V3(0, 0, 0), startD: R * 2.6, view: new V3(0.12, 0.1, 1).normalize(), marks: [[dotPos, 'Trái Đất', 0.6, true]] };
      },
      tick(t) { satBody.rotation.y = t * 0.02; },
    });
  }

  /* ---------- Bước 4: Ngân Hà (minh họa) ---------- */
  const GAL_R = 50; // 1 đơn vị = 1.000 năm ánh sáng
  const SUN_G = new V3();
  {
    const s = new THREE.Scene();
    s.add(starfield(LITE ? 1500 : 3000));
    const N = Math.round((LITE ? 20000 : MOB ? 30000 : 60000));
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
    const C = new THREE.Color();
    for (let i = 0; i < N; i++) {
      let x, y, z;
      const k = rnd();
      if (k < 0.18) { // khối phồng ở tâm
        const r = Math.abs(gauss()) * 4.2; const a = rnd() * Math.PI * 2;
        x = Math.cos(a) * r * 1.5; z = Math.sin(a) * r; y = gauss() * 1.6 * Math.exp(-r / 8);
        C.set('#ffe2b0').multiplyScalar(0.3 + rnd() * 0.15);
      } else { // các nhánh xoắn
        const arm = Math.floor(rnd() * 4), main = arm % 2 === 0;
        const r = 4 + Math.pow(rnd(), 0.8) * (GAL_R - 4);
        const a = arm * Math.PI / 2 + Math.log(r / 4) / 0.22 + gauss() * (main ? 0.22 : 0.3);
        const sp = 0.9 + r * 0.05;
        x = Math.cos(a) * r + gauss() * sp; z = Math.sin(a) * r + gauss() * sp; y = gauss() * 0.5;
        const hot = rnd();
        if (hot < 0.2) C.set('#a9c1ff'); else if (hot < 0.26) C.set('#e9a7c9'); else C.set(r < 14 ? '#ffe2b8' : '#c9d2ff');
        C.multiplyScalar((main ? 0.3 : 0.2) * (0.5 + rnd() * 0.5));
      }
      pos.set([x, y, z], i * 3); col.set([C.r, C.g, C.b], i * 3);
    }
    const g = keep(new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = keep(new THREE.PointsMaterial({ size: MOB ? 1.3 : 1.2, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
    const gal = new THREE.Points(g, m); gal.frustumCulled = false;
    const grp = new THREE.Group(); grp.add(gal);
    const core = glow('#ffd9a0', 30, 0.4); grp.add(core);
    const core2 = glow('#ffb87a', 70, 0.18); grp.add(core2);
    grp.rotation.x = 0.0;
    s.add(grp);
    // Hệ Mặt Trời: khoảng 26.000 năm ánh sáng từ tâm, giữa hai nhánh chính (nhánh Orion)
    const a = Math.log(26 / 4) / 0.22 + Math.PI / 4;
    SUN_G.set(Math.cos(a) * 26, 0, Math.sin(a) * 26);
    const mark = glow('#ffe27a', 2.2, 1); mark.position.copy(SUN_G); s.add(mark);
    scenes.push({
      scene: s,
      layout() {
        return { center: new V3(0, 0, 0), span: GAL_R * 2.15, start: SUN_G.clone(), startD: 3, view: new V3(0, 1, 0.55).normalize(), marks: [[SUN_G, 'Hệ Mặt Trời ở đây', 0.3, true]] };
      },
      tick(t) { grp.rotation.y = REDUCE ? 0 : t * 0.004; mark.position.copy(SUN_G).applyAxisAngle(new V3(0, 1, 0), grp.rotation.y); this._m = mark.position; },
    });
  }

  /* ---------- Giao diện ---------- */
  const app = document.getElementById('app') || document.body;
  if (!document.getElementById('lxStyle')) { const st0 = el('style'); st0.id = 'lxStyle'; st0.textContent = CSS; document.head.appendChild(st0); }
  const layer = el('div', 'lx'); layer.id = 'lxLayer'; layer.setAttribute('role', 'region'); layer.setAttribute('aria-label', 'Lùi ra xa: trải nghiệm quy mô');
  const top = el('div', 'lx-top');
  const bBack = el('button', 'lx-b', '‹ Về Trái Đất'); bBack.type = 'button';
  const dots = el('div', 'lx-dots'); BUOC.forEach(() => dots.appendChild(el('i')));
  const spacer = el('span'); spacer.style.width = '96px';
  top.append(bBack, dots, spacer);
  const card = el('div', 'lx-card'); card.setAttribute('aria-live', 'polite');
  const lbls = [el('div', 'lx-lbl'), el('div', 'lx-lbl')];
  layer.append(top, ...lbls, card);
  app.appendChild(layer);

  let exiting = false;
  const st = { active: false, step: 0, local: 0, time: 0, L: null, dragX: 0, dragY: 0, busy: false };

  function renderCard() {
    const b = BUOC[st.step];
    card.innerHTML = '';
    card.append(el('span', 'tag', b.nhan), el('h3', '', b.ten), el('p', '', b.chu), el('p', 'so', b.so));
    const src = el('p', 'src'); src.append(st.step === 2 ? '' : 'Nguồn: ');
    [b.nguon, b.nguon2].filter(Boolean).forEach((n, i) => { if (i) src.append(' · '); const a = el('a', '', n.ten); a.href = n.url; a.target = '_blank'; a.rel = 'noopener'; src.append(a); });
    card.append(src);
    const row = el('div', 'lx-row');
    if (st.step < BUOC.length - 1) {
      const go = el('button', 'lx-go', 'Xa hơn →'); go.type = 'button'; go.onclick = () => goStep(st.step + 1);
      const stop = el('button', 'lx-ghost', 'Dừng ở đây'); stop.type = 'button'; stop.onclick = () => exit('earth');
      row.append(go, stop);
      setTimeout(() => { try { go.focus({ preventScroll: true }); } catch (e) { /* */ } }, 60);
    } else {
      const home = el('button', 'lx-go', 'Về tiểu hành tinh của tôi'); home.type = 'button'; home.onclick = () => exit('planet');
      const again = el('button', 'lx-ghost', 'Xem lại từ đầu'); again.type = 'button'; again.onclick = () => goStep(0);
      row.append(home, again);
      setTimeout(() => { try { home.focus({ preventScroll: true }); } catch (e) { /* */ } }, 60);
    }
    card.append(row);
    Array.from(dots.children).forEach((d, i) => d.classList.toggle('on', i === st.step));
  }

  function setupStep() {
    const vertical = window.innerWidth < window.innerHeight * 0.9;
    st.L = scenes[st.step].layout(vertical); wasVertical = vertical;
    st.local = REDUCE ? 99 : 0; st.dragX = 0; st.dragY = 0;
    lbls.forEach((l) => { l.classList.remove('on'); l.innerHTML = ''; delete l.dataset.t; });
    renderCard();
    trk && trk('lui_ra_xa_buoc_' + (st.step + 1));
  }
  function goStep(n) {
    if (st.busy) return; st.busy = true;
    fade(true);
    setTimeout(() => { if (exiting) return; st.step = n; setupStep(); setTimeout(() => { if (!exiting) fade(false); st.busy = false; }, 120); }, 700);
  }

  // kéo nhẹ để xoay góc nhìn
  let drag = null;
  layer.addEventListener('pointerdown', (e) => { if (e.target !== layer) return; drag = { x: e.clientX, y: e.clientY }; try { layer.setPointerCapture(e.pointerId); } catch (er) { /* */ } });
  layer.addEventListener('pointermove', (e) => { if (!drag) return; st.dragX = clamp(st.dragX + (e.clientX - drag.x) * 0.004, -0.9, 0.9); st.dragY = clamp(st.dragY + (e.clientY - drag.y) * 0.004, -0.6, 0.6); drag.x = e.clientX; drag.y = e.clientY; });
  const up = () => { drag = null; };
  layer.addEventListener('pointerup', up); layer.addEventListener('pointercancel', up);
  // xoay điện thoại giữa chừng: xếp lại bố cục (dọc / ngang) mà không chạy lại từ đầu
  let wasVertical = null;
  const onResize = () => {
    if (!st.active || !st.L) return;
    const v = window.innerWidth < window.innerHeight * 0.9;
    if (v !== wasVertical) { wasVertical = v; st.L = scenes[st.step].layout(v); }
  };
  window.addEventListener('resize', onResize);
  const onKey = (e) => { if (!st.active) return; if (e.key === 'Escape') exit('earth'); };
  window.addEventListener('keydown', onKey);
  bBack.onclick = () => exit('earth');

  /* ---------- Khung hình ---------- */
  const tmp = new V3(), tgt = new V3(), q = new THREE.Quaternion(), AX = new V3(0, 1, 0);
  function frame(dt) {
    st.time += dt; st.local += dt;
    const W = window.innerWidth, H = window.innerHeight;
    camera.aspect = W / H;
    const S = scenes[st.step], L = st.L;
    // khoảng cách để toàn cảnh vừa khung (trừ phần thẻ chữ ở dưới)
    const vfov = camera.fov * Math.PI / 180, hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    // điện thoại xoay ngang: thẻ chữ nằm bên phải, cảnh dồn sang nửa trái
    const side = H < 500 && W > H;
    const usable = side ? 0.9 : 0.72;
    const fitD = (L.span / 2) / Math.tan(Math.min(vfov * usable, hfov * (side ? 0.5 : 0.92)) / 2);
    const u = ease((st.local - 0.6) / 5.2);
    const view = (L.view || new V3(0, 0.18, 1)).clone().normalize();
    // camera: từ sát vật thể đầu tiên lùi dần ra toàn cảnh
    const d = L.startD + (fitD - L.startD) * u;
    tgt.copy(L.start).lerp(L.center, u);
    // đẩy tâm lên một chút để chừa chỗ cho thẻ chữ
    const lift = side ? 0 : Math.tan(vfov / 2) * d * 0.28 * u;
    const upv = new V3(0, 1, 0); if (Math.abs(view.y) > 0.9) upv.set(0, 0, -1);
    const right = new V3().crossVectors(upv, view).normalize(), camUp = new V3().crossVectors(view, right).normalize();
    tgt.addScaledVector(camUp, -lift);
    if (side) tgt.addScaledVector(right, Math.tan(hfov / 2) * d * 0.45 * u);
    tmp.copy(view).applyAxisAngle(camUp, st.dragX).applyAxisAngle(right, st.dragY);
    camera.position.copy(tgt).addScaledVector(tmp, d);
    camera.up.copy(camUp);
    camera.lookAt(tgt);
    camera.near = Math.max(0.01, d * 0.002); camera.far = Math.max(2e7, d * 50);
    camera.updateProjectionMatrix();
    if (S.tick) S.tick(st.time);
    // nhãn
    (L.marks || []).forEach((mk, i) => {
      const lb = lbls[i]; if (!lb) return;
      const p = (st.step === 3 && S._m) ? S._m : mk[0];
      tmp.copy(p); if (!mk[3]) tmp.addScaledVector(camera.up, mk[2] * 1.15); tmp.project(camera);
      const show = st.local > (mk[3] ? 4.5 : 1.5) && tmp.z < 1;
      if (!lb.dataset.t || lb.dataset.t !== mk[1]) {
        lb.dataset.t = mk[1]; lb.className = 'lx-lbl' + (mk[3] ? ' r' : '');
        lb.innerHTML = ''; if (mk[3]) { lb.append(el('i', 'ring'), el('span', '', mk[1])); } else lb.append(el('span', '', mk[1]));
      }
      lb.style.left = ((tmp.x * 0.5 + 0.5) * W) + 'px';
      const off = mk[3] ? 0 : -6;
      lb.style.top = ((-tmp.y * 0.5 + 0.5) * H + off) + 'px';
      lb.classList.toggle('on', show);
    });
    renderer.render(S.scene, camera);
  }

  function start() {
    st.active = true; app.classList.add('lx-on'); renderer.setClearColor(0x03040c, 1);
    st.step = 0; setupStep();
    trk && trk('lui_ra_xa_bat_dau');
  }
  function exit(dest) { if (exiting) return; exiting = true; onExit(dest); }
  function dispose() {
    st.active = false; window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize);
    try { layer.remove(); } catch (e) { /* */ }
    app.classList.remove('lx-on');
    disposables.forEach((x) => { try { x.dispose(); } catch (e) { /* */ } }); disposables.length = 0;
  }
  return { start, frame, dispose, get active() { return st.active; } };
}
