/* "Một vòng Hệ Mặt Trời": 5 điểm dừng theo kiểu chuyến du hành đầu tiên (Hằng duyệt 11/12/2026).
   Chỉ là lớp hướng dẫn trên cảnh có sẵn: bay camera tới từng thiên thể, hiện câu hỏi của thẻ.
   Không lưu gì. Bỏ qua được bất cứ lúc nào. Chữ lấy từ src/data/vu-tru/vong-he-mat-troi.ts. */

/* api: { diem:[{id,loi}], chu, go(i), done(i), panelOpen(), lui(), end(), trk(name), REDUCE } */
export function createVongHMT(api) {
  var C = api.chu, N = api.diem.length, i = -1, timer = null, nextAt = 0;
  function el(tag, cls, t) { var e = document.createElement(tag); if (cls) e.className = cls; if (t) e.textContent = t; return e; }
  var box = el('div', 'cd glass'); box.id = 'vhBox'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-live', 'polite'); box.setAttribute('aria-label', C.nut);
  var dots = el('div', 'cd-dots'), ten = el('p', 'cd-a vh-ten'), txt = el('p', 'cd-t'), act = el('p', 'cd-a');
  var row = el('div', 'cd-row');
  var bA = el('button', 'cd-skip'); bA.type = 'button';
  var bB = el('button', 'cd-next'); bB.type = 'button';
  row.appendChild(bA); row.appendChild(bB);
  box.appendChild(dots); box.appendChild(ten); box.appendChild(txt); box.appendChild(act); box.appendChild(row);
  (document.getElementById('app') || document.body).appendChild(box);

  function paintDots(n) {
    dots.innerHTML = '';
    for (var k = 0; k <= N; k++) dots.appendChild(el('span', k === n ? 'on' : (k < n ? 'qua' : '')));
  }
  function show(n) {
    i = n; paintDots(n); box.classList.remove('xong'); box.hidden = false;
    if (n < N) {
      var d = api.diem[n]; api.trk('sky_vh_' + d.id);
      ten.textContent = d.ten; ten.hidden = false; txt.textContent = d.loi; act.textContent = C.viec; act.hidden = false;
      bA.textContent = C.boQua; bB.textContent = C.tiep; bB.hidden = true;
      nextAt = performance.now() + (api.REDUCE ? 3000 : 5000);
      api.go(n);
    } else {
      api.trk('sky_vh_ket');
      ten.hidden = true; txt.textContent = C.ket; act.hidden = true;
      bA.textContent = C.nutTuDo; bB.textContent = C.nutLui; bB.hidden = false;
      api.go(n);
    }
  }
  function tick() {
    if (i < 0) return;
    box.classList.toggle('thap', !!api.panelOpen());
    if (i >= N) return;
    var ok = api.done(i);
    if (ok) { box.classList.add('xong'); act.textContent = '✓ ' + C.viec; }
    if (ok || performance.now() > nextAt) bB.hidden = false;
  }
  function finish(toLui) {
    clearInterval(timer); timer = null; i = -1; box.hidden = true;
    api.end(!!toLui); if (toLui) api.lui();
  }
  bB.addEventListener('click', function () {
    if (i >= N) { api.trk('sky_vh_lui'); finish(true); return; }
    show(i + 1);
  });
  bA.addEventListener('click', function () {
    api.trk(i >= N ? 'sky_vh_tu_do' : 'sky_vh_bo_qua_' + api.diem[i].id); finish(false);
  });
  return {
    get active() { return i >= 0; },
    start: function () { if (timer) return; timer = setInterval(tick, 300); show(0); },
    stop: function () { if (i >= 0) finish(false); },
    dispose: function () { clearInterval(timer); try { box.remove(); } catch (e) { /* */ } }
  };
}
