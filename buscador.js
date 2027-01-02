// Buscador de la portada: guías por condición y calculadoras.
// Cada portada carga antes indice-guias.js, ../indice-comun.js y, si quiere, define window.BUSCADOR_LOCAL.
{
  // Orden: guías del país (indice-guias.js, generado desde datos/guias/), entradas comunes (indice-comun.js)
  // y entradas propias de la portada de cada país (window.BUSCADOR_LOCAL).
  const IDX = (window.BUSCADOR_GUIAS || []).concat(window.BUSCADOR_COMUN || [], window.BUSCADOR_LOCAL || [])
.map(([t, d, u, k], i) => ({ t, d, u, i, tn: ' ' + norm(t).replace(/ +/g, ' ').trim() + ' ', toks: norm(t + ' ' + k).split(' ').filter(Boolean) }));

  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' '); }
  // Una letra o cifra sola («hepatitis d») cuenta solo como palabra completa; dos o tres, como comienzo de
  // palabra; cuatro o más, en cualquier parte de una palabra.
  function hay(toks, w) {
    return toks.some((t) => (w.length === 1 ? t === w : w.length < 4 ? t.startsWith(w) : t.includes(w)));
  }
  // Primero el título igual a la búsqueda, luego el que empieza con ella, el que la contiene como frase y
  // el que tiene más palabras de la búsqueda; a igualdad, el orden del índice.
  function puntos(e, words) {
    const f = ' ' + words.join(' ');
    const enTitulo = words.filter((w) => hay(e.tn.trim().split(' '), w)).length;
    return (e.tn === f + ' ' ? 1000 : 0) + (e.tn.startsWith(f) ? 500 : 0) + (e.tn.includes(f) ? 200 : 0) + enTitulo * 10;
  }
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const q = document.getElementById('q');
  const box = document.getElementById('q-res');
  let hits = [], sel = -1;

  function render() {
    const words = norm(q.value).split(' ').filter(Boolean);
    if (!words.length) { box.hidden = true; q.setAttribute('aria-expanded', 'false'); return; }
    hits = IDX.filter((e) => words.every((w) => hay(e.toks, w)))
      .map((e) => ({ e, p: puntos(e, words) })).sort((a, b) => b.p - a.p || a.e.i - b.e.i).map((x) => x.e).slice(0, 7);
    sel = hits.length ? 0 : -1;
    box.innerHTML = hits.length
      ? hits.map((e, i) => `<li role="option"><a href="${e.u}"${e.u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''} class="${i === sel ? 'on' : ''}">${esc(e.t)}<span>${esc(e.d)}</span></a></li>`).join('')
      : '<li class="none">Sin resultados. Prueba con una condición o una calculadora.</li>';
    box.hidden = false; q.setAttribute('aria-expanded', 'true');
  }
  function mark() { [...box.querySelectorAll('a')].forEach((a, i) => a.classList.toggle('on', i === sel)); }

  q.addEventListener('input', render);
  q.addEventListener('keydown', (e) => {
    if (box.hidden || !hits.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % hits.length; mark(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + hits.length) % hits.length; mark(); }
    else if (e.key === 'Enter') { e.preventDefault(); box.querySelectorAll('a')[sel].click(); }
    else if (e.key === 'Escape') { box.hidden = true; q.setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.search')) { box.hidden = true; q.setAttribute('aria-expanded', 'false'); } });
}
