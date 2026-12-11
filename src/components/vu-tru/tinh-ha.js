/* Du hành Tinh hà (bản thử đầu tiên).
 * Một không gian riêng nằm trong cùng vũ trụ /vu-tru: dùng chung renderer và canvas,
 * chỉ được tải khi người xem bấm "Tinh hà". Khi rời đi, mọi tài nguyên GPU được giải phóng.
 * Toàn bộ hình ảnh do mã tạo ra (mô phỏng nghệ thuật), không dùng ảnh có bản quyền.
 */

const PAL = {
  navy: '#060A1B', indigo: '#141C45', violet: '#57468A', lavender: '#A995D4', gold: '#F4D69A', white: '#F1F0FF',
};

const LOI = {
  c1: 'Bên ngoài thế giới quen thuộc của chúng ta, còn rất nhiều điều chưa được nhìn thấy.',
  c2: 'Những gì ta nhìn thấy chưa bao giờ là tất cả những gì đang tồn tại.',
  den: 'Một chiếc đèn từ Khoảng trời chung cũng đang trôi về phía dòng sông sao.',
  luuY: 'Du hành Tinh hà là một trải nghiệm mô phỏng nghệ thuật lấy cảm hứng từ thiên văn học. Kích thước, khoảng cách, màu sắc và tốc độ có thể được điều chỉnh nhằm phục vụ trải nghiệm. Các liên hệ giữa thiên thể và thế giới nội tâm là biểu tượng nghệ thuật, không phải chiêm tinh học hay những khẳng định về ảnh hưởng của thiên thể đối với tâm lý con người.',
  hinh: 'Mọi hình ảnh trong Tinh hà do AIMIND tạo bằng mã, không phải ảnh chụp. Đây không phải một tuyến đường có thật trong Ngân Hà.',
};

const DIEM = [
  {
    id: 'tinh-van',
    hoi: 'Tinh vân là gì?',
    nhanh: 'Tinh vân là một đám mây khí và bụi khổng lồ trong không gian. Có những tinh vân là nơi sao mới đang hình thành, có những tinh vân là phần còn lại sau khi một ngôi sao già nổ tung.',
    sau: [
      'Trong một đám mây như vậy, lực hấp dẫn kéo khí và bụi lại thành từng cụm. Cụm càng lớn thì lực kéo càng mạnh. Đến một lúc, cụm tự sụp vào trong, phần lõi nóng dần lên, và một ngôi sao bắt đầu hình thành.',
      'Tinh vân Xoắn Ốc (Helix) cách Trái Đất khoảng 700 năm ánh sáng. Dù đi bằng tốc độ ánh sáng, chuyến đi tới đó vẫn mất khoảng bảy thế kỷ.',
      'Màu của tinh vân bạn đang thấy ở đây là màu nghệ thuật. Trong nhiều ảnh thiên văn, màu cũng được xử lý để thể hiện những loại ánh sáng mắt người không thấy được.',
    ],
    nguon: { ten: 'NASA Space Place: What Is a Nebula?', url: 'https://spaceplace.nasa.gov/nebula/en/' },
  },
  {
    id: 'nhin-ve-qua-khu',
    hoi: 'Vì sao nhìn sao cũng là nhìn về quá khứ?',
    nhanh: 'Ánh sáng cần thời gian để đi. Một ngôi sao cách ta 100 năm ánh sáng thì ánh sáng ta thấy hôm nay đã rời ngôi sao ấy khoảng 100 năm trước.',
    sau: [
      'Ánh sáng đi khoảng 300.000 km mỗi giây. Một năm ánh sáng là quãng đường ánh sáng đi trong một năm, khoảng 9 nghìn tỉ km. Đây là đơn vị đo khoảng cách, không phải đo thời gian.',
      'Ánh nắng mất khoảng 8 phút để tới Trái Đất. Thiên hà Tiên Nữ (Andromeda) cách ta khoảng 2,5 triệu năm ánh sáng, nên ta đang thấy nó như nó từng là khoảng 2,5 triệu năm trước.',
      'Càng nhìn xa, ta càng nhìn về những thời điểm xưa hơn của vũ trụ.',
    ],
    chiem: 'Có những điều ta đang nhìn thấy hôm nay nhưng đã bắt đầu từ rất lâu trước đó.',
    nguon: { ten: 'NASA Space Place: What Is a Light-Year?', url: 'https://spaceplace.nasa.gov/light-year/en/' },
  },
];

const CANH = ['Khởi hành', 'Giữa những vì sao', 'Miền tinh vân', 'Dòng sông sao', 'Trở về'];
const CANH_T = [0, 15, 35, 65, 100];
const DUR = 100;

