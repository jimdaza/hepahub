// Menú compacto en celulares y tabletas (hasta 1040 px): un botón "Menú" despliega la navegación.
// Sin JavaScript la navegación se ve completa (fila desplazable).
(function () {
  var h = document.querySelector('header.site');
  var n = h && h.querySelector('nav.main');
  if (!n) return;
  n.id = 'nav-main';
  var b = document.createElement('button');
  b.type = 'button';
  b.className = 'navbtn';
  b.setAttribute('aria-controls', 'nav-main');
  b.setAttribute('aria-expanded', 'false');
  b.innerHTML = '<span class="bars" aria-hidden="true"></span><span>Menú</span>';
  n.parentNode.insertBefore(b, n);
  h.classList.add('menu-ready');
  var set = function (o) { h.classList.toggle('open', o); b.setAttribute('aria-expanded', o ? 'true' : 'false'); };
  b.addEventListener('click', function () { set(!h.classList.contains('open')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && h.classList.contains('open')) { set(false); b.focus(); }
  });
})();
