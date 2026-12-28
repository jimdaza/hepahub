// Selector de país: <details class="country-switch"> funciona sin JavaScript.
// Esto solo lo cierra al tocar fuera o con Escape.
(function () {
  var d = document.querySelector('details.country-switch');
  if (!d) return;
  document.addEventListener('click', function (e) { if (d.open && !d.contains(e.target)) d.open = false; });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && d.open) { d.open = false; d.querySelector('summary').focus(); }
  });
})();
