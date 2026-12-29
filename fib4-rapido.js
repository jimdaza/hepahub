// FIB-4 rápido de la portada (usa fib4(), fmt() y revisarUnidades() de calculadoras.js). Escala hasta 4,0.
{
  const $ = (id) => document.getElementById(id);
  const ids = ['fq-edad', 'fq-ast', 'fq-alt', 'fq-plt'];
  const MAX = 4;
  const pos = (v) => Math.min(Math.max(v / MAX, 0), 1) * 100;
  function run() {
    const [e, s, l, p] = ids.map((i) => parseFloat(String($(i).value).replace(',', '.')));
    const low = e >= 65 ? 2.0 : 1.3;
    const lowEl = $('fq-low');
    lowEl.textContent = fmt(low, 1); lowEl.style.left = pos(low) + '%';
    document.querySelector('.bar .z1').style.width = pos(low) + '%';
    document.querySelector('.bar .z2').style.width = (pos(2.67) - pos(low)) + '%';
    const mark = $('fq-mark');
    if (!revisarUnidades($('fib4q')) || ![e, s, l, p].every((x) => isFinite(x) && x > 0)) { $('fq-n').textContent = '—'; mark.hidden = true; return; }
    const v = fib4(e, s, l, p);
    $('fq-n').textContent = fmt(v, 2);
    mark.hidden = false; mark.style.left = pos(v) + '%';
  }
  $('fib4q').addEventListener('input', run);
  $('fib4q').addEventListener('submit', (ev) => ev.preventDefault());
  run();
}
