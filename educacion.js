// Próximos eventos: oculta los que ya pasaron y muestra la sección solo si queda alguno.
(function () {
  var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  var lista = document.querySelector('[data-eventos]');
  if (!lista) return;
  lista.querySelectorAll('li[data-hasta]').forEach(function (li) {
    var f = new Date(li.getAttribute('data-hasta') + 'T23:59:59');
    if (isNaN(f) || f < hoy) li.remove();
  });
  if (lista.querySelector('li')) document.getElementById('proximos').hidden = false;
})();
