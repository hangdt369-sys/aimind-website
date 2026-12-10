/* Trải nghiệm 03: Cuộc gặp tình cờ (sao băng mang câu hỏi, thuyền giấy ghé bờ).
   Chỉ tải khi tới lúc gặp, nên không làm chậm lúc mở trang.
   Không điểm, không đếm, không thông báo; chỉ một cuộc gặp mỗi lần ghé (scene.js giữ nhịp). */
export function createGapGo(THREE, api) {
  var T = THREE, D = api.data, CHU = D.chu, REDUCE = !!api.REDUCE;
  var cur = null, tag = null, glowTex = null, _v = new T.Vector3(), _w = new T.Vector3();

  function pick(list, kind) {
    var last = null; try { last = localStorage.getItem('vu_tru_gap_cuoi'); } catch (e) {}
    var c = list.filter(function (x) { return kind + ':' + x.id !== last; }); if (!c.length) c = list;
    var it = c[Math.floor(Math.random() * c.length)];
    try { localStorage.setItem('vu_tru_gap_cuoi', kind + ':' + it.id); } catch (e) {}
    return it;
  }
  function glow() {
    if (glowTex) return glowTex;
    var c = document.createElement('canvas'); c.width = c.height = 64; var g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.18, 'rgba(255,240,205,.9)'); r.addColorStop(.45, 'rgba(255,214,150,.32)'); r.addColorStop(1, 'rgba(255,200,130,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); glowTex = new T.CanvasTexture(c); return glowTex;
  }
  function showTag(on) {
    if (!tag) { tag = document.createElement('div'); tag.className = 'gg-tag'; tag.textContent = CHU.goiY; document.getElementById('app').appendChild(tag); }
    tag.classList.toggle('on', !!on);
  }
  function placeTag(p) { if (!tag) return; var s = api.scr(p); if (s.z > 1) { tag.style.opacity = '0'; return; } tag.style.opacity = ''; tag.style.transform = 'translate(' + Math.round(s.x + 16) + 'px,' + Math.round(s.y - 10) + 'px)'; }

  /* ---------- sao băng ---------- */
  function startSao() {
    var cam = api.camera, C = cam.position.clone(), f = new T.Vector3(), r = new T.Vector3(), u = new T.Vector3();
    cam.getWorldDirection(f); r.crossVectors(f, cam.up).normalize(); u.crossVectors(r, f).normalize();
    var Dd = 60, hh = Dd * Math.tan(cam.fov * Math.PI / 360), hw = hh * cam.aspect;
    function at(x, y) { return C.clone().addScaledVector(f, Dd).addScaledVector(r, x * hw).addScaledVector(u, y * hh); }
    var a = REDUCE ? at(.05, .3) : at(-.95, .48), b = REDUCE ? a.clone() : at(.62, .16);
    var g = new T.Group(); api.scene.add(g);
    var sz = hh * .07, mats = [], sp = [];
    var N = REDUCE ? 1 : 24;
    for (var i = 0; i < N; i++) {
      var m = new T.SpriteMaterial({ map: glow(), color: i ? 0xffe2b0 : 0xffffff, blending: T.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: 0 });
      var s = new T.Sprite(m); var k = 1 - i / N; s.scale.set(sz * (i ? .55 * k + .1 : 1), sz * (i ? .55 * k + .1 : 1), 1); s.renderOrder = 50; g.add(s); mats.push(m); sp.push(s);
    }
    var item = pick(D.sao, 'sao');
    cur = { kind: 'sao', item: item, g: g, mats: mats, sp: sp, a: a, b: b, t: 0, dur: REDUCE ? 11 : 9.5, u: 0, stop: false, st: 0, fade: 0, opened: false };
    showTag(true); api.trk('sky_gap_sao_hien');
  }
  function frameSao(dt) {
    var c = cur; c.t += dt;
    if (c.stop) { c.st += dt; if (!c.opened) c.fade += dt; }
    else if (!REDUCE) { c.u = Math.min(1, c.t / c.dur); }
    var head = sp(c);
    var inA = Math.min(1, c.t / 1.2), outA = c.stop ? Math.max(0, 1 - c.fade / 1.6) : (REDUCE ? Math.min(1, (c.dur - c.t) / 1.5) : Math.min(1, (1 - c.u) * 6));
    var A = Math.max(0, Math.min(inA, outA));
    for (var i = 0; i < c.sp.length; i++) {
      if (i === 0) c.sp[0].position.copy(head); else c.sp[i].position.copy(posAt(c, Math.max(0, c.u - i * .0055))); c.mats[i].opacity = A * (i ? .5 * Math.pow(1 - i / c.sp.length, 1.4) : 1) * (c.stop && i ? Math.max(0, 1 - c.st * 1.5) : 1);
    }
    placeTag(head); if (c.t > 4.5 || c.stop) showTag(false);
    if (c.opened && api.panelOpen() !== 'pGap') { c.opened = false; c.stop = true; }
    if ((!c.stop && (REDUCE ? c.t >= c.dur : c.u >= 1)) || (c.stop && c.fade > 1.8 && !c.opened)) end();
  }
  function posAt(c, u) { var e = u * u * (3 - 2 * u) * .35 + u * .65; return _w.copy(c.a).lerp(c.b, e); }
  function sp(c) { var e = c.u * c.u * (3 - 2 * c.u) * .35 + c.u * .65; return _v.copy(c.a).lerp(c.b, e); }
  function openSao() {
    var c = cur, it = c.item; c.stop = true; c.opened = true; showTag(false); api.trk('sky_gap_sao_mo');
    var v = api.view(); v.innerHTML = '';
    v.appendChild(api.mk('p', 'lbl2', CHU.saoNhan)); v.appendChild(api.mk('h2', '', it.hoi));
    var ans = api.mk('div', 'gg-ans'); ans.hidden = true;
    ans.appendChild(api.mk('p', 'fact', it.dap));
    var src = api.mk('p', 'src', CHU.nguon + ': '), a = api.mk('a', '', it.nguon.ten); a.href = it.nguon.url; a.target = '_blank'; a.rel = 'noopener'; src.appendChild(a); ans.appendChild(src);
    var row = api.mk('div', 'row'), bd = api.mk('button', 'btn primary', CHU.saoNutDap); bd.type = 'button';
    var go = api.mk('button', 'btn', CHU.diTiep); go.type = 'button';
    bd.addEventListener('click', function () { ans.hidden = false; bd.hidden = true; api.trk('sky_gap_sao_dap'); });
    go.addEventListener('click', function () { api.closePanels(); });
    row.appendChild(bd); row.appendChild(go); v.appendChild(ans); v.appendChild(row);
    api.openPanel('pGap');
  }

  /* ---------- thuyền giấy ---------- */
  function startThuyen() {
    var VG = api.vuon(); if (!VG || !VG.dockBoat) return startSao();
    _w.copy(api.camera.position); VG.root.worldToLocal(_w);
    VG.dockBoat(Math.atan2(_w.z, _w.x));
    cur = { kind: 'thuyen', item: pick(D.thuyen, 'thuyen'), t: 0, opened: false, closedAt: -1 };
    showTag(true); api.trk('sky_gap_thuyen_hien');
  }
  function frameThuyen(dt) {
    var c = cur, VG = api.vuon(); c.t += dt;
    if (!VG) { end(); return; }
    var p = VG.boatWorld(_v); if (p) placeTag(p);
    if (c.t > 3 && c.t < 9 && !c.opened && c.closedAt < 0) showTag(true); else if (c.t >= 9 || c.opened) showTag(false);
    if (c.opened && api.panelOpen() !== 'pGap') { c.opened = false; c.closedAt = c.t; }
    if (c.closedAt >= 0 && c.t - c.closedAt > 2.5) end();
    else if (!c.opened && c.closedAt < 0 && c.t > 45) end();
  }
  function openThuyen() {
    var c = cur, it = c.item; c.opened = true; showTag(false); api.trk('sky_gap_thuyen_mo');
    var v = api.view(); v.innerHTML = '';
    v.appendChild(api.mk('p', 'lbl2', CHU.thuyenNhan));
    var q = api.mk('div', 'lq'); q.appendChild(api.mk('blockquote', '', it.loi)); q.appendChild(api.mk('small', '', '— ' + CHU.thuyenKy)); v.appendChild(q);
    v.appendChild(api.mk('p', 'how', CHU.thuyenGhiChu));
    var row = api.mk('div', 'row'), go = api.mk('button', 'btn', CHU.diTiep); go.type = 'button';
    go.addEventListener('click', function () { api.closePanels(); }); row.appendChild(go); v.appendChild(row);
    api.openPanel('pGap');
  }

  function end() {
    var c = cur; cur = null; showTag(false);
    if (!c) return;
    if (c.g) { api.scene.remove(c.g); c.mats.forEach(function (m) { m.dispose(); }); }
    if (c.kind === 'thuyen') { var VG = api.vuon(); if (VG && VG.dockBoat) VG.dockBoat(null); }
  }

  return {
    start: function (kind) { if (cur) return; if (kind === 'thuyen') startThuyen(); else startSao(); },
    active: function () { return !!cur; },
    kind: function () { return cur && cur.kind; },
    frame: function (dt) { if (!cur) return; if (cur.kind === 'sao') frameSao(dt); else frameThuyen(dt); },
    /* chạm: trả true nếu trúng sao băng hoặc thuyền đang ghé */
    tap: function (x, y, touch) {
      if (!cur || cur.opened) return false;
      var p = null;
      if (cur.kind === 'sao') { if (cur.stop) return false; p = sp(cur); }
      else { var VG = api.vuon(); if (!VG || cur.closedAt >= 0) return false; p = VG.boatWorld(_w); }
      if (!p) return false;
      var s = api.scr(p); if (s.z > 1) return false;
      if (Math.hypot(s.x - x, s.y - y) > (touch ? 46 : 32)) return false;
      if (cur.kind === 'sao') openSao(); else openThuyen();
      return true;
    },
    stop: end,
    dispose: function () { end(); if (glowTex) glowTex.dispose(); if (tag && tag.parentNode) tag.parentNode.removeChild(tag); tag = null; },
  };
}
