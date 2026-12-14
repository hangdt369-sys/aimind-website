/* Chuyến du hành đầu tiên (U-07): 4 điểm dừng, mỗi điểm một câu ngắn và một việc khách tự làm.
   Chỉ là lớp hướng dẫn trên cảnh có sẵn: không đổi dữ liệu, không lưu gì ngoài "đã đi xong".
   Bỏ qua được bất cứ lúc nào. Chữ ở đây là bản nháp chờ Hanna duyệt. */
export const DIEM_DUNG = [
  { id: 'tieu-hanh-tinh', loi: 'Bạn đã tới đây. Đây là tiểu hành tinh của bạn, nơi cất giữ con người bạn và cách bạn nhìn thế giới.', viec: 'Kéo để nhìn quanh' },
  { id: 'den', loi: 'Mỗi chiếc đèn mang một điều muốn nói ra. Bạn cũng có thể thả một chiếc của riêng mình.', viec: 'Chạm vào chiếc đèn trước mặt' },
  { id: 'trai-dat', loi: 'Mọi người bạn từng biết đều sống trên chấm xanh này.', viec: 'Chạm vào Trái Đất' },
  { id: 'tinh-ha', loi: 'Vẫn còn rất nhiều điều chưa ai biết hết.', viec: '' }
];

/* api: { go(i), done(i), startTinhHa(), end(), trk(name), REDUCE, chu } */
export function createChuyenDau(api) {
  var KET = { tuDo: (api.chu && api.chu.ketTuDo) || 'Tự khám phá', tinhHa: (api.chu && api.chu.ketTinhHa) || 'Du hành Tinh hà' };
  var i = -1, timer = null, nextAt = 0, box, txt, act, btnNext, btnSkip, btnLui, dots;
  function el(tag, cls, t) { var e = document.createElement(tag); if (cls) e.className = cls; if (t) e.textContent = t; return e; }
  box = el('div', 'cd glass'); box.id = 'cdBox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-live', 'polite'); box.setAttribute('aria-label', 'Chuyến du hành đầu tiên');
  dots = el('div', 'cd-dots'); txt = el('p', 'cd-t'); act = el('p', 'cd-a');
  var row = el('div', 'cd-row');
  btnSkip = el('button', 'cd-skip', 'Bỏ qua'); btnSkip.type = 'button';
  btnNext = el('button', 'cd-next', 'Tiếp'); btnNext.type = 'button';
  row.appendChild(btnSkip); row.appendChild(btnNext);
  /* F6 (Hằng duyệt 11/12/2026): ở điểm dừng Trái Đất, mời đi tiếp vào Lùi ra xa */
  btnLui = el('button', 'cd-lui', api.luiLabel || ''); btnLui.type = 'button'; btnLui.hidden = true;
  box.appendChild(dots); box.appendChild(txt); box.appendChild(act); box.appendChild(btnLui); box.appendChild(row);
  (document.getElementById('app') || document.body).appendChild(box);

  function show(n) {
    i = n; var d = DIEM_DUNG[n]; api.trk('sky_cd_' + d.id);
    dots.innerHTML = ''; DIEM_DUNG.forEach(function (_, k) { var s = el('span', k === n ? 'on' : (k < n ? 'qua' : '')); dots.appendChild(s); });
    txt.textContent = d.loi; act.textContent = d.viec; act.hidden = !d.viec;
    box.classList.remove('xong');
    paintLui();
    /* 14/12 (Hằng): cuối chuyến không tự đưa vào Tinh hà. Nút chính là "Tự khám phá";
       Tinh hà là lựa chọn phụ, nằm ở chỗ khác với nút "Tiếp" để không bấm nhầm. */
    if (d.id === 'tinh-ha') { btnNext.textContent = KET.tuDo; btnSkip.textContent = KET.tinhHa; btnNext.hidden = false; }
    else { btnNext.textContent = 'Tiếp'; btnSkip.textContent = 'Bỏ qua'; btnNext.hidden = true; }
    /* nút Tiếp hiện khi khách đã làm, hoặc sau 5 giây (G5, 11/12) để không ai bị kẹt */
    nextAt = performance.now() + (api.REDUCE ? 4000 : 5000);
    box.hidden = false; api.go(n);
  }
  /* 14/12: khi thẻ Trái Đất đã mở thì thẻ đó có sẵn nút "Lùi ra xa", nên ẩn lời mời ở đây để không có hai nút giống nhau */
  function paintLui() { var d = DIEM_DUNG[i]; btnLui.hidden = !(d && d.id === 'trai-dat' && api.lui && api.luiLabel) || !!api.panelOpen(); }
  function tick() {
    if (i < 0) return; var d = DIEM_DUNG[i];
    box.classList.toggle('thap', !!api.panelOpen()); paintLui();
    if (d.id === 'tinh-ha') return;
    var ok = api.done(i);
    if (ok) { box.classList.add('xong'); act.textContent = '✓ ' + d.viec; }
    if (ok || performance.now() > nextAt) btnNext.hidden = false;
  }
  function finish(toRiver) {
    clearInterval(timer); timer = null; i = -1; box.hidden = true;
    try { localStorage.setItem('vu_tru_chuyen_dau', '1'); } catch (e) {}
    api.end(); if (toRiver) api.startTinhHa();
  }
  btnNext.addEventListener('click', function () {
    if (DIEM_DUNG[i].id === 'tinh-ha') { api.trk('sky_cd_xong_tu_do'); finish(false); return; }
    show(i + 1);
  });
  btnLui.addEventListener('click', function () { api.trk('sky_cd_lui_ra_xa'); finish(false); api.lui(); });
  btnSkip.addEventListener('click', function () {
    if (DIEM_DUNG[i].id === 'tinh-ha') { api.trk('sky_cd_xong_tinh_ha'); finish(true); return; }
    api.trk('sky_cd_bo_qua_' + DIEM_DUNG[i].id); finish(false);
  });
  return {
    get active() { return i >= 0; },
    start: function () { if (timer) return; timer = setInterval(tick, 300); show(0); },
    stop: function () { if (i >= 0) finish(false); },
    dispose: function () { clearInterval(timer); try { box.remove(); } catch (e) {} }
  };
}
