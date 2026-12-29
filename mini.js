// Mini calculadoras de las rutas (APRI, ALBI, Child-Pugh y Maddrey). Usan apri(), childPugh(), maddrey(), fmt(), fmtCut() y revisarUnidades() de calculadoras.js.
{
  const num = (f, n) => { const v = f.elements[n].value; return v === '' ? NaN : parseFloat(String(v).replace(',', '.')); };
  const ok = (a) => a.every((x) => isFinite(x) && x > 0);
  const MAX = 3; // escala del APRI; una portada puede cambiarla con data-max
  const pos = (v, max) => Math.min(Math.max(v / (max || MAX), 0), 1) * 100;

  document.querySelectorAll('form[data-mini="apri"]').forEach((f) => {
    const ticks = JSON.parse(f.dataset.ticks || '[]'), max = parseFloat(f.dataset.max) || MAX;
    const tk = f.querySelector('.ticks'), bar = f.querySelector('.bar'), mark = bar.querySelector('b'), out = f.querySelector('.qn');
    ticks.forEach((t) => {
      const line = document.createElement('i'); line.className = 'tick'; line.style.left = pos(t.v, max) + '%'; bar.appendChild(line);
      const lab = document.createElement('span'); lab.textContent = t.l; lab.style.left = pos(t.v, max) + '%'; tk.appendChild(lab);
    });
    const run = () => {
      const s = num(f, 'ast'), u = num(f, 'uln'), p = num(f, 'plt');
      if (!revisarUnidades(f) || !ok([s, u, p])) { out.textContent = '—'; mark.hidden = true; return; }
      const v = apri(s, u, p);
      out.textContent = fmt(v, 2); mark.hidden = false; mark.style.left = pos(v, max) + '%';
    };
    f.addEventListener('input', run); f.addEventListener('submit', (e) => e.preventDefault()); run();
  });

  document.querySelectorAll('form[data-mini="albi"]').forEach((f) => {
    const out = f.querySelector('.qn'), segs = f.querySelectorAll('.cpbar i');
    const run = () => {
      const b = num(f, 'bili'), a = num(f, 'alb');
      if (!revisarUnidades(f) || !ok([b, a])) { out.textContent = '—'; segs.forEach((x) => x.classList.remove('on')); return; }
      const r = albi(b, a);
      out.textContent = fmtCut(r.score, 2, [-2.6, -1.39]);
      segs.forEach((x) => x.classList.toggle('on', x.dataset.c === String(r.grado)));
    };
    f.addEventListener('input', run); f.addEventListener('submit', (e) => e.preventDefault()); run();
  });

  document.querySelectorAll('form[data-mini="cp"]').forEach((f) => {
    const out = f.querySelector('.qn'), segs = f.querySelectorAll('.cpbar i');
    const run = () => {
      const b = num(f, 'bili'), a = num(f, 'alb'), i = num(f, 'inr');
      if (!revisarUnidades(f) || !ok([b, a, i])) { out.textContent = '—'; segs.forEach((x) => x.classList.remove('on')); return; }
      const r = childPugh(b, a, i, parseInt(f.elements.asc.value, 10), parseInt(f.elements.enc.value, 10));
      out.textContent = r.puntos;
      segs.forEach((x) => x.classList.toggle('on', x.dataset.c === r.clase));
    };
    f.addEventListener('input', run); f.addEventListener('change', run); f.addEventListener('submit', (e) => e.preventDefault()); run();
  });

  document.querySelectorAll('form[data-mini="mdf"]').forEach((f) => {
    const out = f.querySelector('.qn'), segs = f.querySelectorAll('.cpbar i');
    const run = () => {
      const t = num(f, 'tp'), c = num(f, 'tpc'), b = num(f, 'bili');
      if (!revisarUnidades(f) || !ok([t, c, b])) { out.textContent = '—'; segs.forEach((x) => x.classList.remove('on')); return; }
      const v = maddrey(t, c, b);
      out.textContent = fmtCut(v, 1, [32]);
      segs.forEach((x) => x.classList.toggle('on', x.dataset.c === (v >= 32 ? 'hi' : 'lo')));
    };
    f.addEventListener('input', run); f.addEventListener('submit', (e) => e.preventDefault()); run();
  });
}
