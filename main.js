(function () {
  var btn = document.getElementById('hamburger');
  var drawer = document.getElementById('mobile-drawer');
  var overlay = document.getElementById('mob-overlay');
  var closeBtn = document.getElementById('drawer-close');
  if (!btn || !drawer || !overlay) { return; }
  var root = document.documentElement;
  function setOpen(open) {
    drawer.classList.toggle('open', open);
    overlay.classList.toggle('visible', open);
    root.classList.toggle('no-scroll', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open && closeBtn) { closeBtn.focus(); }
    if (!open) { btn.focus(); }
  }
  btn.addEventListener('click', function () { setOpen(!drawer.classList.contains('open')); });
  overlay.addEventListener('click', function () { setOpen(false); });
  if (closeBtn) { closeBtn.addEventListener('click', function () { setOpen(false); }); }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.classList.contains('open')) { setOpen(false); }
  });
  drawer.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { drawer.classList.remove('open'); overlay.classList.remove('visible'); root.classList.remove('no-scroll'); btn.setAttribute('aria-expanded', 'false'); }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768 && drawer.classList.contains('open')) { setOpen(false); }
  });
})();