const CSS = `
#thFade{position:absolute;inset:0;z-index:60;background:#060A1B;opacity:0;pointer-events:none;transition:opacity 1s ease}
#app.th-on>*:not(#gl):not(#thLayer):not(#thFade){visibility:hidden!important}
.th{position:absolute;inset:0;z-index:50;color:#F1F0FF;touch-action:none;user-select:none;-webkit-user-select:none;font-family:inherit}
.th button{font:inherit;color:inherit}
.th-ui{transition:opacity .6s ease}
.th.quiet .th-ui{opacity:0;pointer-events:none}
.th.dim .th-top,.th.dim .th-bar{opacity:0;pointer-events:none}
.th-top,.th-bar{transition:opacity .8s ease}
.th-end .more{background:none;border:0;color:#cfc6ee;font:inherit;font-size:13px;cursor:pointer;padding:6px;margin-top:2px;text-decoration:underline;text-underline-offset:3px}
.th-top{position:absolute;left:0;right:0;top:max(12px,env(safe-area-inset-top,0px));display:flex;align-items:center;justify-content:space-between;padding:0 max(14px,env(safe-area-inset-right,0px)) 0 max(14px,env(safe-area-inset-left,0px));pointer-events:none}
.th-top>*{pointer-events:auto}
.th-b{background:rgba(20,28,69,.42);border:1px solid rgba(169,149,212,.28);border-radius:20px;height:38px;padding:0 14px;cursor:pointer;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-size:13.5px;white-space:nowrap;display:inline-flex;align-items:center;gap:6px}
.th-b:hover,.th-b:focus-visible{border-color:rgba(244,214,154,.6);outline:none}
.th-b.ic{width:38px;padding:0;justify-content:center}
.th-b[aria-pressed=true]{color:#F4D69A;border-color:rgba(244,214,154,.55)}
.th-b svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.th-dots{display:flex;gap:9px;align-items:center;opacity:.55}
.th-dots i{width:6px;height:6px;border-radius:50%;background:rgba(241,240,255,.35);transition:background .6s,transform .6s}
.th-dots i.on{background:#F4D69A;transform:scale(1.35)}
.th-bar{position:absolute;left:50%;transform:translateX(-50%);bottom:max(16px,env(safe-area-inset-bottom,0px));display:flex;gap:8px;align-items:center;flex-wrap:nowrap}
.th-cap{position:absolute;left:50%;bottom:22%;transform:translateX(-50%);width:min(560px,86vw);text-align:center;font-family:'Cormorant Garamond','Noto Serif','Times New Roman',serif;font-style:italic;font-size:clamp(19px,2.4vw,25px);line-height:1.45;color:#F1F0FF;text-shadow:0 2px 18px rgba(6,10,27,.9);opacity:0;transition:opacity 1.6s ease;pointer-events:none}
.th-cap.on{opacity:.92}
.th-toast{position:absolute;left:50%;top:16%;transform:translateX(-50%);width:min(460px,86vw);text-align:center;font-size:14px;line-height:1.5;color:#F4D69A;opacity:0;transition:opacity 1.4s ease;pointer-events:none;text-shadow:0 2px 14px rgba(6,10,27,.9)}
.th-toast.on{opacity:.9}
.th-kp{position:absolute;transform:translate(-50%,-50%);display:flex;align-items:center;gap:8px;background:none;border:0;cursor:pointer;padding:6px;opacity:0;transition:opacity .9s ease;pointer-events:none}
.th-kp.on{opacity:1;pointer-events:auto}
.th-kp .o{width:14px;height:14px;border-radius:50%;border:1.5px solid #F4D69A;box-shadow:0 0 14px rgba(244,214,154,.8);flex:none}
.th-kp .t{font-size:13.5px;color:#F1F0FF;background:rgba(6,10,27,.55);border:1px solid rgba(169,149,212,.3);border-radius:14px;padding:5px 11px;white-space:nowrap}
.th-kp:focus-visible .t{border-color:#F4D69A;outline:none}
.th-card,.th-end,.th-info{position:absolute;left:50%;transform:translateX(-50%);bottom:max(76px,calc(env(safe-area-inset-bottom,0px) + 70px));width:min(460px,calc(100vw - 28px));max-height:min(62vh,520px);overflow:auto;background:rgba(10,14,40,.86);border:1px solid rgba(169,149,212,.3);border-radius:18px;padding:18px 20px 16px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);font-size:14.5px;line-height:1.6;box-shadow:0 20px 60px rgba(0,0,0,.45)}
.th-card h3,.th-end h3,.th-info h3{margin:0 30px 8px 0;font-family:'Cormorant Garamond','Noto Serif','Times New Roman',serif;font-weight:500;font-size:22px;line-height:1.3;color:#F4D69A}
.th-card p,.th-info p{margin:0 0 10px;color:rgba(241,240,255,.9)}
.th-card .src{font-size:12.5px;color:rgba(241,240,255,.6)}
.th-card .src a{color:#A995D4}
.th-card .more{background:none;border:0;color:#F4D69A;cursor:pointer;padding:2px 0;font-size:13.5px;font-weight:600}
.th-card .chiem{font-family:'Cormorant Garamond','Noto Serif','Times New Roman',serif;font-style:italic;font-size:17px;color:#F4D69A}
.th-card .lbl{font-size:12px;color:rgba(241,240,255,.55);margin:12px 0 4px}
.th-x{position:absolute;top:10px;right:12px;width:32px;height:32px;border-radius:50%;border:0;background:rgba(255,255,255,.06);color:#F1F0FF;font-size:20px;line-height:1;cursor:pointer}
.th-end{bottom:auto;top:50%;transform:translate(-50%,-50%);text-align:center;background:rgba(10,14,40,.6)}
.th-end .opts{display:flex;flex-direction:column;gap:8px;margin-top:10px}
.th-end .opts button{height:42px;border-radius:21px;border:1px solid rgba(169,149,212,.35);background:rgba(20,28,69,.5);cursor:pointer;font-size:14.5px}
.th-end .opts:first-of-type button:first-child{background:linear-gradient(180deg,#F4D69A,#e2b768);color:#1b1430;border:0;font-weight:600}
.th-end small{display:block;margin-top:12px;font-size:12px;color:rgba(241,240,255,.55);line-height:1.5}
.th-sh{position:absolute;left:50%;bottom:30px;transform:translateX(-50%);font-size:13px;color:rgba(241,240,255,.7);opacity:0;transition:opacity 1s;pointer-events:none}
.th-sh.on{opacity:1}
@media (max-width:720px){.th-bar{gap:6px}.th-b{height:36px;padding:0 11px;font-size:12.5px}.th-b.ic{width:36px}.th-b .lb{display:none}.th-cap{bottom:26%}}
`;

function el(tag, cls, txt) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt) e.textContent = txt.normalize ? txt.normalize('NFC') : txt;
  return e;
}

const ICON = {
  pause: '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/></svg>',
  full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  center: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.5"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.2"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  text: '<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h10M5 17h7"/></svg>',
};

export function createTinhHa(THREE, ctx) {
  const { renderer, REDUCE, LITE, MOB, onExit, trk } = ctx;
  const Q = LITE ? 0.35 : MOB ? 0.6 : 1; // mức chất lượng: số hạt
  const V3 = THREE.Vector3;
  const L = (h) => new THREE.Color(h).convertSRGBToLinear();
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  let seed = 7919;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const gauss = () => { let u = 0, v = 0; while (u === 0) u = rnd(); while (v === 0) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.5, 40000);
  const disposables = [];
  const keep = (x) => { disposables.push(x); return x; };

  /* ---------- Lớp 1: nền xa ---------- */
  const skyGroup = new THREE.Group();
  scene.add(skyGroup);
  // trục của dòng sông sao (dùng chung cho nền và dải sao)
  const RIVER_ROT = new THREE.Euler(0.06, 0.18, 0.24);
  const RIVER_DIR = new V3(0, 0, -1).applyEuler(RIVER_ROT).normalize();
  const RIVER_UP = new V3(0, 1, 0).applyEuler(RIVER_ROT).normalize();

  const skyMat = keep(new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false,
    uniforms: { uN: { value: RIVER_UP }, uD: { value: RIVER_DIR }, uRiver: { value: 0.25 }, uOct: { value: LITE || MOB ? 2 : 3 } },
    vertexShader: 'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 vP;uniform vec3 uN;uniform vec3 uD;uniform float uRiver;uniform int uOct;
float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){if(i>=uOct)break;s+=a*n3(p);p*=2.07;a*=.5;}return s;}
void main(){vec3 d=normalize(vP);
float y=dot(d,uN);float band=exp(-y*y/0.02);
float fwd=dot(d,uD)*.5+.5;
float n=fbm(d*3.2+vec3(3.1,1.7,.4));
vec3 navy=vec3(.024,.039,.106),indigo=vec3(.078,.11,.27),violet=vec3(.34,.27,.54),lav=vec3(.66,.58,.83),gold=vec3(.96,.84,.6);
vec3 c=mix(navy,indigo,.35+.4*n);
float b=band*(.35+.65*n)*(.55+.45*fwd);
c+=violet*b*.34;c+=lav*pow(b,2.2)*.18*(.4+.6*uRiver);c+=gold*pow(band*fwd,6.)*.08*uRiver;
gl_FragColor=vec4(c,1.);}`,
  }));
  const skyGeo = keep(new THREE.SphereGeometry(15000, 48, 24));
  const sky = new THREE.Mesh(skyGeo, skyMat);
  sky.renderOrder = -100; sky.frustumCulled = false;
  skyGroup.add(sky);

  /* vật liệu điểm sáng mềm, dùng chung cho mọi lớp sao */
  function pointsMat(opts) {
    return keep(new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: {
        uPR: { value: renderer.getPixelRatio() }, uScale: { value: opts.scale || 0 }, uAlpha: { value: opts.alpha == null ? 1 : opts.alpha },
        uMin: { value: opts.min || 1 }, uFloor: { value: opts.floor || 0.2 }, uCam: { value: new V3() }, uBox: { value: opts.box || 0 }, uT: { value: 0 },
      },
      vertexShader: `attribute float aSize;attribute vec3 aCol;uniform float uPR,uScale,uAlpha,uMin,uBox,uFloor;uniform vec3 uCam;varying vec3 vC;varying float vA;
