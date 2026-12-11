/* "Đổi góc nhìn: Ai đang quay quanh ai?" (Hằng duyệt 11/12/2026).
 * MVP chỉ có Trái Đất và Mặt Trăng, 5 chặng:
 * 1. Đứng trên mặt đất (Việt Nam): Mặt Trời mọc rồi lặn.
 * 2. Công tắc "Từ mặt đất / Từ trên cao": cùng một chuyển động, nhìn từ hai chỗ.
 * 3. Trái Đất và Mặt Trăng quay quanh tâm khối lượng chung (nằm trong Trái Đất, ~4.700 km từ tâm).
 * 4. Cả cặp đi quanh Mặt Trời.
 * 5. Một câu hỏi mở (liên tưởng biểu tượng, không phải khoa học). Không lưu gì.
 * Dùng chung renderer với /vu-tru, chỉ tải khi người xem bấm. Chữ lấy từ src/data/vu-tru/doi-goc-nhin.ts.
 * Đơn vị: bán kính Trái Đất = 1.
 */

const CSS = `
#app.dg-on>*:not(#gl):not(#dgLayer):not(#thFade){visibility:hidden!important}
#app.dg-on .cd{display:none}
.dg{position:absolute;inset:0;z-index:50;color:#F1F0FF;touch-action:none;user-select:none;-webkit-user-select:none}
.dg button{font:inherit;color:inherit}
.dg-top{position:absolute;left:max(14px,env(safe-area-inset-left,0px));right:max(14px,env(safe-area-inset-right,0px));top:max(12px,env(safe-area-inset-top,0px));display:flex;justify-content:space-between;align-items:center;gap:8px}
.dg-b{background:rgba(20,28,69,.42);border:1px solid rgba(169,149,212,.28);border-radius:20px;height:38px;padding:0 14px;cursor:pointer;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-size:13.5px;white-space:nowrap}
.dg-b:hover,.dg-b:focus-visible{border-color:rgba(244,214,154,.6);outline:none}
.dg-dots{display:flex;gap:9px;opacity:.6}.dg-dots i{width:7px;height:7px;border-radius:50%;background:rgba(241,240,255,.3)}.dg-dots i.on{background:#F4D69A}
.dg-sw{position:absolute;left:50%;transform:translateX(-50%);top:calc(max(12px,env(safe-area-inset-top,0px)) + 50px);display:flex;background:rgba(8,12,34,.7);border:1px solid rgba(169,149,212,.35);border-radius:22px;padding:3px;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:opacity .5s}
.dg-sw button{border:0;background:transparent;height:36px;padding:0 16px;border-radius:18px;cursor:pointer;font-size:14px;color:rgba(241,240,255,.75)!important;white-space:nowrap}
.dg-sw button[aria-pressed="true"]{background:linear-gradient(180deg,#F4D69A,#e2b768);color:#1b1430!important;font-weight:600}
.dg-sw button:focus-visible{outline:2px solid #F4D69A;outline-offset:1px}
.dg-card{position:absolute;left:50%;transform:translateX(-50%);bottom:max(16px,env(safe-area-inset-bottom,0px));width:min(480px,calc(100vw - 24px));background:rgba(8,12,34,.82);border:1px solid rgba(169,149,212,.28);border-radius:18px;padding:14px 18px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 18px 50px rgba(0,0,0,.45)}
.dg-card .tag{display:inline-block;font-size:11.5px;color:rgba(241,240,255,.7);border:1px solid rgba(169,149,212,.35);border-radius:10px;padding:2px 8px;margin-bottom:8px;line-height:1.4}
.dg-card h3{margin:0 0 6px;font-family:'Cormorant Garamond','Noto Serif','Times New Roman',serif;font-weight:500;font-size:21px;color:#F4D69A}
.dg-card p{margin:0 0 6px;font-size:15px;line-height:1.55}
.dg-card p.hoi{font-family:'Cormorant Garamond','Noto Serif','Times New Roman',serif;font-style:italic;font-size:20px;line-height:1.45;color:#F4D69A;margin:4px 0 8px}
.dg-card .so{font-size:13px;color:rgba(241,240,255,.72)}
.dg-card .src{font-size:12px;color:rgba(241,240,255,.55)}.dg-card .src a{color:#A995D4}
.dg-row{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}
.dg-go{height:40px;border-radius:20px;border:0;padding:0 18px;font-weight:600;font-size:14px;cursor:pointer;background:linear-gradient(180deg,#F4D69A,#e2b768);color:#1b1430!important}
.dg-ghost{height:40px;border-radius:20px;padding:0 16px;font-size:14px;cursor:pointer;background:rgba(20,28,69,.5);border:1px solid rgba(169,149,212,.35)}
.dg-lbl{position:absolute;transform:translate(-50%,-100%);font-size:12.5px;color:#F1F0FF;white-space:nowrap;pointer-events:none;text-shadow:0 1px 8px rgba(0,0,0,.9);transition:opacity .5s;opacity:0}
.dg-lbl.on{opacity:1}
.dg-lbl.gold{color:#F4D69A}
@media (max-height:500px) and (orientation:landscape){.dg-card{left:auto;right:max(12px,env(safe-area-inset-right,0px));transform:none;width:min(360px,46vw);bottom:10px;padding:10px 14px;max-height:calc(100vh - 66px);overflow:auto}.dg-card h3{font-size:18px}.dg-card p{font-size:13.5px;line-height:1.45}.dg-sw{left:max(14px,env(safe-area-inset-left,0px));transform:none}}
@media (max-width:720px){.dg-card{padding:12px 15px}.dg-card h3{font-size:19px}.dg-card p{font-size:14px}}
`;

