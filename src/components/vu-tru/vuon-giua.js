/* Vườn giữa của tiểu hành tinh: bản B++ (chắp ghép giấy), chị Hằng duyệt 11/12/2026.
   Một vòng vườn quanh bệ đèn giữa, người xem chọn màu đất và tối đa 3 món.
   Để nhẹ trên điện thoại: phần đứng yên được gộp thành một khối (màu theo đỉnh + thớ giấy dùng chung)
   và một lớp nét viền; phần chuyển động gộp theo từng nhóm. Giảm chuyển động thì cảnh đứng yên,
   đồ họa nhẹ thì bỏ đom đóm, cánh hoa rơi, khói, gợn sóng và nét viền. */

export function createVuon(THREE, api) {
  var T = THREE, STILL = !!api.REDUCE, LITE = !!api.LITE;
  var root = new T.Group(); root.name = 'vuon-giua';
  var ticks = [], disposables = [];
  var H = 0.2, RING = 4.4;

  function C(h) { return new T.Color(h).convertSRGBToLinear(); }
  function keep(x) { disposables.push(x); return x; }

  /* thớ giấy dùng chung, 128 px */
  var paper = (function () {
    var cv = document.createElement('canvas'); cv.width = cv.height = 128; var x = cv.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, 128, 128);
    var s = 7;
    function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    for (var i = 0; i < 2600; i++) { var v = 220 + rnd() * 35 | 0; x.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')'; x.fillRect(rnd() * 128, rnd() * 128, 1 + rnd() * 2, 1); }
    x.strokeStyle = 'rgba(0,0,0,.05)';
    for (var j = 0; j < 30; j++) { x.beginPath(); x.moveTo(rnd() * 128, rnd() * 128); x.lineTo(rnd() * 128, rnd() * 128); x.stroke(); }
    var t = new T.CanvasTexture(cv); t.wrapS = t.wrapT = T.RepeatWrapping; return t;
  })();
  var glowTex = (function () {
    var cv = document.createElement('canvas'); cv.width = cv.height = 64; var x = cv.getContext('2d');
    var g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,226,150,1)'); g.addColorStop(.35, 'rgba(255,190,90,.5)'); g.addColorStop(1, 'rgba(255,170,60,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(cv);
  })();

  var paperMat = keep(new T.MeshStandardMaterial({ vertexColors: true, map: paper, roughness: 1, flatShading: true }));
  var inkMat = keep(new T.LineBasicMaterial({ color: C(0x5a3e30), transparent: true, opacity: .55 }));
  var lampMat = keep(new T.MeshBasicMaterial({ vertexColors: true, map: paper, toneMapped: false }));

  /* các khối dựng tạm: { geo, col, ink, lamp } trong một Object3D; sau đó gộp */
  function part(geo, col, opt) {
    var m = new T.Mesh(geo); m.userData.col = col; m.userData.ink = !(opt && opt.noInk); m.userData.lamp = !!(opt && opt.lamp);
    return m;
  }

  /* gộp mọi khối trong group thành 1 mesh giấy (+1 mesh đèn sáng) + 1 lớp nét viền */
  function bake(group, opt) {
    group.updateMatrixWorld(true);
    var inv = new T.Matrix4().copy(group.matrixWorld).invert();
    var buckets = { p: { pos: [], nor: [], uv: [], col: [] }, l: { pos: [], nor: [], uv: [], col: [] } }, ink = [];
    var victims = [];
    group.traverse(function (o) {
      if (!o.isMesh || o.userData.col === undefined) return;
      victims.push(o);
      var m = new T.Matrix4().multiplyMatrices(inv, o.matrixWorld);
      var g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      g.applyMatrix4(m);
      if (!g.attributes.normal) g.computeVertexNormals();
      var b = o.userData.lamp ? buckets.l : buckets.p, c = C(o.userData.col), n = g.attributes.position.count;
      var pa = g.attributes.position.array, na = g.attributes.normal.array, ua = g.attributes.uv ? g.attributes.uv.array : null;
      for (var i = 0; i < n; i++) {
        b.pos.push(pa[i * 3], pa[i * 3 + 1], pa[i * 3 + 2]); b.nor.push(na[i * 3], na[i * 3 + 1], na[i * 3 + 2]);
        if (ua) b.uv.push(ua[i * 2], ua[i * 2 + 1]); else b.uv.push(0, 0);
        b.col.push(c.r, c.g, c.b);
      }
      if (o.userData.ink && !LITE && !(opt && opt.noInk)) {
        var e = new T.EdgesGeometry(o.geometry, 25); e.applyMatrix4(m);
        var ea = e.attributes.position.array; for (var k = 0; k < ea.length; k++) ink.push(ea[k]);
        e.dispose();
      }
      g.dispose();
    });
    victims.forEach(function (o) { o.parent.remove(o); o.geometry.dispose(); });
    var out = [];
    [['p', paperMat], ['l', lampMat]].forEach(function (k) {
      var b = buckets[k[0]]; if (!b.pos.length) return;
      var g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(b.pos, 3));
      g.setAttribute('normal', new T.Float32BufferAttribute(b.nor, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(b.uv, 2));
      g.setAttribute('color', new T.Float32BufferAttribute(b.col, 3));
      var mesh = new T.Mesh(keep(g), k[1]);
      if (k[0] === 'p' && opt && opt.shadow) { mesh.castShadow = true; mesh.receiveShadow = true; }
      group.add(mesh); out.push(mesh);
    });
    if (ink.length) {
      var lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(ink, 3));
      group.add(new T.LineSegments(keep(lg), inkMat));
    }
    return out;
  }

  function polar(o, a, r, y) { o.position.set(Math.cos(a) * r, y, Math.sin(a) * r); return o; }
  function jitter(geo, rMin, amt, seed) {
    var pa = geo.attributes.position, s = seed || 3;
    for (var k = 0; k < pa.count; k++) {
      var r = Math.hypot(pa.getX(k), pa.getZ(k)); if (r < rMin) continue;
      s = (s * 16807) % 2147483647; var f = 1 + ((s / 2147483647) - .5) * amt;
      pa.setX(k, pa.getX(k) * f); pa.setZ(k, pa.getZ(k) * f);
    }
    return geo;
  }

  var live = null, BOAT = null, dock = { on: false, a: 0, k: 0 };

  /* ---------- phần cố định: đảo vòng, viền, lối đá, đèn, dây đèn, thuyền giấy ---------- */
  function buildBase(S, ground) {
    var st = new T.Group(); S.add(st);
    var add = function (m) { st.add(m); return m; };
    var b = add(part(new T.CylinderGeometry(RING, RING + .4, .55, 14, 1), 0x9c6a45)); b.position.y = -.15;
    var top = add(part(new T.CylinderGeometry(RING - .05, RING, .08, 14), ground, { noInk: true })); top.position.y = .16;
    var rim = add(part(jitter(new T.CylinderGeometry(RING + .35, RING + .2, .1, 40), RING + .25, .05, 11), 0xf6efe2)); rim.position.y = .1;
    [[RING + .42, -.32, 0xb07a48], [RING + .5, -.5, 0x8a5a3a], [RING + .35, -.66, 0x6e442c]].forEach(function (q, i) {
      var m = add(part(jitter(new T.CylinderGeometry(q[0], q[0] - .05, .18, 40), 0, .03, 20 + i), q[2])); m.position.y = q[1];
    });
    var i, a;
    for (i = 0; i < 20; i++) { a = i / 20 * 6.283; var s = add(part(new T.DodecahedronGeometry(.2 + .07 * (i % 3), 0), 0xc9c3d6)); s.scale.y = .6; polar(s, a, RING + .25, .12); }
    for (i = 0; i < (LITE ? 36 : 70); i++) {
      a = i / (LITE ? 36 : 70) * 6.283 + Math.sin(i) * .03;
      var bl = add(part(new T.ConeGeometry(.06, .3 + .12 * (i % 3), 3), [0x6fae6c, 0x8fbf74, 0x4f8a5c][i % 3], { noInk: true }));
      bl.rotation.z = Math.sin(i * 7.1) * .25; polar(bl, a, RING - .15 + (i % 3) * .08, H + .15);
    }
    for (i = 0; i < 4; i++) { var ps = add(part(new T.CylinderGeometry(.28, .3, .08, 6), 0xe8dcc4)); polar(ps, 1.35 + (i % 2) * .08, 2.6 + i * .5, .22); }
    for (i = 0; i < 40; i++) {
      a = i * .157 + Math.sin(i) * .1; var r = 2.6 + (i % 4) * .45;
      if (Math.abs(((a - 1.35 + 9.42) % 6.283) - 3.14) > 2.9) continue;
      var f = add(part(new T.ConeGeometry(.1, .06, 5), [0xf0b6d2, 0xe0b061, 0xffffff, 0xf4a3b8][i % 4], { noInk: true })); f.rotation.x = Math.PI; polar(f, a, r, H + .12);
    }
    /* ba cây nấm cạnh lối đi */
    [[1.65, 3.85, 1], [1.75, 4.0, .7], [1.58, 4.05, .55]].forEach(function (q) {
      var m = new T.Group(); var stem = part(new T.CylinderGeometry(.06, .08, .22, 6), 0xfbf4e6); stem.position.y = .11; m.add(stem);
      var cap = part(new T.ConeGeometry(.2, .16, 7), 0xd8643f); cap.position.y = .28; m.add(cap);
      [0, 2, 4].forEach(function (k) { var d = part(new T.SphereGeometry(.025, 5, 4), 0xffffff, { noInk: true }); d.position.set(Math.cos(k) * .1, .3, Math.sin(k) * .1); m.add(d); });
      m.scale.setScalar(q[2] * 1.2); polar(m, q[0], q[1], H); st.add(m);
    });
    /* đèn lồng giấy sáu cạnh, dây đèn nhỏ giữa các cột */
    var LA = [1.0, 2.05, 3.0, 4.3, 5.3], LR = RING - .35, glowPos = [];
    LA.forEach(function (la) {
      var g = new T.Group(); polar(g, la, LR, H); st.add(g);
      var post = part(new T.CylinderGeometry(.04, .06, .7, 6), 0x7a5a44); post.position.y = .35; g.add(post);
      var body = part(new T.CylinderGeometry(.15, .17, .3, 6), 0xffc46a, { lamp: true, noInk: false }); body.position.y = .85; g.add(body);
      var cap = part(new T.ConeGeometry(.22, .12, 6), 0xb0603c); cap.position.y = 1.06; g.add(cap);
      for (var q = 0; q < 6; q++) { var rb = part(new T.BoxGeometry(.02, .32, .02), 0x9a4a2c, { noInk: true }); var qa = q / 6 * 6.283; rb.position.set(Math.cos(qa) * .16, .85, Math.sin(qa) * .16); g.add(rb); }
      var tas = part(new T.ConeGeometry(.04, .12, 4), 0xd8643f, { noInk: true }); tas.position.y = .62; tas.rotation.x = Math.PI; g.add(tas);
      glowPos.push(Math.cos(la) * LR, H + .85, Math.sin(la) * LR);
    });
    for (var k = 0; k < LA.length - 1; k++) {
      var p0 = new T.Vector3(Math.cos(LA[k]) * LR, H + 1.12, Math.sin(LA[k]) * LR), p1 = new T.Vector3(Math.cos(LA[k + 1]) * LR, H + 1.12, Math.sin(LA[k + 1]) * LR);
      var pts = []; for (var j = 0; j <= 12; j++) { var u = j / 12, p = p0.clone().lerp(p1, u); p.y -= Math.sin(u * Math.PI) * .35; pts.push(p); }
      for (j = 0; j < 12; j++) { var seg = part(new T.CylinderGeometry(.01, .01, pts[j].distanceTo(pts[j + 1]), 3), 0x5a3e30, { noInk: true }); seg.position.copy(pts[j]).lerp(pts[j + 1], .5); seg.lookAt(pts[j + 1]); seg.rotateX(Math.PI / 2); st.add(seg); }
      for (j = 2; j < 12; j += 2) { var bu = part(new T.SphereGeometry(.07, 6, 4), [0xffd27a, 0xf4a3b8, 0xffffff][j % 3], { lamp: true, noInk: true }); bu.position.copy(pts[j]); bu.position.y -= .05; st.add(bu); }
    }
    bake(st, { shadow: true });
    /* quầng sáng các đèn: một lớp điểm */
    var gg = new T.BufferGeometry(); gg.setAttribute('position', new T.Float32BufferAttribute(glowPos, 3));
    var gm = keep(new T.PointsMaterial({ map: glowTex, size: 1.1, transparent: true, depthWrite: false, blending: T.AdditiveBlending, sizeAttenuation: true }));
    S.add(new T.Points(keep(gg), gm));
    if (!STILL) ticks.push(function (t) { gm.opacity = .82 + .12 * Math.sin(t * 3.1); lampMat.color.setRGB(1, .93 + .05 * Math.sin(t * 3.1), .88); });

    /* thuyền giấy có nến trôi chậm quanh đảo */
    var bt = new T.Group(); S.add(bt);
    var hull = part(new T.CylinderGeometry(.5, .25, .25, 4, 1), 0xfbf4e6); hull.scale.set(1.6, 1, .55); hull.rotation.y = Math.PI / 4; bt.add(hull);
    var sail = part(new T.ConeGeometry(.3, .6, 3), 0xf0b6d2); sail.position.y = .4; sail.scale.z = .2; bt.add(sail);
    var cdl = part(new T.CylinderGeometry(.04, .04, .12, 6), 0xfbf4e6, { noInk: true }); cdl.position.set(.3, .18, 0); bt.add(cdl);
    var fl = part(new T.SphereGeometry(.035, 6, 4), 0xffc46a, { lamp: true, noInk: true }); fl.position.set(.3, .28, 0); bt.add(fl);
    bake(bt);
    var fg = new T.Sprite(keep(new T.SpriteMaterial({ map: glowTex, blending: T.AdditiveBlending, depthWrite: false, transparent: true }))); fg.scale.set(.6, .6, 1); fg.position.set(.3, .28, 0); bt.add(fg);
    BOAT = { g: bt, glow: fg, a: .9, last: 0 };
    function boat(t) {
      /* Lúc thường thuyền trôi chậm; khi "ghé bờ" thì chậm dần tới phía người xem rồi đứng lại */
      var free = .9 + Math.sin(t * .07) * .35, dt = Math.min(.1, Math.max(0, t - BOAT.last)); BOAT.last = t;
      if (dock.on) { dock.k = Math.min(1, dock.k + dt / 3.2); } else if (dock.k > 0) { dock.k = Math.max(0, dock.k - dt / 3.2); }
      var e = dock.k * dock.k * (3 - 2 * dock.k), da = dock.a - free; da = Math.atan2(Math.sin(da), Math.cos(da));
      var a = free + da * e, r = RING + 1.6 - .5 * e; BOAT.a = a;
      bt.position.set(Math.cos(a) * r, .08 + Math.sin(t * 1.3) * .03, Math.sin(a) * r); bt.rotation.y = -a; bt.rotation.z = Math.sin(t * 1.1) * .05 * (1 - .6 * e);
      var gs = .6 + .9 * e * (1 + .15 * Math.sin(t * 2.4)); fg.scale.set(gs, gs, 1);
    }
    boat(0); if (!STILL) ticks.push(boat);

    /* gợn sóng giấy trên mặt hồ */
    if (!LITE) [RING + 1.0, RING + 1.9].forEach(function (r, i) {
      var rm = keep(new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .3, side: T.DoubleSide, depthWrite: false }));
      var rr = new T.Mesh(keep(new T.RingGeometry(r, r + .05, 64)), rm); rr.rotation.x = -Math.PI / 2; rr.position.y = .03; S.add(rr);
      if (!STILL) ticks.push(function (t) { var k = 1 + .02 * Math.sin(t * .8 + i * 2); rr.scale.set(k, k, 1); rm.opacity = .25 + .12 * Math.sin(t * .8 + i * 2); });
    });

    /* đom đóm: một lớp điểm */
    if (!LITE) {
      var n = 6, fpos = new Float32Array(n * 3), fgeo = new T.BufferGeometry(); fgeo.setAttribute('position', new T.BufferAttribute(fpos, 3));
      var fm = keep(new T.PointsMaterial({ map: glowTex, size: .45, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
      S.add(new T.Points(keep(fgeo), fm));
      var ff = function (t) { for (var i = 0; i < n; i++) { var a = t * .2 + i; fpos[i * 3] = Math.cos(a) * (3 + i * .2); fpos[i * 3 + 1] = 1.5 + Math.sin(t + i) * .5; fpos[i * 3 + 2] = Math.sin(a) * (3 + i * .2); } fgeo.attributes.position.needsUpdate = true; fm.opacity = .7 + .3 * Math.sin(t * 2.2); };
      ff(0); if (!STILL) ticks.push(ff);
    }
  }

  /* ---------- các món người xem chọn, đặt ở 3 chỗ cố định (chỗ đầu tiên phía sau làm điểm nhấn) ---------- */
  var SLOT = [[-1.75, 3.2], [.45, 3.25], [3.85, 3.25]];
  function tree(S, a, r, sc, cols) {
    var g = new T.Group(); polar(g, a, r, H); g.scale.setScalar(sc); S.add(g);
    var tr = part(new T.CylinderGeometry(.16, .3, 1.6, 5), 0x8a5a40); tr.position.y = .8; g.add(tr);
    var br = part(new T.CylinderGeometry(.07, .1, .8, 5), 0x8a5a40); br.position.set(.3, 1.4, 0); br.rotation.z = -.7; g.add(br);
    bake(g, { shadow: true });
    var cv = new T.Group(); cv.position.y = 1.9; g.add(cv);
    [[.95, 0, .5, 0], [.75, .7, .3, .2], [.75, -.65, .35, -.15], [.7, .1, 1.15, .1], [.6, .2, .4, .7], [.55, -.2, .5, -.7]].forEach(function (q, i) {
      var m = part(new T.IcosahedronGeometry(q[0], 0), cols[i % cols.length]); m.position.set(q[1], q[2], q[3]); cv.add(m);
    });
    bake(cv, { shadow: true });
    if (!STILL) ticks.push(function (t) { cv.rotation.z = Math.sin(t * 1.1 + a) * .035; });
    return g;
  }
  var MK = {
    hoa: function (S, a, r) {
      var g = tree(S, a, r, 1.25, [0xf0b6d2, 0xf8d0dc, 0xe89cc0, 0xf4bcd6]);
      /* chim giấy nhỏ trên cành, thỉnh thoảng nhảy */
      var bird = new T.Group(); bird.scale.setScalar(1.8);
      var bb = part(new T.OctahedronGeometry(.13, 0), 0xffffff); bb.scale.set(1.4, 1, 1); bird.add(bb);
      var hd = part(new T.OctahedronGeometry(.08, 0), 0xffffff); hd.position.set(.15, .08, 0); bird.add(hd);
      var bk = part(new T.ConeGeometry(.03, .08, 3), 0xe0b061, { noInk: true }); bk.rotation.z = -Math.PI / 2; bk.position.set(.25, .08, 0); bird.add(bk);
      var tl = part(new T.ConeGeometry(.06, .18, 3), 0xf0b6d2); tl.rotation.z = Math.PI / 2 + .4; tl.position.set(-.2, .05, 0); bird.add(tl);
      bird.position.set(.55, 1.95, 0); g.add(bird); bake(bird);
      var by = bird.position.y;
      if (!STILL) ticks.push(function (t) { var k = t % 4; bird.position.y = by + (k < .3 ? Math.sin(k / .3 * Math.PI) * .1 : 0); bird.rotation.y = Math.sin(t * .5) * .6; });
      /* cánh hoa rụng dưới gốc */
      var low = new T.Group(); S.add(low);
      for (var i = 0; i < 26; i++) { var pa = i * 2.39, pr = Math.sqrt((i * .37) % 1) * 1.4; var pt = part(new T.CircleGeometry(.07, 5), i % 3 ? 0xf8c6dc : 0xffffff, { noInk: true }); pt.rotation.x = -Math.PI / 2; pt.position.set(Math.cos(a) * r + Math.cos(pa) * pr, H + .13, Math.sin(a) * r + Math.sin(pa) * pr); low.add(pt); }
      bake(low);
      /* cánh hoa rơi: một lớp điểm */
      if (!LITE && !STILL) {
        var n = 10, pp = new Float32Array(n * 3), pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pp, 3));
        var pm = keep(new T.PointsMaterial({ color: C(0xf8c6dc), size: .12 }));
        S.add(new T.Points(keep(pg), pm));
        ticks.push(function (t) { for (var i = 0; i < n; i++) { var k = (t * .12 + i / n) % 1; pp[i * 3] = Math.cos(a) * r + Math.sin(t + i) * .5; pp[i * 3 + 1] = 4.2 - k * 4; pp[i * 3 + 2] = Math.sin(a) * r + Math.cos(t * .7 + i) * .4; } pg.attributes.position.needsUpdate = true; });
      }
    },
    cay: function (S, a, r) { tree(S, a, r, 1.0, [0x62a06a, 0x7cc274, 0x4f8a5c]); },
    luong: function (S, a, r) {
      var g = new T.Group(); S.add(g); polar(g, a, r, H); g.rotation.y = -a + Math.PI / 2;
      var box = part(new T.BoxGeometry(1.4, .25, .7), 0xb07a48); box.position.y = .12; g.add(box);
      var soil = part(new T.SphereGeometry(.6, 8, 6, 0, 6.283, 0, 1.57), 0x7a4e32); soil.scale.set(1.05, .3, .5); soil.position.y = .24; g.add(soil);
      for (var c = 0; c < 3; c++) {
        var sp = new T.Group(); sp.position.set(-.4 + c * .4, .3, 0); g.add(sp);
        var stm = part(new T.CylinderGeometry(.015, .02, .3, 4), 0x5f9a4a, { noInk: true }); stm.position.y = .15; sp.add(stm);
        [[-1, .24], [1, .3]].forEach(function (q) { var lf = part(new T.ConeGeometry(.07, .22, 3), c % 2 ? 0x7cc274 : 0x8fd08a); lf.position.set(q[0] * .07, q[1], 0); lf.rotation.z = -q[0] * .9; sp.add(lf); });
      }
      /* hàng rào trắng phía sau, thẻ tên, bình tưới, xẻng */
      for (var q = -3; q <= 3; q++) { var pk = part(new T.BoxGeometry(.08, .42, .03), 0xfbf4e6); pk.position.set(q * .22, .25, .62); g.add(pk); }
      var rail = part(new T.BoxGeometry(1.5, .05, .03), 0xfbf4e6); rail.position.set(0, .32, .6); g.add(rail);
      var stk = part(new T.CylinderGeometry(.015, .015, .4, 4), 0xc9a172, { noInk: true }); stk.position.set(.85, .2, -.1); g.add(stk);
      var card = part(new T.BoxGeometry(.28, .18, .02), 0xfbf4e6); card.position.set(.85, .42, -.1); card.rotation.z = .08; g.add(card);
      var dot = part(new T.CircleGeometry(.04, 8), 0x6fae6c, { noInk: true }); dot.position.set(.85, .42, -.088); g.add(dot);
      var cb = part(new T.CylinderGeometry(.13, .15, .22, 6), 0xf0a8c4); cb.position.set(-.95, .11, -.35); g.add(cb);
      var spo = part(new T.CylinderGeometry(.02, .035, .28, 6), 0xf0a8c4, { noInk: true }); spo.position.set(-.77, .16, -.35); spo.rotation.z = -1; g.add(spo);
      var trb = part(new T.ConeGeometry(.06, .2, 4), 0xb8b4c8); trb.position.set(.3, .42, -.05); trb.rotation.set(Math.PI, 0, -.5); g.add(trb);
      var trh = part(new T.CylinderGeometry(.025, .025, .2, 6), 0xe0b061, { noInk: true }); trh.position.set(.39, .6, -.05); trh.rotation.z = -.5; g.add(trh);
      bake(g, { shadow: true });
    },
    ghe: function (S, a, r) {
      var g = new T.Group(); S.add(g); polar(g, a, r, H); g.scale.setScalar(1.3); g.rotation.y = -a + Math.PI / 2;
      var st = part(new T.BoxGeometry(1, .1, .35), 0xc0895e); st.position.y = .35; g.add(st);
      var bk = part(new T.BoxGeometry(1, .3, .06), 0xc0895e); bk.position.set(0, .55, -.16); g.add(bk);
      [-.4, .4].forEach(function (x) { var l = part(new T.BoxGeometry(.06, .35, .3), 0x7a5238); l.position.set(x, .17, 0); g.add(l); });
      var book = part(new T.BoxGeometry(.3, .03, .22), 0xfbf4e6); book.position.set(-.2, .42, 0); g.add(book);
      var cup = part(new T.CylinderGeometry(.05, .04, .1, 8), 0xd8643f); cup.position.set(.25, .45, 0); g.add(cup);
      bake(g, { shadow: true });
    },
    nha: function (S, a, r) {
      var g = new T.Group(); S.add(g); polar(g, a, r, H); g.scale.setScalar(1.15); g.rotation.y = -a - Math.PI / 2;
      var w = part(new T.BoxGeometry(1.3, 1.0, 1.1), 0xfbefe0); w.position.y = .5; g.add(w);
      var rf = part(new T.ConeGeometry(1.08, .8, 4), 0xd9786a); rf.position.y = 1.4; rf.rotation.y = Math.PI / 4; g.add(rf);
      var ch = part(new T.BoxGeometry(.2, .45, .2), 0x9b8a86); ch.position.set(-.35, 1.6, -.2); g.add(ch);
      var d = part(new T.BoxGeometry(.3, .55, .04), 0x8a5a3c); d.position.set(-.2, .28, .56); g.add(d);
      var wi = part(new T.BoxGeometry(.3, .3, .04), 0xffd27a, { lamp: true }); wi.position.set(.32, .6, .56); g.add(wi);
      bake(g, { shadow: true });
      if (!LITE && !STILL) {
        var pmat = keep(new T.MeshStandardMaterial({ color: C(0xeeeaf6), transparent: true, opacity: .8 })), pgeo = keep(new T.SphereGeometry(.12, 8, 6));
        var puffs = [0, 1, 2].map(function () { var pf = new T.Mesh(pgeo, pmat.clone()); keep(pf.material); g.add(pf); return pf; });
        ticks.push(function (t) { puffs.forEach(function (pf, i) { var k = ((t * .35 + i / 3) % 1); pf.position.set(-.35 + Math.sin(k * 5) * .1, 1.9 + k, -.2); pf.scale.setScalar(.7 + k * 1.2); pf.material.opacity = .75 * (1 - k); }); });
      }
    },
    kinh: function (S, a, r) {
      var g = new T.Group(); S.add(g); polar(g, a, r, H); g.scale.setScalar(1.3);
      [0, 2.1, 4.2].forEach(function (q) { var l = part(new T.CylinderGeometry(.04, .05, 1.15, 6), 0x5b4f74); l.position.set(Math.cos(q) * .28, .5, Math.sin(q) * .28); l.rotation.set(Math.sin(q) * .28, 0, -Math.cos(q) * .28); g.add(l); });
      bake(g, { shadow: true });
      var tb = new T.Group(); tb.position.y = 1.05; g.add(tb);
      var tube = part(new T.CylinderGeometry(.13, .2, 1.3, 6), 0xe8c98a); tube.rotation.z = -1.0; tb.add(tube);
      bake(tb);
      if (!STILL) ticks.push(function (t) { tb.rotation.y = Math.sin(t * .25) * .5; });
    },
  };


  /* ---------- Lữ khách: người nhỏ bằng đất sét, quay lưng ngắm trời (chị Hằng duyệt 11/12/2026) ----------
     Gộp thành 2 khối (thân đứng yên + đầu khẽ ngẩng nhìn quanh), màu theo đỉnh, bề mặt mịn như đất nặn. */
  var FIG_A = 1.8, FIG_R = 3.7;
  function clayMerge(list) {
    var pos = [], nor = [], col = [];
    list.forEach(function (p) {
      var g0 = p.g.clone(); g0.computeVertexNormals(); p.o.updateMatrix(); g0.applyMatrix4(p.o.matrix);
      var g = g0.index ? g0.toNonIndexed() : g0; if (g !== g0) g0.dispose();
      var c = C(p.c), pa = g.attributes.position.array, na = g.attributes.normal.array;
      for (var i = 0; i < pa.length; i++) { pos.push(pa[i]); nor.push(na[i]); }
      for (var k = 0; k < pa.length / 3; k++) col.push(c.r, c.g, c.b);
      g.dispose(); p.g.dispose();
    });
    var G = new T.BufferGeometry();
    G.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    G.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    G.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    return keep(G);
  }
  function piece(list, geo, col, x, y, z, sx, sy, sz, rx, ry, rz) {
    var o = new T.Object3D(); o.position.set(x, y, z); o.scale.set(sx || 1, sy || 1, sz || 1); o.rotation.set(rx || 0, ry || 0, rz || 0);
    list.push({ g: geo, c: col, o: o });
  }
  function luKhach(S, v) {
    /* đất sét mịn; thêm chút sáng ấm từ màu của chính nó để không bị chìm trong ánh đêm */
    var clay = keep(new T.MeshStandardMaterial({ vertexColors: true, roughness: .78, metalness: 0 }));
    clay.onBeforeCompile = function (sh) { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += vColor.rgb * .16;'); };
    var g = new T.Group(); g.name = 'lu-khach'; S.add(g); polar(g, FIG_A, FIG_R, H);
    /* mặt nhìn vào ngọn đèn giữa và bầu trời phía sau, lưng quay về phía người xem */
    g.rotation.y = Math.PI / 2 - FIG_A + Math.PI;
    g.scale.setScalar(1.05);
    var hx = function (c) { return parseInt(c.slice(1), 16); };
    var SK = 0xf0caa8, SHOE = 0x7a4a2c, SOCK = 0xf3ead8, b = [], h = [];
    var Q = function (r, w, hh) { return new T.SphereGeometry(r, w || 18, hh || 14); };
    var ao = hx(v.ao), quan = hx(v.quan), tc = hx(v.mauToc);
    /* giày nâu tròn, tất kem */
    [-1, 1].forEach(function (sd) {
      piece(b, Q(.08), SHOE, sd * .09, .05, .03, 1.05, .62, 1.5);
      piece(b, new T.CylinderGeometry(.052, .055, .07, 12), SOCK, sd * .09, .12, 0);
    });
    /* quần ống rộng xắn gấu, hoặc váy xếp dài */
    if (v.vay) {
      piece(b, new T.CylinderGeometry(.17, .29, .5, 24), hx(v.vay), 0, .38, 0);
    } else {
      [-1, 1].forEach(function (sd) {
        piece(b, new T.CylinderGeometry(.095, .11, .36, 16), quan, sd * .095, .33, 0);
        piece(b, new T.CylinderGeometry(.118, .118, .06, 16), quan, sd * .095, .17, 0, 1.02, 1, 1.02);
      });
    }
    /* thân áo: khối tròn đầy */
    if (v.aoDai) piece(b, new T.CylinderGeometry(.2, .27, .42, 20), ao, 0, .54, 0);
    var tor = new T.LatheGeometry([[0, 0], [.2, 0], [.23, .05], [.235, .18], [.215, .3], [.16, .36], [.06, .39], [0, .39]].map(function (q) { return new T.Vector2(q[0], q[1]); }), 22);
    piece(b, tor, ao, 0, .52, 0, 1, 1, .8);
    /* tay buông sát người, tay đút túi */
    [-1, 1].forEach(function (sd) {
      piece(b, new T.CylinderGeometry(.06, .068, .34, 12), ao, sd * .225, .7, -.02, 1, 1, 1, 0, 0, sd * .12);
      piece(b, Q(.062), ao, sd * .205, .86, -.02);
      piece(b, Q(.05), SK, sd * .245, .53, 0);
    });
    /* mũ trùm sau gáy (áo hoodie, áo mưa) */
    if (v.mu) piece(b, Q(.15), ao, 0, .9, -.1, 1.15, .75, .7);
    if (v.deo === 'balo') {
      piece(b, Q(.16), 0x6e6b3c, 0, .7, -.2, 1, 1.15, .55);
      piece(b, Q(.12), 0x7c7a48, 0, .78, -.25, 1.1, .55, .45);
      piece(b, new T.BoxGeometry(.04, .08, .02), 0x8a5a34, 0, .7, -.29);
    }
    if (v.deo === 'khan') {
      piece(b, new T.TorusGeometry(.12, .055, 10, 20), 0xf1e6cf, 0, .9, 0, 1, 1, 1, Math.PI / 2);
      piece(b, new T.BoxGeometry(.1, .3, .045), 0xf1e6cf, .06, .74, -.19, 1, 1, 1, .1, 0, -.12);
    }
    piece(b, new T.CylinderGeometry(.055, .065, .1, 12), SK, 0, .92, 0);
    /* đầu to tròn, tai nhỏ; tóc nhiều khối như đất nặn */
    piece(h, Q(.215), SK, 0, .2, 0);
    [-1, 1].forEach(function (sd) { piece(h, Q(.045), SK, sd * .21, .19, .0, .6, 1, 1); });
    /* mặt đất sét đơn giản: mắt chấm, má hồng, mũi nhỏ */
    [-1, 1].forEach(function (sd) {
      piece(h, Q(.024, 10, 8), 0x2a1d18, sd * .075, .2, .195, 1, 1.25, .6);
      piece(h, Q(.04, 10, 8), 0xeaa39a, sd * .12, .14, .17, 1, .7, .4);
    });
    piece(h, Q(.022, 10, 8), 0xe8b896, 0, .16, .212);
    piece(h, new T.TorusGeometry(.03, .008, 6, 10, Math.PI), 0x8a4a3a, 0, .115, .2, 1, 1, 1, 0, 0, Math.PI);
    piece(h, new T.SphereGeometry(.232, 20, 14, 0, Math.PI * 2, 0, 1.95), tc, 0, .215, -.02, 1, 1.02, 1.04, -.35);
    if (v.toc === 'ngan') { for (var i = 0; i < 11; i++) { var a = i / 11 * Math.PI * 2; piece(h, Q(.075, 10, 8), tc, Math.cos(a) * .17, .33 + Math.sin(i * 1.9) * .04, Math.sin(a) * .17 - .03); } }
    if (v.toc === 'xoan') { for (var j = 0; j < 18; j++) { var a2 = j / 18 * Math.PI * 2, rr2 = j % 2 ? .2 : .14; piece(h, Q(.095, 10, 8), tc, Math.cos(a2) * rr2, .3 + (j % 3) * .05, Math.sin(a2) * rr2 - .04); } }
    if (v.toc === 'dai') { piece(h, new T.CylinderGeometry(.2, .2, .6, 20, 1, true, Math.PI * .62, Math.PI * .76), tc, 0, -.08, 0, 1.08, 1, 1.05); piece(h, Q(.2), tc, 0, -.12, -.15, .95, 1.6, .45); }
    if (v.toc === 'bui') { piece(h, Q(.095), tc, 0, .06, -.23); }
    if (v.toc === 'bob') {
      piece(h, new T.CylinderGeometry(.24, .27, .26, 22, 1, true, Math.PI * .55, Math.PI * .9), tc, 0, .08, 0);
      for (var k = 0; k < 7; k++) { var a3 = Math.PI * 1.05 + k / 6 * Math.PI * .9; piece(h, Q(.06, 10, 8), tc, Math.cos(a3) * .245, -.04, Math.sin(a3) * .245); }
    }
    var body = new T.Mesh(clayMerge(b), clay), head = new T.Group(), hm = new T.Mesh(clayMerge(h), clay);
    body.castShadow = hm.castShadow = true;
    head.add(hm); head.position.y = .89; head.rotation.x = -.3; /* ngẩng nhìn trời */
    g.add(body); g.add(head);
    if (!STILL) ticks.push(function (t) {
      head.rotation.y = Math.sin(t * .23) * .3;
      head.rotation.x = -.3 + Math.sin(t * .17 + 1) * .07;
      body.scale.y = 1 + Math.sin(t * 1.4) * .008;
    });
  }

  /* Thuyền giấy ghé bờ (trải nghiệm 03). dock.a là góc phía người xem quanh vườn. */
  function dockBoat(a) {
    if (a == null) { dock.on = false; } else { dock.on = true; dock.a = a; }
    if (STILL && BOAT) { var r = RING + 1.6 - (dock.on ? .5 : 0), q = dock.on ? dock.a : .9; BOAT.g.position.set(Math.cos(q) * r, .08, Math.sin(q) * r); BOAT.g.rotation.y = -q; var gs = dock.on ? 1.5 : .6; BOAT.glow.scale.set(gs, gs, 1); }
  }
  function boatWorld(v) { if (!BOAT) return null; BOAT.g.updateWorldMatrix(true, false); return BOAT.g.getWorldPosition(v); }

  function set(state) {
    clear();
    var S = new T.Group(); live = S; root.add(S);
    buildBase(S, state.ground);
    (state.items || []).slice(0, 3).forEach(function (id, i) { if (MK[id]) MK[id](S, SLOT[i][0], SLOT[i][1]); });
    if (state.nguoi) luKhach(S, state.nguoi);
  }
  function clear() {
    ticks.length = 0;
    if (live) { root.remove(live); live = null; }
    disposables.forEach(function (d) { try { d.dispose(); } catch (e) {} });
    disposables.length = 0;
    paperMat = keep(new T.MeshStandardMaterial({ vertexColors: true, map: paper, roughness: 1, flatShading: true }));
    inkMat = keep(new T.LineBasicMaterial({ color: C(0x5a3e30), transparent: true, opacity: .55 }));
    lampMat = keep(new T.MeshBasicMaterial({ vertexColors: true, map: paper, toneMapped: false }));
  }
  function frame(t) { for (var i = 0; i < ticks.length; i++) ticks[i](t); }
  function dispose() { clear(); disposables.forEach(function (d) { try { d.dispose(); } catch (e) {} }); disposables.length = 0; paper.dispose(); glowTex.dispose(); if (root.parent) root.parent.remove(root); }

  return { root: root, set: set, frame: frame, dispose: dispose, dockBoat: dockBoat, boatWorld: boatWorld, docked: function () { return dock.on; } };
}