void main(){vec3 p=position;float fade=1.;
if(uBox>0.){p=mod(p-uCam+uBox*.5,uBox)-uBox*.5+uCam;float dd=distance(p,uCam);fade=smoothstep(uBox*.5,uBox*.28,dd)*smoothstep(1.5,5.,dd);}
vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
float s=uScale>0.?aSize*uScale/max(1.,-mv.z):aSize;
float px=max(s,uMin);gl_PointSize=min(px,48.)*uPR;
vA=uAlpha*fade*clamp(s/uMin,uFloor,1.);vC=aCol;}`,
      fragmentShader: `varying vec3 vC;varying float vA;void main(){vec2 d=gl_PointCoord-.5;float r=length(d)*2.;float a=1.-smoothstep(.0,1.,r);a=a*a*(1.+.6*(1.-smoothstep(0.,.25,r)));gl_FragColor=vec4(vC,a*vA);}`,
    }));
  }
  function makePoints(n, fill, mat) {
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n);
    const P = new V3(), C = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const s = fill(i, P, C);
      pos[i * 3] = P.x; pos[i * 3 + 1] = P.y; pos[i * 3 + 2] = P.z;
      col[i * 3] = C.r; col[i * 3 + 1] = C.g; col[i * 3 + 2] = C.b; size[i] = s;
    }
    const g = keep(new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    const p = new THREE.Points(g, mat);
    p.frustumCulled = false;
    return p;
  }
  const STAR_COLS = ['#ffffff', '#dfe6ff', '#c9d6ff', '#fff1d6', '#F4D69A', '#ffd6b0', '#cfc2f2'];
  function starCol(C, warm) {
    const r = rnd();
    C.set(STAR_COLS[r < 0.42 ? 0 : r < 0.62 ? 1 : r < 0.74 ? 2 : r < 0.84 ? 3 : r < 0.9 + (warm || 0) * 0.05 ? 4 : r < 0.95 ? 5 : 6]);
    return C;
  }

  // sao xa: gắn theo camera, không có thị sai (như ở vô cực)
  const farMat = pointsMat({ min: 1, alpha: 0.95 });
  const farStars = makePoints(Math.round(7000 * Q), (i, P, C) => {
    P.set(gauss(), gauss(), gauss()).normalize();
    // dày hơn quanh dải sông
    if (rnd() < 0.45) { P.addScaledVector(RIVER_UP, -P.dot(RIVER_UP) * 0.85).normalize(); }
    P.multiplyScalar(12000);
    starCol(C).multiplyScalar(0.55 + rnd() * 0.45);
    const r = rnd();
    return r < 0.85 ? 1 + rnd() * 1.1 : r < 0.98 ? 2 + rnd() * 1.3 : 3.2 + rnd() * 1.6;
  }, farMat);
  farStars.renderOrder = -90;
  skyGroup.add(farStars);

  /* kết cấu vẽ bằng mã: đám mây, quầng sáng, thiên hà xa */
  function canvasTex(size, draw) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    draw(g, size);
    const t = keep(new THREE.CanvasTexture(c));
    return t;
  }
  function vnoise(seedN) {
    const h = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7 + seedN * 17.3) * 43758.5453; return s - Math.floor(s); };
    return (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y); let xf = x - xi, yf = y - yi;
      xf = xf * xf * (3 - 2 * xf); yf = yf * yf * (3 - 2 * yf);
      const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
      return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
    };
  }
  function cloudTex(seedN) {
    const S = 128, nz = vnoise(seedN);
    return canvasTex(S, (g) => {
      const img = g.createImageData(S, S);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const u = x / S - 0.5, v = y / S - 0.5, r = Math.sqrt(u * u + v * v) * 2;
        let f = 0, a = 0.5, fx = x / 22, fy = y / 22;
        for (let o = 0; o < 4; o++) { f += a * nz(fx, fy); fx *= 2.03; fy *= 2.03; a *= 0.5; }
        f = f / 0.9375;
        const edge = Math.max(0, 1 - r); const al = Math.max(0, Math.min(1, (f - 0.32) * 1.9)) * edge * edge;
        const i = (y * S + x) * 4;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = 255; img.data[i + 3] = Math.round(al * 255);
      }
      g.putImageData(img, 0, 0);
    });
  }
  const glowTex = canvasTex(64, (g, S) => {
    const gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.18, 'rgba(255,255,255,.55)');
    gr.addColorStop(0.45, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
  });
  const galTex = canvasTex(64, (g, S) => {
    g.translate(S / 2, S / 2); g.scale(1, 0.38);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, S / 2);
    gr.addColorStop(0, 'rgba(255,245,220,1)'); gr.addColorStop(0.15, 'rgba(255,235,200,.6)');
    gr.addColorStop(0.5, 'rgba(200,190,255,.18)'); gr.addColorStop(1, 'rgba(200,190,255,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, S / 2, 0, Math.PI * 2); g.fill();
  });
  function sprite(tex, color, opacity, scale) {
    const m = keep(new THREE.SpriteMaterial({ map: tex, color: L(color), transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    const s = new THREE.Sprite(m);
    s.scale.set(scale, scale, 1);
    return s;
  }
  // vài thiên hà xa (minh họa)
  for (let i = 0; i < 6; i++) {
    const d = new V3(gauss(), gauss() * 0.6 + 0.2, gauss()).normalize();
    const s = sprite(galTex, i % 2 ? '#e9e0ff' : '#fff0d8', 0.55, 160 + rnd() * 200);
    s.material.rotation = rnd() * Math.PI; s.position.copy(d.multiplyScalar(11000)); s.renderOrder = -85;
    skyGroup.add(s);
  }

  /* ---------- Đường bay ---------- */
  const PATH = [
    new V3(0, 0, 0), new V3(-20, 14, -260), new V3(50, 34, -620), new V3(10, 22, -1000),
    new V3(-30, 6, -1400), new V3(10, 40, -1850), new V3(0, 110, -2300), new V3(0, 150, -2520),
  ];
  const curve = new THREE.CatmullRomCurve3(PATH, false, 'centripetal');
  const NEB_C = new V3(-10, 10, -1380);
  const RIVER_O = new V3(0, -700, -2900);

  // tốc độ theo thời gian: tăng dần lúc đầu, chậm hẳn ở cuối
  function speedAt(t) {
    return sstep(0, 9, t) * (1 + 0.18 * sstep(36, 46, t) * (1 - sstep(58, 66, t))) * (1 - sstep(78, DUR, t) * 0.985);
  }
  const UT = []; // bảng tra: thời gian → vị trí trên đường bay
  (function () {
    let acc = 0; const step = 0.05; UT.push(0);
    for (let t = step; t <= DUR + 1e-6; t += step) { acc += speedAt(t) * step; UT.push(acc); }
    for (let i = 0; i < UT.length; i++) UT[i] /= acc;
  })();
  function uAt(t) {
    const x = clamp(t, 0, DUR) / 0.05, i = Math.floor(x), f = x - i;
    if (i >= UT.length - 1) return 1;
    return UT[i] + (UT[i + 1] - UT[i]) * f;
  }

  /* ---------- Lớp 2: sao giữa đường, cụm sao ---------- */
  const midMat = pointsMat({ scale: 260, min: 1, alpha: 1 });
  const fieldN = Math.round(14000 * Q);
  const tmp = new V3();
  const midStars = makePoints(fieldN + Math.round(4500 * Q), (i, P, C) => {
    if (i < fieldN) {
      const u = rnd();
      curve.getPointAt(Math.min(u * 1.02, 1), tmp);
      const ang = rnd() * Math.PI * 2, rad = 30 + Math.pow(rnd(), 0.7) * 700;
      P.set(tmp.x + Math.cos(ang) * rad, tmp.y + Math.sin(ang) * rad * 0.8, tmp.z + (rnd() - 0.5) * 120);
      starCol(C).multiplyScalar(0.6 + rnd() * 0.4);
      const r = rnd();
      return r < 0.9 ? 1.2 + rnd() * 1.6 : 3 + rnd() * 3;
    }
    // ba cụm sao dọc đường
    const k = i % 3, cs = [new V3(-170, 50, -430), new V3(190, -20, -720), new V3(-120, 90, -960)][k];
    const sg = [42, 60, 50][k];
    P.set(cs.x + gauss() * sg, cs.y + gauss() * sg, cs.z + gauss() * sg);
    C.set(k === 1 ? '#fff1d6' : '#dfe6ff').multiplyScalar(0.7 + rnd() * 0.3);
    return 1.1 + rnd() * 2.2;
  }, midMat);
  scene.add(midStars);

  /* ---------- Miền tinh vân ---------- */
  const cloudT = [cloudTex(1), cloudTex(2), cloudTex(3)];
  const nebula = new THREE.Group();
  scene.add(nebula);
  const NEB_COLS = [PAL.violet, PAL.lavender, '#3f5fb8', '#6b4fa8', '#8a7fd0', '#2e3f8f'];
  const nebN = LITE ? 26 : MOB ? 44 : 70;
  const nebSprites = [];
  for (let i = 0; i < nebN; i++) {
    const s = sprite(cloudT[i % 3], NEB_COLS[i % NEB_COLS.length], 0, 180 + rnd() * 360);
    s.material.rotation = rnd() * Math.PI * 2;
    s.position.set(NEB_C.x + gauss() * 230, NEB_C.y + gauss() * 120, NEB_C.z + gauss() * 260);
    s.userData.base = 0.13 + rnd() * 0.16;
    s.userData.spin = (rnd() - 0.5) * 0.006;
    nebula.add(s); nebSprites.push(s);
  }
  // vài vệt ấm (ánh sao trẻ chiếu qua mây)
  for (let i = 0; i < (LITE ? 4 : 8); i++) {
    const s = sprite(cloudT[i % 3], i % 2 ? PAL.gold : '#e8a7c8', 0, 120 + rnd() * 160);
    s.position.set(NEB_C.x + gauss() * 150, NEB_C.y + gauss() * 80, NEB_C.z + gauss() * 180);
    s.userData.base = 0.08 + rnd() * 0.06; s.userData.spin = (rnd() - 0.5) * 0.004;
    nebula.add(s); nebSprites.push(s);
  }
  // quầng lớn bao quanh, để nhìn từ xa đã thấy một miền mây màu
  for (let i = 0; i < (LITE ? 5 : 10); i++) {
    const s = sprite(cloudT[i % 3], i % 3 === 0 ? PAL.lavender : i % 3 === 1 ? PAL.violet : '#3f5fb8', 0, 900 + rnd() * 600);
    s.material.rotation = rnd() * Math.PI * 2;
    s.position.set(NEB_C.x + gauss() * 260, NEB_C.y + gauss() * 160, NEB_C.z + gauss() * 260);
    s.userData.base = 0.07 + rnd() * 0.05; s.userData.spin = (rnd() - 0.5) * 0.002;
    nebula.add(s); nebSprites.push(s);
  }
  // sao trẻ trong tinh vân (minh họa)
  const youngs = [];
  for (let i = 0; i < 11; i++) {
    const p = new V3(NEB_C.x + gauss() * 170, NEB_C.y + gauss() * 90, NEB_C.z + gauss() * 200);
    const s = sprite(glowTex, i % 4 === 0 ? '#fff1d6' : '#cfe0ff', 0.9, 14 + rnd() * 18);
    s.position.copy(p); nebula.add(s); youngs.push(s);
  }

  /* ---------- Dòng sông sao ---------- */
  const river = new THREE.Group();
  river.position.copy(RIVER_O); river.rotation.copy(RIVER_ROT);
  scene.add(river);
  const riverMat = pointsMat({ scale: 520, min: 1, alpha: 0.25, floor: 0.6 });
  const RN = Math.round(52000 * Q);
  const riverPts = makePoints(RN, (i, P, C) => {
    const z = 6000 - Math.pow(rnd(), 0.85) * 22000; // chảy qua bên dưới người xem tới tận chân trời
    const mean = 520 * Math.sin(z * 0.00045) + 260 * Math.sin(z * 0.0011 + 1.3);
    const wid = 700 + Math.abs(z) * 0.05;
    const core = rnd() < 0.55;
    const x = mean + gauss() * wid * (core ? 0.4 : 1.1);
    const y = gauss() * (core ? 18 : 55) + Math.sin(z * 0.0007) * 40;
    P.set(x, y, z);
    const cd = Math.abs(x - mean) / wid;
    if (core && cd < 0.35 && rnd() < 0.5) C.set(rnd() < 0.5 ? PAL.gold : '#fff6e6');
    else if (cd > 0.8) C.set(rnd() < 0.5 ? PAL.lavender : '#9fb4ff');
    else starCol(C, 1);
    C.multiplyScalar(0.55 + rnd() * 0.45);
    const r = rnd();
    return r < 0.9 ? 1.4 + rnd() * 1.8 : r < 0.99 ? 3.5 + rnd() * 3 : 8 + rnd() * 5;
  }, riverMat);
  river.add(riverPts);
  // quầng sáng mờ dọc lòng sông
  const riverGlows = [];
  const RG = LITE ? 18 : 40;
  for (let i = 0; i < RG; i++) {
    const z = 3500 - Math.pow(i / RG, 1.1) * 17000;
    const mean = 520 * Math.sin(z * 0.00045) + 260 * Math.sin(z * 0.0011 + 1.3);
    const s = sprite(i % 3 === 0 ? glowTex : cloudT[i % 3], i % 4 === 0 ? PAL.gold : i % 2 ? PAL.lavender : PAL.violet, 0, 1300 + Math.abs(z) * 0.1 + rnd() * 600);
    s.position.set(mean + gauss() * 180, gauss() * 20, z);
    s.material.rotation = rnd() * Math.PI; s.userData.base = (i % 4 === 0 ? 0.1 : 0.14) * (i < 6 ? 1.3 : 1);
    river.add(s); riverGlows.push(s);
  }

  /* ---------- Lớp 3: bụi gần (cho cảm giác đang trôi) ---------- */
  const dustMat = pointsMat({ scale: 60, min: 0.8, alpha: 0.55, box: 140 });
  const dust = makePoints(Math.round(1400 * Q), (i, P, C) => {
    P.set((rnd() - 0.5) * 140, (rnd() - 0.5) * 140, (rnd() - 0.5) * 140);
    C.set(rnd() < 0.3 ? PAL.lavender : rnd() < 0.5 ? PAL.gold : '#dfe6ff').multiplyScalar(0.5 + rnd() * 0.4);
    return 0.6 + rnd() * 0.9;
  }, dustMat);
  scene.add(dust);

  /* ---------- Chiếc đèn tình cờ ---------- */
  const lantern = new THREE.Group();
  const lanGlow = sprite(glowTex, '#ffc277', 0, 26);
  const lanCore = sprite(glowTex, '#fff0c8', 0, 5);
  lantern.add(lanGlow, lanCore);
  scene.add(lantern);

  /* ---------- Điểm khám phá ---------- */
  const KP_POS = [new V3(70, 30, -1180), new V3(-150, 150, -2620)];
  const kpGlows = KP_POS.map((p) => { const s = sprite(glowTex, PAL.gold, 0.0, 10); s.position.copy(p); scene.add(s); return s; });
  const KP_WIN = [[38, 66], [80, 1e9]]; // khoảng thời gian (giây) điểm khám phá xuất hiện trong hành trình

  /* ---------- Giao diện ---------- */
  const app = document.getElementById('app') || document.body;
  let style = document.getElementById('thStyle');
  if (!style) { style = el('style'); style.id = 'thStyle'; style.textContent = CSS; document.head.appendChild(style); }
  const layer = el('div', 'th'); layer.id = 'thLayer'; layer.setAttribute('role', 'region'); layer.setAttribute('aria-label', 'Du hành Tinh hà');
  layer.tabIndex = -1;
  const top = el('div', 'th-top th-ui');
  const bBack = el('button', 'th-b'); bBack.type = 'button'; bBack.innerHTML = ICON.back + '<span>Trở về</span>';
  const dots = el('div', 'th-dots'); dots.setAttribute('aria-hidden', 'true');
  CANH.forEach((c) => { const i = el('i'); i.title = c; dots.appendChild(i); });
  const bInfo = el('button', 'th-b ic'); bInfo.type = 'button'; bInfo.innerHTML = ICON.info; bInfo.setAttribute('aria-label', 'Về Du hành Tinh hà');
  top.append(bBack, dots, bInfo);

  const bar = el('div', 'th-bar th-ui');
  const mkB = (icon, label, ic) => { const b = el('button', 'th-b' + (ic ? ' ic' : '')); b.type = 'button'; b.innerHTML = icon + (ic ? '' : '<span class="lb">' + label + '</span>'); b.setAttribute('aria-label', label); b.title = label; return b; };
  const bPlay = mkB(ICON.pause, 'Tạm dừng', true);
  const bSpeed = el('button', 'th-b'); bSpeed.type = 'button'; bSpeed.textContent = '1×'; bSpeed.setAttribute('aria-label', 'Tốc độ: 1 lần'); bSpeed.title = 'Tốc độ';
  const bMode = mkB('', 'Tự do'); bMode.querySelector('.lb').style.display = 'inline';
  const bCenter = mkB(ICON.center, 'Về vị trí mặc định', true);
  const bCap = mkB(ICON.text, 'Lời dẫn', true);
  const bHide = mkB(ICON.eye, 'Ẩn giao diện', true);
  const bFull = mkB(ICON.full, 'Toàn màn hình', true);
  const canFull = !!(document.documentElement.requestFullscreen);
  bar.append(bPlay, bSpeed, bMode, bCenter, bCap, bHide);
  if (canFull) bar.append(bFull);

  const cap = el('div', 'th-cap'); cap.setAttribute('aria-live', 'polite');
  const toastEl = el('div', 'th-toast'); toastEl.setAttribute('aria-live', 'polite');
  const sh = el('div', 'th-sh', 'Chạm vào màn hình để hiện lại các nút');
  const kpEls = DIEM.map((d) => {
    const b = el('button', 'th-kp th-ui'); b.type = 'button';
    b.append(el('span', 'o'), el('span', 't', d.hoi));
    b.setAttribute('aria-label', 'Điểm khám phá: ' + d.hoi);
    b.tabIndex = -1;
    return b;
  });
  const card = el('div', 'th-card'); card.hidden = true; card.setAttribute('role', 'dialog');
  const endP = el('div', 'th-end'); endP.hidden = true; endP.setAttribute('role', 'dialog');
  const infoP = el('div', 'th-info'); infoP.hidden = true; infoP.setAttribute('role', 'dialog');
  layer.append(top, cap, toastEl, ...kpEls, bar, card, endP, infoP, sh);
  app.appendChild(layer);

  /* ---------- Trạng thái ---------- */
  const st = {
    active: false, mode: 'guided', playing: true, speed: 1, jt: 0, quiet: false,
    look: { yaw: 0, pitch: 0, lastDrag: -10 }, free: { pos: new V3(), anchor: new V3(), yaw: 0, pitch: 0, baseQ: new THREE.Quaternion() },
    caps: true, capShown: {}, ended: false, reduceCut: -1, fov: 58, time: 0, fpsN: 0, fpsT: 0, fps: 0,
  };
  try { st.caps = localStorage.getItem('vu_tru_loi_dan') !== '0'; } catch (e) { /* */ }
  bCap.setAttribute('aria-pressed', String(st.caps));

  function toast(t, ms) {
    toastEl.textContent = t.normalize ? t.normalize('NFC') : t; toastEl.classList.add('on');
    clearTimeout(toast.h); toast.h = setTimeout(() => toastEl.classList.remove('on'), ms || 6000);
  }
  function caption(t, ms) {
    if (!st.caps || st.quiet) return;
    cap.textContent = t.normalize ? t.normalize('NFC') : t; cap.classList.add('on');
    clearTimeout(caption.h); caption.h = setTimeout(() => cap.classList.remove('on'), ms || 7000);
  }
  function setPlaying(p) {
    st.playing = p; bPlay.innerHTML = p ? ICON.pause : ICON.play;
    bPlay.setAttribute('aria-label', p ? 'Tạm dừng' : 'Tiếp tục'); bPlay.title = p ? 'Tạm dừng' : 'Tiếp tục';
  }
  function setQuiet(q) {
    st.quiet = q; layer.classList.toggle('quiet', q);
    if (q) { cap.classList.remove('on'); closeCard(); sh.classList.add('on'); setTimeout(() => sh.classList.remove('on'), 3200); }
  }
  function setMode(m) {
    if (m === st.mode) return;
    if (m === 'free') {
      st.free.pos.copy(camera.position); st.free.anchor.copy(camera.position);
      st.free.baseQ.copy(camera.quaternion); st.free.yaw = 0; st.free.pitch = 0;
      endP.hidden = true;
    } else {
      st.look.yaw = 0; st.look.pitch = 0;
      if (st.jt >= DUR) { st.jt = DUR; }
    }
    st.mode = m;
    bMode.querySelector('.lb').textContent = m === 'free' ? 'Du hành' : 'Tự do';
    bMode.setAttribute('aria-label', m === 'free' ? 'Chuyển sang Du hành' : 'Chuyển sang Khám phá tự do');
    bPlay.style.display = m === 'free' ? 'none' : ''; bSpeed.style.display = m === 'free' ? 'none' : '';
    if (m === 'free') toast(MOB ? 'Kéo để nhìn quanh · chụm hai ngón để tiến, lùi' : 'Kéo để nhìn quanh · cuộn chuột để tiến, lùi', 4500);
  }

  function openCard(d) {
    st.wasPlaying = st.playing; setPlaying(false);
    card.innerHTML = '';
    const x = el('button', 'th-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Đóng'); x.onclick = closeCard;
    card.append(x, el('h3', '', d.hoi), el('p', '', d.nhanh));
    const src = el('p', 'src'); src.append('Nguồn: '); const a = el('a', '', d.nguon.ten); a.href = d.nguon.url; a.target = '_blank'; a.rel = 'noopener'; src.append(a);
    const more = el('button', 'more', 'Hiểu sâu hơn ▾'); more.type = 'button';
    const deep = el('div'); deep.hidden = true;
    d.sau.forEach((t) => deep.append(el('p', '', t)));
    if (d.chiem) { deep.append(el('div', 'lbl', 'Một liên tưởng, không phải khoa học')); deep.append(el('p', 'chiem', d.chiem)); }
    more.onclick = () => { deep.hidden = !deep.hidden; more.textContent = deep.hidden ? 'Hiểu sâu hơn ▾' : 'Thu gọn ▴'; };
    card.append(src, more, deep);
    card.hidden = false; x.focus({ preventScroll: true });
    trk && trk('tinh_ha_diem_' + d.id.replace(/-/g, '_'));
  }
  function closeCard() { if (card.hidden) return; card.hidden = true; if (st.wasPlaying && st.mode === 'guided' && !st.ended) setPlaying(true); }
  kpEls.forEach((b, i) => { b.onclick = (e) => { e.stopPropagation(); openCard(DIEM[i]); }; });

  function showEnd() {
    st.ended = true; endP.innerHTML = ''; cap.classList.remove('on');
    endP.append(el('h3', '', 'Bạn có thể ở lại bao lâu tùy thích'));
    const o = el('div', 'opts');
    const add = (t, f) => { const b = el('button', '', t); b.type = 'button'; b.onclick = f; o.append(b); return b; };
    const first = add('Ở lại ngắm nhìn', () => { endP.hidden = true; });
    add('Về tiểu hành tinh của tôi', () => exit('planet'));
    /* G6 (11/12): màn kết chỉ còn 2 lối chính, các lối khác gói trong "Lựa chọn khác" */
    const o2 = el('div', 'opts'); o2.hidden = true;
    const add2 = (t, f) => { const b = el('button', '', t); b.type = 'button'; b.onclick = f; o2.append(b); return b; };
    add2('Khám phá tự do', () => { endP.hidden = true; setMode('free'); });
    add2('Du hành lại', () => { endP.hidden = true; restart(); });
    add2('Về Khoảng trời chung', () => exit('sky'));
    const more = el('button', 'more', 'Lựa chọn khác'); more.type = 'button'; more.setAttribute('aria-expanded', 'false');
    more.onclick = () => { o2.hidden = false; more.hidden = true; more.setAttribute('aria-expanded', 'true'); const f = o2.querySelector('button'); f && f.focus({ preventScroll: true }); };
    endP.append(o, more, o2, el('small', '', 'Hình ảnh trong Tinh hà là mô phỏng nghệ thuật, không phải ảnh chụp.'));
    endP.hidden = false; first.focus({ preventScroll: true });
    trk && trk('tinh_ha_het_hanh_trinh');
  }
  function showInfo() {
    infoP.innerHTML = '';
    const x = el('button', 'th-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Đóng'); x.onclick = () => { infoP.hidden = true; };
    infoP.append(x, el('h3', '', 'Du hành Tinh hà'), el('p', '', 'Tinh hà là cách gọi giàu chất thơ của dải sao trên bầu trời, thường gợi tới Ngân Hà. Đây không phải một cấp cấu trúc trong thiên văn học.'), el('p', '', LOI.hinh), el('p', '', LOI.luuY), el('p', '', 'Phím tắt: Dấu cách để tạm dừng, mũi tên để nhìn quanh, H để ẩn giao diện, Esc để đóng khung.'));
    infoP.hidden = false; x.focus({ preventScroll: true });
  }

  function restart() {
    st.jt = 0; st.ended = false; st.capShown = {}; st.reduceCut = -1; setMode('guided'); setPlaying(true); endP.hidden = true;
  }

  /* ---------- Điều khiển ---------- */
  bPlay.onclick = () => { if (st.ended) { restart(); return; } setPlaying(!st.playing); };
  const SPEEDS = [1, 1.5, 0.5];
  bSpeed.onclick = () => {
    st.speed = SPEEDS[(SPEEDS.indexOf(st.speed) + 1) % SPEEDS.length];
    bSpeed.textContent = String(st.speed).replace('.', ',') + '×'; bSpeed.setAttribute('aria-label', 'Tốc độ: ' + String(st.speed).replace('.', ',') + ' lần');
  };
  bMode.onclick = () => setMode(st.mode === 'free' ? 'guided' : 'free');
  bCenter.onclick = () => {
    if (st.mode === 'free') { st.free.pos.copy(st.free.anchor); st.free.yaw = 0; st.free.pitch = 0; } else { st.look.yaw = 0; st.look.pitch = 0; }
  };
  bCap.onclick = () => { st.caps = !st.caps; bCap.setAttribute('aria-pressed', String(st.caps)); if (!st.caps) cap.classList.remove('on'); try { localStorage.setItem('vu_tru_loi_dan', st.caps ? '1' : '0'); } catch (e) { /* */ } };
  bHide.onclick = () => setQuiet(true);
  bFull.onclick = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch (e) { /* */ } };
  bInfo.onclick = showInfo;
  bBack.onclick = () => exit('sky');

  // kéo để nhìn quanh, chụm/cuộn để tiến lùi (chế độ tự do)
  const ptrs = {}; let drag = null, pinch = null, moved = 0;
  /* G6 (11/12): thanh nút tự mờ sau 4 giây không chạm khi đang du hành; chạm, rê chuột hay bấm phím là hiện lại */
  let lastAct = performance.now();
  const wake = () => { lastAct = performance.now(); layer.classList.remove('dim'); };
  layer.addEventListener('pointerdown', wake, true); layer.addEventListener('pointermove', wake, true);
  window.addEventListener('keydown', wake, true);
  function autoDim() {
    const can = st.active && st.mode === 'guided' && st.playing && !st.ended && card.hidden && endP.hidden && infoP.hidden && !st.quiet;
    if (can && performance.now() - lastAct > 4000) layer.classList.add('dim');
    else if (!can) layer.classList.remove('dim');
  }
  layer.addEventListener('pointerdown', (e) => {
    if (e.target !== layer) return;
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    const ids = Object.keys(ptrs);
    if (ids.length === 1) { drag = { x: e.clientX, y: e.clientY }; moved = 0; }
    if (ids.length === 2) { const a = ptrs[ids[0]], b = ptrs[ids[1]]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) }; }
    try { layer.setPointerCapture(e.pointerId); } catch (er) { /* */ }
  });
  layer.addEventListener('pointermove', (e) => {
    if (!ptrs[e.pointerId]) return;
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    const ids = Object.keys(ptrs);
    if (ids.length >= 2 && pinch) {
      const a = ptrs[ids[0]], b = ptrs[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (st.mode === 'free') moveFree((d - pinch.d) * 1.6);
      pinch.d = d; moved += 10; return;
    }
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    const k = 0.0042;
    if (st.mode === 'free') { st.free.yaw += dx * k; st.free.pitch = clamp(st.free.pitch + dy * k, -1.2, 1.2); }
    else { st.look.yaw = clamp(st.look.yaw + dx * k, -0.75, 0.75); st.look.pitch = clamp(st.look.pitch + dy * k, -0.5, 0.5); st.look.lastDrag = st.time; }
  });
  const up = (e) => {
    if (!ptrs[e.pointerId]) return;
    delete ptrs[e.pointerId];
    if (Object.keys(ptrs).length < 2) pinch = null;
    if (Object.keys(ptrs).length === 0) {
      if (drag && moved < 8 && st.quiet) setQuiet(false);
      drag = null;
    }
  };
  layer.addEventListener('pointerup', up); layer.addEventListener('pointercancel', up);
  layer.addEventListener('wheel', (e) => { e.preventDefault(); if (st.mode === 'free') moveFree(-e.deltaY * (e.deltaMode === 1 ? 16 : 1) * 0.6); }, { passive: false });
  function moveFree(d) {
    const f = new V3(0, 0, -1).applyQuaternion(camera.quaternion);
    st.free.pos.addScaledVector(f, d);
    const off = st.free.pos.clone().sub(st.free.anchor);
    if (off.length() > 1400) st.free.pos.copy(st.free.anchor).addScaledVector(off.normalize(), 1400);
  }
  const onKey = (e) => {
    if (!st.active) return;
    const tag = (e.target && e.target.tagName) || '';
    if (e.key === 'Escape') {
      if (!card.hidden) closeCard(); else if (!infoP.hidden) infoP.hidden = true; else if (st.quiet) setQuiet(false); else if (!endP.hidden) endP.hidden = true;
      return;
    }
    if (tag === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) return;
    if (e.key === ' ') { e.preventDefault(); if (st.mode === 'guided') bPlay.onclick(); }
    else if (e.key === 'h' || e.key === 'H') setQuiet(!st.quiet);
    else if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      const dx = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0, dy = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
      if (st.mode === 'free') { if (e.shiftKey) moveFree(-dy * 60); else { st.free.yaw += dx * 0.08; st.free.pitch = clamp(st.free.pitch + dy * 0.08, -1.2, 1.2); } }
      else { st.look.yaw = clamp(st.look.yaw + dx * 0.08, -0.75, 0.75); st.look.pitch = clamp(st.look.pitch + dy * 0.08, -0.5, 0.5); st.look.lastDrag = st.time; }
    } else if (st.mode === 'free' && (e.key === '+' || e.key === '=' || e.key === 'w' || e.key === 'W')) moveFree(60);
    else if (st.mode === 'free' && (e.key === '-' || e.key === 's' || e.key === 'S')) moveFree(-60);
  };
  window.addEventListener('keydown', onKey);

  /* ---------- Khung hình ---------- */
  const P0 = new V3(), T0 = new V3(), LK = new V3(), Mtmp = new THREE.Matrix4(), UPV = new V3(0, 1, 0);
  const RIVER_LOOK = RIVER_O.clone().add(RIVER_DIR.clone().multiplyScalar(3600));
  const qYaw = new THREE.Quaternion(), qPitch = new THREE.Quaternion(), AX = new V3(0, 1, 0), AXX = new V3(1, 0, 0);
  const REDUCE_AT = [7, 26, 50, 84, DUR];

  function sceneIndex(t) { let k = 0; for (let i = 0; i < CANH_T.length; i++) if (t >= CANH_T[i]) k = i; return t >= DUR ? 4 : k; }
  let lastScene = -1;

  function guidedPose(t) {
    const u = uAt(t);
    curve.getPointAt(u, P0);
    curve.getTangentAt(Math.min(u + 0.004, 1), T0);
    LK.copy(P0).add(T0.multiplyScalar(200));
    const w = sstep(0.66, 0.96, u);
    LK.lerp(RIVER_LOOK, w * 0.92);
    // khởi hành: nhìn hơi ngoái lại phía Khoảng trời chung rồi quay dần về phía trước
    camera.position.copy(P0);
    Mtmp.lookAt(P0, LK, UPV);
    camera.quaternion.setFromRotationMatrix(Mtmp);
  }

  function frame(dt) {
    autoDim();
    st.time += dt;
    const W = window.innerWidth, H = window.innerHeight;
    // giữ người xem trong hành trình
    const reading = !card.hidden;
    if (st.mode === 'guided' && st.playing && !reading) {
      st.jt = Math.min(DUR, st.jt + dt * st.speed);
      if (st.jt >= DUR && !st.ended) { setPlaying(false); showEnd(); }
    }
    let t = st.jt;
    if (REDUCE && st.mode === 'guided') {
      // giảm chuyển động: các khung cảnh đứng yên, chuyển bằng mờ dần
      let k = 0; for (let i = 0; i < REDUCE_AT.length; i++) if (t >= CANH_T[i]) k = i;
      if (k !== st.reduceCut) { st.reduceCut = k; ctx.fade(true); setTimeout(() => ctx.fade(false), 700); }
      t = REDUCE_AT[k];
    }
    if (st.mode === 'guided') {
      guidedPose(t);
      // trôi nhẹ trở lại hướng nhìn mặc định sau khi người xem thả tay
      if (st.time - st.look.lastDrag > 2.5) { const k = Math.min(1, dt * 0.6); st.look.yaw -= st.look.yaw * k; st.look.pitch -= st.look.pitch * k; }
      qYaw.setFromAxisAngle(AX, -st.look.yaw); qPitch.setFromAxisAngle(AXX, -st.look.pitch);
      camera.quaternion.multiply(qYaw).multiply(qPitch);
      // ở lại ngắm: dao động rất nhẹ
      if (st.ended && !REDUCE) { qYaw.setFromAxisAngle(AX, Math.sin(st.time * 0.05) * 0.04); camera.quaternion.multiply(qYaw); }
    } else {
      camera.position.lerp(st.free.pos, Math.min(1, dt * 3));
      qYaw.setFromAxisAngle(AX, -st.free.yaw); qPitch.setFromAxisAngle(AXX, -st.free.pitch);
      camera.quaternion.copy(st.free.baseQ).multiply(qYaw).multiply(qPitch);
    }
    const climax = st.mode === 'guided' ? sstep(64, 82, t) : 1;
    const fovT = 58 + 14 * climax;
    st.fov += (fovT - st.fov) * Math.min(1, dt * 1.5);
    camera.fov = st.fov; camera.aspect = W / H; camera.updateProjectionMatrix();

    // các lớp
    skyGroup.position.copy(camera.position);
    const pr = renderer.getPixelRatio();
    [farMat, midMat, riverMat, dustMat].forEach((m) => { m.uniforms.uPR.value = pr; });
    dustMat.uniforms.uCam.value.copy(camera.position);
    const intro = sstep(0, 4, st.jt) + (st.mode === 'free' ? 1 : 0);
    farMat.uniforms.uAlpha.value = 0.95 * Math.min(1, intro);
    midMat.uniforms.uAlpha.value = Math.min(1, intro) * (1 - 0.5 * climax);
    const rv = 0.22 + 0.78 * climax;
    riverMat.uniforms.uAlpha.value = rv * Math.min(1, intro);
    skyMat.uniforms.uRiver.value = rv;
    riverGlows.forEach((s) => { s.material.opacity = s.userData.base * rv; });
    // mây tinh vân: mờ dần khi camera đi quá gần một mảng để không thành tấm phẳng
    nebSprites.forEach((s) => {
      const d = s.position.distanceTo(camera.position), r = s.scale.x;
      s.material.opacity = s.userData.base * sstep(r * 0.35, r * 1.1, d) * (1 - sstep(2200, 3600, d) * 0.6);
      if (!REDUCE) s.material.rotation += s.userData.spin * dt;
    });
    youngs.forEach((s, i) => { s.material.opacity = 0.75 + (REDUCE ? 0 : 0.15 * Math.sin(st.time * 0.4 + i)); });

    // chiếc đèn tình cờ (cảnh Dòng sông sao)
    const lt = (st.mode === 'guided' ? st.jt : -1) - 68;
    if (lt > 0 && lt < 22) {
      const a = sstep(0, 3, lt) * (1 - sstep(17, 22, lt));
      const f = new V3(0, 0, -1).applyQuaternion(camera.quaternion), r = new V3(1, 0, 0).applyQuaternion(camera.quaternion), u = new V3(0, 1, 0).applyQuaternion(camera.quaternion);
      const base = st.lanBase || (st.lanBase = camera.position.clone().addScaledVector(f, 160).addScaledVector(r, 70).addScaledVector(u, -18));
      lantern.position.copy(base).addScaledVector(new V3(-1, 0.25, -0.6), lt * 5.5);
      lanGlow.material.opacity = 0.75 * a; lanCore.material.opacity = 0.95 * a;
      const fl = REDUCE ? 1 : 1 + 0.06 * Math.sin(st.time * 6.3) + 0.04 * Math.sin(st.time * 11.7);
      lanGlow.scale.setScalar(26 * fl);
      if (!st.capShown.den && lt > 2) { st.capShown.den = 1; toast(LOI.den, 7000); }
    } else { lanGlow.material.opacity = 0; lanCore.material.opacity = 0; if (lt <= 0) st.lanBase = null; }

    // lời dẫn
    if (st.mode === 'guided') {
      if (!st.capShown.c1 && st.jt > 2.5) { st.capShown.c1 = 1; caption(LOI.c1, 7500); }
      if (!st.capShown.c2 && st.jt > 77) { st.capShown.c2 = 1; caption(LOI.c2, 8000); }
    }
    // chỉ báo phân cảnh
    const sc = st.mode === 'guided' ? sceneIndex(st.jt) : -1;
    if (sc !== lastScene) { lastScene = sc; Array.from(dots.children).forEach((d, i) => d.classList.toggle('on', i === sc)); }

    // điểm khám phá: chỉ hiện khi đang ở gần và nằm trong tầm nhìn
    const v = new V3();
    KP_POS.forEach((p, i) => {
      const winOk = st.mode === 'free' || (st.jt >= KP_WIN[i][0] && st.jt <= KP_WIN[i][1]);
      const d = p.distanceTo(camera.position);
      v.copy(p).project(camera);
      const vis = winOk && !st.quiet && endP.hidden && d < 900 && v.z < 1 && Math.abs(v.x) < 0.92 && Math.abs(v.y) < 0.85;
      const b = kpEls[i];
      kpGlows[i].material.opacity = (winOk && d < 1400 ? 0.9 : 0) * (REDUCE ? 1 : 0.85 + 0.15 * Math.sin(st.time * 1.6 + i));
      if (vis) { b.style.left = ((v.x * 0.5 + 0.5) * W) + 'px'; b.style.top = ((-v.y * 0.5 + 0.5) * H) + 'px'; }
      if (vis !== b.classList.contains('on')) { b.classList.toggle('on', vis); b.tabIndex = vis ? 0 : -1; }
    });

    renderer.render(scene, camera);
  }

  /* ---------- Vào và ra ---------- */
  function start() {
    st.active = true; wake(); layer.hidden = false; app.classList.add('th-on');
    restart();
    renderer.setClearColor(0x060a1b, 1);
    setTimeout(() => { try { bPlay.focus({ preventScroll: true }); } catch (e) { /* */ } }, 50);
    trk && trk('tinh_ha_bat_dau');
    window.__thJump = (t) => { st.jt = t; if (t < DUR) { st.ended = false; endP.hidden = true; setPlaying(true); } };
  }
  let exiting = false;
  function exit(dest) {
    if (exiting) return; exiting = true;
    trk && trk('tinh_ha_tro_ve');
    onExit(dest || 'sky');
  }
  function dispose() {
    st.active = false;
    try { delete window.__thJump; } catch (e) { /* */ }
    window.removeEventListener('keydown', onKey);
    try { layer.remove(); } catch (e) { /* */ }
    app.classList.remove('th-on');
    disposables.forEach((d) => { try { d.dispose(); } catch (e) { /* */ } });
    disposables.length = 0;
  }

  return { start, frame, dispose, get active() { return st.active; } };
}