function el(tag, cls, txt) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt) e.textContent = txt.normalize ? txt.normalize('NFC') : txt;
  return e;
}

export function createDoiGocNhin(THREE, ctx) {
  const { renderer, REDUCE, LITE, MOB, onExit, trk, fade, chu: C } = ctx;
  const CH = C.chang;
  const V3 = THREE.Vector3;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const ease = (x) => { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  let seed = 777;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const gauss = () => { let u = 0, v = 0; while (u === 0) u = rnd(); while (v === 0) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  const disposables = [];
  const keep = (x) => { disposables.push(x); return x; };
  const loader = new THREE.TextureLoader();
  function tex(url) { const t = keep(loader.load(url)); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; return t; }
  const IMG = '/vu-tru/anh/';
  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.001, 1e7);

  function starfield(n, R) {
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const v = new V3(gauss(), gauss(), gauss()).normalize().multiplyScalar(R);
      pos.set([v.x, v.y, v.z], i * 3);
      const b = 0.4 + rnd() * 0.6; col.set([b, b, b * (0.95 + rnd() * 0.1)], i * 3);
    }
    const g = keep(new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = keep(new THREE.PointsMaterial({ size: 1.4, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false }));
    const p = new THREE.Points(g, m); p.frustumCulled = false; return p;
  }
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.45)'); gr.addColorStop(0.6, 'rgba(255,255,255,.08)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return keep(new THREE.CanvasTexture(c));
  })();
  function glow(color, size, op, onTop) {
    const m = keep(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(color).convertSRGBToLinear(), transparent: true, opacity: op, depthWrite: false, depthTest: !onTop, blending: THREE.AdditiveBlending }));
    const s = new THREE.Sprite(m); s.scale.set(size, size, 1); if (onTop) s.renderOrder = 10; return s;
  }
  function ringLine(r, color, op, onTop) {
    const pts = []; for (let i = 0; i <= 128; i++) { const a = i / 128 * Math.PI * 2; pts.push(new V3(Math.cos(a) * r, 0, Math.sin(a) * r)); }
    const g = keep(new THREE.BufferGeometry().setFromPoints(pts));
    const m = keep(new THREE.LineBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false, depthTest: !onTop }));
    const l = new THREE.Line(g, m); if (onTop) l.renderOrder = 9; return l;
  }
  const seg = MOB || LITE ? 48 : 72;
  const sphere = keep(new THREE.SphereGeometry(1, seg, Math.round(seg / 2)));
  const earthTex = tex(IMG + (LITE ? 'trai-dat-1k.jpg' : 'trai-dat-2k.jpg'));
  const moonTex = tex(IMG + 'mat-trang-1k.jpg');
  const earthMat = keep(new THREE.MeshLambertMaterial({ map: earthTex }));
  const moonMat = keep(new THREE.MeshLambertMaterial({ map: moonTex }));

  /* Điểm trên mặt cầu theo kinh độ / vĩ độ, khớp với cách SphereGeometry trải ảnh */
  function lonLat(lon, lat) {
    const phi = (lon + 180) / 360 * Math.PI * 2, th = (90 - lat) * Math.PI / 180;
    return new V3(-Math.cos(phi) * Math.sin(th), Math.cos(th), Math.sin(phi) * Math.sin(th));
  }
  const HOME = lonLat(106.7, 10.8); // TP.HCM

  /* ============ Cảnh A: Trái Đất, chặng 1 và 2 ============ */
  const SUN_DIR = new V3(1, 0, 0);
  const A = { scene: new THREE.Scene() };
  {
    const s = A.scene;
    A.stars = starfield(LITE ? 1500 : 2500, 5e5); A.stars.renderOrder = 0; A.stars.material.depthTest = false; s.add(A.stars);
    const sun = new THREE.DirectionalLight(0xffffff, 1.45); sun.position.copy(SUN_DIR).multiplyScalar(100); s.add(sun);
    A.amb = new THREE.AmbientLight(0x30365a, 0.3); s.add(A.amb);
    A.earth = new THREE.Mesh(sphere, earthMat); s.add(A.earth);
    A.moon = new THREE.Mesh(sphere, moonMat); A.moon.scale.setScalar(0.273); s.add(A.moon);
    // bầu trời nhìn từ mặt đất: một vòm bao quanh máy quay, màu theo độ cao Mặt Trời, có dải đồi thấp ở chân trời
    A.skyU = { uUp: { value: new V3() }, uEast: { value: new V3() }, uNorth: { value: new V3() }, uSun: { value: SUN_DIR.clone() } };
    const skyMat = keep(new THREE.ShaderMaterial({
      uniforms: A.skyU, side: THREE.BackSide, transparent: true, depthWrite: false, depthTest: false,
      vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: [
        'uniform vec3 uUp,uEast,uNorth,uSun;varying vec3 vD;',
        'void main(){vec3 d=normalize(vD);float el=dot(d,uUp);float az=atan(dot(d,uNorth),dot(d,uEast));',
        'float hill=.006+.012*(.5+.5*sin(az*3.+1.3))*(.6+.4*sin(az*7.+.4))+.004*sin(az*19.+2.);',
        'float sa=dot(uSun,uUp);float day=smoothstep(-.18,.12,sa);',
        'float k=max(dot(d,uSun),0.);float dusk=(1.-smoothstep(.0,.35,abs(sa)))*pow(k,6.);',
        'vec3 top=mix(vec3(.024,.04,.105),vec3(.2,.42,.78),day);vec3 hor=mix(vec3(.06,.07,.16),vec3(.62,.76,.9),day);',
        'vec3 sky=mix(hor,top,smoothstep(0.,.5,el));sky+=vec3(1.,.48,.18)*dusk*.85+vec3(1.,.9,.7)*pow(k,160.)*day*.35;',
        'float a=clamp(day*.97+dusk*.6,0.,1.);',
        'vec3 gr=mix(vec3(.012,.016,.03),vec3(.07,.09,.07),day*.8);',
        'float g=1.-smoothstep(hill-.004,hill+.004,el);',
        'gl_FragColor=vec4(mix(sky,gr,g),mix(a,1.,g));}',
      ].join('\n'),
    }));
    A.sky = new THREE.Mesh(keep(new THREE.SphereGeometry(50, 48, 24)), skyMat); A.sky.renderOrder = 1; A.sky.frustumCulled = false; s.add(A.sky);
    A.sunDisc = glow('#fff6e4', 3.2, 1, true); A.sunHalo = glow('#ffcf7a', 11, 0.35, true); s.add(A.sunDisc, A.sunHalo);
    // nhìn từ trên cao: Mặt Trời (rất xa) chỉ là vầng sáng ở mép phải
    A.sunFar = glow('#ffd58a', 9, 0.9); A.sunFar.position.set(11, 0, 0); s.add(A.sunFar);
    A.me = glow('#F4D69A', 0.32, 1, true); s.add(A.me);
  }
  // Mặt Trăng trong cảnh A: khoảng cách thu nhỏ, đứng gần yên (một ngày chỉ đi ~13 độ)
  const MOON_A = 28;
  A.moonAng = 2.3;

  /* ============ Cảnh B: tâm khối lượng chung ============ */
  const BARY = 4700 / 6371; // ≈ 0,74 bán kính Trái Đất (Britannica)
  const D_B = 10; // khoảng cách Trái Đất - Mặt Trăng đã thu nhỏ (thật ~60)
  const B = { scene: new THREE.Scene() };
  {
    const s = B.scene;
    s.add(starfield(LITE ? 1500 : 2500, 5e5));
    const l = new THREE.DirectionalLight(0xffffff, 1.4); l.position.set(1, 0.35, 0.5); s.add(l);
    s.add(new THREE.AmbientLight(0x30365a, 0.35));
    B.earth = new THREE.Mesh(sphere, earthMat); s.add(B.earth);
    B.moon = new THREE.Mesh(sphere, moonMat); B.moon.scale.setScalar(0.273); s.add(B.moon);
    B.dot = glow('#ffc94a', 0.45, 1, true); s.add(B.dot);
    B.eRing = ringLine(BARY, 0xf4d69a, 0.55, true); s.add(B.eRing);
    B.mRing = ringLine(D_B - BARY, 0xa995d4, 0.28, false); s.add(B.mRing);
  }

  /* ============ Cảnh C: cả cặp đi quanh Mặt Trời ============ */
  const ORB = 60;
  const Cs = { scene: new THREE.Scene() };
  {
    const s = Cs.scene;
    s.add(starfield(LITE ? 1500 : 2500, 5e5));
    const sunM = keep(new THREE.MeshBasicMaterial({ map: tex(IMG + 'mat-troi-1k.jpg'), color: new THREE.Color(1.25, 1.05, 0.85) }));
    Cs.sun = new THREE.Mesh(sphere, sunM); Cs.sun.scale.setScalar(7); s.add(Cs.sun);
    s.add(glow('#ffcf7a', 26, 0.55), glow('#ff9a4a', 46, 0.2));
    s.add(new THREE.PointLight(0xffffff, 2.0, 0, 0));
    s.add(new THREE.AmbientLight(0x30365a, 0.3));
    s.add(ringLine(ORB, 0xa995d4, 0.3, false));
    Cs.pair = new THREE.Group(); s.add(Cs.pair);
    Cs.earth = new THREE.Mesh(sphere, earthMat); Cs.earth.scale.setScalar(2.2); Cs.pair.add(Cs.earth);
    Cs.moon = new THREE.Mesh(sphere, moonMat); Cs.moon.scale.setScalar(0.6); Cs.pair.add(Cs.moon);
    Cs.eg = glow('#9fc2ff', 9, 0.45); Cs.pair.add(Cs.eg);
  }

  /* ---------- Giao diện ---------- */
  const app = document.getElementById('app') || document.body;
  if (!document.getElementById('dgStyle')) { const st0 = el('style'); st0.id = 'dgStyle'; st0.textContent = CSS; document.head.appendChild(st0); }
  const layer = el('div', 'dg'); layer.id = 'dgLayer'; layer.setAttribute('role', 'region'); layer.setAttribute('aria-label', 'Đổi góc nhìn');
  const top = el('div', 'dg-top');
  const bBack = el('button', 'dg-b', C.nutQuayLai); bBack.type = 'button';
  const dots = el('div', 'dg-dots'); CH.forEach(() => dots.appendChild(el('i')));
  const spacer = el('span'); spacer.style.width = '96px';
  top.append(bBack, dots, spacer);
  const sw = el('div', 'dg-sw'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Chọn chỗ đứng để nhìn');
  const swGround = el('button', '', C.congTac.matDat), swHigh = el('button', '', C.congTac.trenCao);
  swGround.type = swHigh.type = 'button'; sw.append(swGround, swHigh);
  const card = el('div', 'dg-card'); card.setAttribute('aria-live', 'polite');
  const lbls = [el('div', 'dg-lbl'), el('div', 'dg-lbl')];
  layer.append(top, sw, ...lbls, card);
  app.appendChild(layer);

  let exiting = false;
  const st = { active: false, step: 0, local: 0, time: 0, busy: false, high: false, view: 0, toggles: 0, day: 0, dayRate: 1 / 36, drag: 0 };

  // bắt đầu ngay trước lúc Mặt Trời mọc ở chỗ đứng
  (function findDawn() {
    let best = 0, prev = null;
    for (let i = 0; i < 720; i++) {
      const f = i / 720; const n = HOME.clone().applyAxisAngle(new V3(0, 1, 0), f * Math.PI * 2);
      const sa = n.dot(SUN_DIR);
      if (prev !== null && prev < -0.06 && sa >= -0.06) { best = f; break; }
      prev = sa;
    }
    st.day = best;
  })();

  function renderCard() {
    const b = CH[st.step];
    card.innerHTML = '';
    card.append(el('span', 'tag', b.nhan), el('h3', '', b.ten));
    card.append(el('p', st.step === CH.length - 1 ? 'hoi' : '', b.chu));
    if (b.so) card.append(el('p', 'so', b.so));
    if (b.nguon) { const src = el('p', 'src'); src.append('Nguồn: '); const a = el('a', '', b.nguon.ten); a.href = b.nguon.url; a.target = '_blank'; a.rel = 'noopener'; src.append(a); card.append(src); }
    const row = el('div', 'dg-row');
    let first;
    if (st.step < CH.length - 1) {
      const go = el('button', 'dg-go', C.nutTiep); go.type = 'button'; go.onclick = () => goStep(st.step + 1);
      const stop = el('button', 'dg-ghost', C.nutBoQua); stop.type = 'button'; stop.onclick = () => { trk && trk('doi_goc_bo_qua_' + (st.step + 1)); exit('earth'); };
      row.append(go, stop); first = go;
      if (st.step === 3) { const lx = el('button', 'dg-ghost', C.nutLui); lx.type = 'button'; lx.onclick = () => { trk && trk('doi_goc_lui_ra_xa'); exit('lui'); }; row.append(lx); }
    } else {
      const home = el('button', 'dg-go', C.nutVe); home.type = 'button'; home.onclick = () => exit('planet');
      const free = el('button', 'dg-ghost', C.nutTuDo); free.type = 'button'; free.onclick = () => exit('earth');
      row.append(home, free); first = home;
    }
    card.append(row);
    setTimeout(() => { try { first.focus({ preventScroll: true }); } catch (e) { /* */ } }, 60);
    Array.from(dots.children).forEach((d, i) => d.classList.toggle('on', i === st.step));
  }
  function paintSwitch() {
    swGround.setAttribute('aria-pressed', String(!st.high)); swHigh.setAttribute('aria-pressed', String(st.high));
    sw.style.display = st.step === 1 ? '' : 'none';
  }
  function setupStep() {
    st.local = REDUCE ? 99 : 0;
    if (st.step === 0) { st.high = false; st.view = 0; }
    if (st.step === 1) { st.high = true; st.view = 1; }
    lbls.forEach((l) => { l.classList.remove('on'); });
    renderCard(); paintSwitch();
    trk && trk('doi_goc_buoc_' + (st.step + 1));
  }
  function goStep(n) {
    if (st.busy) return; st.busy = true;
    fade(true);
    setTimeout(() => { if (exiting) return; st.step = n; setupStep(); setTimeout(() => { if (!exiting) fade(false); st.busy = false; }, 120); }, 700);
  }
  function setHigh(h) {
    if (st.high === h || st.busy) return;
    st.toggles++; trk && trk(h ? 'doi_goc_tren_cao' : 'doi_goc_mat_dat');
    // đổi chỗ đứng bằng mờ dần (đỡ chóng mặt hơn bay máy quay từ mặt đất lên)
    st.busy = true; fade(true);
    setTimeout(() => { if (exiting) return; st.high = h; st.view = h ? 1 : 0; paintSwitch(); setTimeout(() => { if (!exiting) fade(false); st.busy = false; }, 100); }, 650);
  }
  swGround.onclick = () => setHigh(false);
  swHigh.onclick = () => setHigh(true);

  // kéo ngang: cho thời gian chạy nhanh hơn / lùi lại
  let drag = null;
  layer.addEventListener('pointerdown', (e) => { if (e.target !== layer) return; drag = { x: e.clientX }; try { layer.setPointerCapture(e.pointerId); } catch (er) { /* */ } });
  layer.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x; drag.x = e.clientX; st.day += dx / Math.max(320, window.innerWidth) * 0.5; st.drag += Math.abs(dx); });
  const up = () => { drag = null; };
  layer.addEventListener('pointerup', up); layer.addEventListener('pointercancel', up);
  const onKey = (e) => {
    if (!st.active) return;
    if (e.key === 'Escape') exit('earth');
    else if (e.key === 'ArrowRight') st.day += 0.02; else if (e.key === 'ArrowLeft') st.day -= 0.02;
  };
  window.addEventListener('keydown', onKey);
  bBack.onclick = () => exit('earth');

  /* ---------- Khung hình ---------- */
  const tmp = new V3(), tgt = new V3(), YAX = new V3(0, 1, 0);
  const camAz = { v: null };
  function fitDist(span, usable) {
    const vfov = camera.fov * Math.PI / 180, hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    return (span / 2) / Math.tan(Math.min(vfov * usable, hfov * 0.92) / 2);
  }
  function label(i, pos, text, gold, show) {
    const lb = lbls[i]; if (!lb) return;
    if (lb.dataset.t !== text) { lb.dataset.t = text; lb.textContent = text; }
    lb.classList.toggle('gold', !!gold);
    tmp.copy(pos).project(camera);
    const W = window.innerWidth, H = window.innerHeight;
    lb.style.left = clamp((tmp.x * 0.5 + 0.5) * W, 80, W - 80) + 'px';
    lb.style.top = ((-tmp.y * 0.5 + 0.5) * H - 10) + 'px';
    lb.classList.toggle('on', !!show && tmp.z < 1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05);
  }

  function frameA(dt) {
    if (!REDUCE && !drag) st.day += dt * st.dayRate;
    const rot = st.day * Math.PI * 2;
    A.earth.rotation.y = rot;
    const N = HOME.clone().applyAxisAngle(YAX, rot);
    const E = new V3().crossVectors(YAX, N).normalize();
    const Nn = new V3().crossVectors(N, E).normalize();
    A.moon.position.set(Math.cos(A.moonAng) * MOON_A, 0, -Math.sin(A.moonAng) * MOON_A);
    A.moon.lookAt(0, 0, 0);
    const sunAlt = SUN_DIR.dot(N);
    A.amb.intensity = 0.3;
    if (!st.high) {
      // đứng trên mặt đất
      A.earth.visible = false; A.sky.visible = true; A.sunFar.visible = false; A.me.visible = false;
      const eye = N.clone().multiplyScalar(1.0008);
      camera.fov = MOB ? 62 : 55;
      // máy quay đứng yên trên mặt đất, nhìn về chân trời: buổi sáng nhìn về phía Đông để thấy Mặt Trời mọc,
      // buổi chiều quay dần sang phía Tây để thấy Mặt Trời lặn (lúc quay, Mặt Trời đang ở cao, ngoài khung hình)
      const moonDir = A.moon.position.clone().sub(eye).normalize();
      const az = SUN_DIR.dot(E) >= 0 ? 0 : Math.PI;
      if (camAz.v === null) camAz.v = az;
      // đi từ Đông qua Nam sang Tây (ở vĩ độ Bắc, Mặt Trời đi ngang bầu trời phía Nam)
      camAz.v += clamp(az - camAz.v, -dt * 0.9, dt * 0.9);
      const pitch = 0.2;
      // góc phương vị đo từ Đông, đi qua Nam (âm theo trục Bắc) tới Tây
      const dir = E.clone().multiplyScalar(Math.cos(camAz.v)).addScaledVector(Nn, -Math.sin(camAz.v)).multiplyScalar(Math.cos(pitch)).addScaledVector(N, Math.sin(pitch));
      camera.position.copy(eye); camera.up.copy(N); camera.lookAt(tmp.copy(eye).add(dir));
      A.sky.position.copy(eye);
      A.skyU.uUp.value.copy(N); A.skyU.uEast.value.copy(E); A.skyU.uNorth.value.copy(Nn);
      A.sunDisc.position.copy(eye).addScaledVector(SUN_DIR, 40); A.sunHalo.position.copy(A.sunDisc.position);
      const vis = clamp((sunAlt - 0.0) / 0.04, 0, 1);
      A.sunDisc.material.opacity = vis; A.sunHalo.material.opacity = 0.35 * vis;
      const mAlt = moonDir.dot(N);
      A.moon.visible = mAlt > 0.03;
      A.stars.material.opacity = 0.85 * (1 - clamp((sunAlt + 0.1) / 0.2, 0, 1));
      A.stars.visible = true;
      label(0, tmp.copy(A.sunDisc.position), '', false, false);
      lbls[1].classList.remove('on');
    } else {
      // nhìn từ trên cao
      A.earth.visible = true; A.sky.visible = false; A.sunDisc.material.opacity = 0; A.sunHalo.material.opacity = 0; A.sunFar.visible = true; A.moon.visible = false;
      A.stars.material.opacity = 0.85;
      camera.fov = 45; camera.aspect = window.innerWidth / window.innerHeight;
      const d = Math.max(fitDist(MOB ? 3.4 : 3.0, 0.62), 5.5);
      tgt.set(MOB ? 0.15 : 0.5, -0.55, 0);
      camera.position.set(tgt.x, tgt.y + d * 0.55, d * 0.84); camera.up.set(0, 1, 0); camera.lookAt(tgt);
      A.me.position.copy(N).multiplyScalar(1.015);
      tmp.copy(N); const facing = tmp.dot(camera.position.clone().sub(N).normalize()) > 0.15;
      A.me.visible = facing;
      label(0, A.me.position.clone().addScaledVector(YAX, 0.18), C.ban, true, facing && st.local > 0.6);
      label(1, A.sunFar.position.clone().add(new V3(-2.6, 1.6, 0)), 'Mặt Trời (rất xa) →', false, st.local > 1);
    }
    camera.aspect = window.innerWidth / window.innerHeight; camera.near = 0.0005; camera.far = 1e7; camera.updateProjectionMatrix();
    renderer.render(A.scene, camera);
  }

  function frameB(dt) {
    const t = st.time;
    const th = REDUCE ? 0.6 : t * Math.PI * 2 / 14;
    const u = new V3(Math.cos(th), 0, -Math.sin(th));
    B.earth.position.copy(u).multiplyScalar(-BARY);
    B.moon.position.copy(u).multiplyScalar(D_B - BARY);
    B.earth.rotation.y = REDUCE ? 0 : t * 0.4; B.moon.lookAt(B.earth.position);
    camera.fov = 45; camera.aspect = window.innerWidth / window.innerHeight;
    // đầu tiên sát Trái Đất để thấy chấm vàng nằm bên trong, rồi lùi ra thấy cả hai
    const k = ease((st.local - 1.8) / 5.5);
    const fit = fitDist(2 * D_B + 1, 0.66);
    const d = 5.2 + (fit - 5.2) * k;
    tgt.set(0, 0, 0);
    const lift = Math.tan(camera.fov * Math.PI / 360) * d * 0.3 * k;
    tgt.y -= lift;
    const view = new V3(0, 0.62 + 0.5 * k, 1).normalize();
    camera.position.copy(tgt).addScaledVector(view, d); camera.up.set(0, 1, 0); camera.lookAt(tgt);
    camera.near = 0.01; camera.far = 1e7; camera.updateProjectionMatrix();
    label(0, new V3(0, 0.45, 0), C.tamChung, true, st.local > 0.8);
    label(1, B.moon.position.clone().add(new V3(0, 0.6, 0)), 'Mặt Trăng', false, k > 0.6);
    renderer.render(B.scene, camera);
  }

  function frameC(dt) {
    const t = st.time;
    const ph = REDUCE ? 2.2 : 2.2 + t * Math.PI * 2 / 40;
    Cs.pair.position.set(Math.cos(ph) * ORB, 0, -Math.sin(ph) * ORB);
    const mth = REDUCE ? 0.8 : t * Math.PI * 2 / 5;
    Cs.moon.position.set(Math.cos(mth) * 5.5, 0, -Math.sin(mth) * 5.5);
    Cs.earth.rotation.y = REDUCE ? 0 : t * 0.6; Cs.sun.rotation.y = t * 0.01;
    camera.fov = 45; camera.aspect = window.innerWidth / window.innerHeight;
    const k = ease((st.local - 0.4) / 4.5);
    const fit = fitDist(2 * ORB + 14, 0.62);
    const near = Cs.pair.position.clone();
    const d = 14 + (fit - 14) * (st.step === 4 ? 1 : k);
    tgt.copy(near).lerp(new V3(0, 0, 0), st.step === 4 ? 1 : k);
    tgt.y -= Math.tan(camera.fov * Math.PI / 360) * d * 0.3;
    const view = new V3(0, 0.75, 1).normalize();
    camera.position.copy(tgt).addScaledVector(view, d); camera.up.set(0, 1, 0); camera.lookAt(tgt);
    camera.near = 0.05; camera.far = 1e7; camera.updateProjectionMatrix();
    label(0, Cs.pair.position.clone().add(new V3(0, 4, 0)), 'Trái Đất và Mặt Trăng', false, st.local > 1 && st.step === 3);
    label(1, new V3(0, 9.5, 0), 'Mặt Trời', false, st.local > 2 && st.step === 3);
    renderer.render(Cs.scene, camera);
  }

  function frame(dt) {
    dt = Math.min(dt, 0.1);
    st.time += dt; st.local += dt;
    if (st.step <= 1) frameA(dt); else if (st.step === 2) frameB(dt); else frameC(dt);
  }

  function start() {
    st.active = true; app.classList.add('dg-on'); renderer.setClearColor(0x03040c, 1);
    st.step = 0; setupStep();
    trk && trk('doi_goc_bat_dau');
  }
  function exit(dest) { if (exiting) return; exiting = true; if (st.toggles) trk && trk('doi_goc_so_lan_doi_' + Math.min(st.toggles, 5)); onExit(dest); }
  function dispose() {
    st.active = false; window.removeEventListener('keydown', onKey);
    try { layer.remove(); } catch (e) { /* */ }
    app.classList.remove('dg-on');
    disposables.forEach((x) => { try { x.dispose(); } catch (e) { /* */ } }); disposables.length = 0;
  }
  return { start, frame, dispose, get active() { return st.active; }, _st: st };
}
