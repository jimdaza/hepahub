// Calculadoras HepaHub. Todo se calcula en el navegador; no se envían datos.

function allNum(arr) { return arr.every(function (x) { return typeof x === 'number' && isFinite(x) && x > 0; }); }
function fmt(x, d) { return x.toFixed(d).replace('.', ',').replace('-', '−'); }
function clamp(x, lo, hi) { return Math.min(Math.max(x, lo), hi); }
// Si al redondear el resultado coincide con un punto de corte que no alcanza (p. ej. Maddrey 31,97 → «32,0»),
// muestra más decimales para que la cifra y la clasificación no se contradigan.
function fmtCut(x, d, cuts) {
  cuts.forEach(function (c) { while (d < 4 && x !== c && Number(x.toFixed(d)) === c) d++; });
  return fmt(x, d);
}

// ---- Funciones de cálculo (puras, para poder probarlas) ----
// MELD clásico (sin sodio), con las mismas reglas de la OPTN; es el MELD(i) de meldNa.
function meld(bili, inr, cr, dial) {
  bili = Math.max(bili, 1); inr = Math.max(inr, 1); cr = Math.max(cr, 1);
  if (dial || cr > 4) cr = 4;
  var m = 0.957 * Math.log(cr) + 0.378 * Math.log(bili) + 1.120 * Math.log(inr) + 0.643;
  return Math.min(Math.round(m * 10), 40);
}

function meldNa(bili, inr, cr, na, dial) {
  bili = Math.max(bili, 1); inr = Math.max(inr, 1); cr = Math.max(cr, 1);
  if (dial || cr > 4) cr = 4;
  var meld = 0.957 * Math.log(cr) + 0.378 * Math.log(bili) + 1.120 * Math.log(inr) + 0.643;
  meld = Math.round(meld * 10); // OPTN: MELD(i) redondeado a décimas y multiplicado por 10
  if (meld > 11) {
    var n = clamp(na, 125, 137);
    meld = meld + 1.32 * (137 - n) - (0.033 * meld * (137 - n));
  }
  return Math.min(Math.round(meld), 40);
}

function meld3(female, bili, inr, cr, na, alb, dial) {
  bili = Math.max(bili, 1); inr = Math.max(inr, 1); cr = Math.max(cr, 1);
  if (dial || cr > 3) cr = 3;
  na = clamp(na, 125, 137);
  alb = clamp(alb, 1.5, 3.5);
  var s = 1.33 * (female ? 1 : 0)
    + 4.56 * Math.log(bili)
    + 0.82 * (137 - na)
    - 0.24 * (137 - na) * Math.log(bili)
    + 9.09 * Math.log(inr)
    + 11.14 * Math.log(cr)
    + 1.85 * (3.5 - alb)
    - 1.83 * (3.5 - alb) * Math.log(cr)
    + 6;
  return Math.min(Math.round(s), 40);
}

function childPugh(bili, alb, inr, asc, enc) {
  var p = 0;
  p += bili < 2 ? 1 : (bili <= 3 ? 2 : 3);
  p += alb > 3.5 ? 1 : (alb >= 2.8 ? 2 : 3);
  p += inr < 1.7 ? 1 : (inr <= 2.3 ? 2 : 3);
  p += asc + enc;
  var clase = p <= 6 ? 'A' : (p <= 9 ? 'B' : 'C');
  return { puntos: p, clase: clase };
}

function fib4(edad, ast, alt, plt) { return (edad * ast) / (plt * Math.sqrt(alt)); }
function apri(ast, uln, plt) { return ((ast / uln) / plt) * 100; }
function albi(biliMgDl, albGdl) {
  var biliUmol = biliMgDl * 17.1, albGl = albGdl * 10;
  var s = Math.log10(biliUmol) * 0.66 + albGl * -0.085;
  var g = s <= -2.60 ? 1 : (s <= -1.39 ? 2 : 3);
  return { score: s, grado: g };
}

// NAFLD fibrosis score (Angulo et al., Hepatology 2007). Albúmina en g/dL; plaquetas ×10³/µL; dm: 1 si hay glucemia alterada en ayunas o diabetes.
function nfs(edad, imc, dm, ast, alt, plt, alb) {
  return -1.675 + 0.037 * edad + 0.094 * imc + 1.13 * dm + 0.99 * (ast / alt) - 0.013 * plt - 0.66 * alb;
}
// Factor R de la lesión hepática por medicamentos: (ALT / LSN de ALT) / (fosfatasa alcalina / LSN de fosfatasa alcalina).
function factorR(alt, ulnAlt, fa, ulnFa) { return (alt / ulnAlt) / (fa / ulnFa); }
// AUDIT-C: tres preguntas de 0 a 4 puntos.
function auditC(q1, q2, q3) { return q1 + q2 + q3; }

// Hepatitis alcohólica
function maddrey(tp, tpCtrl, bili) { return 4.6 * (tp - tpCtrl) + bili; }
// Louvet et al., Hepatology 2007. Bilirrubina en mg/dL y albúmina en g/dL (se convierten a µmol/L y g/L).
// Insuficiencia renal: creatinina > 1,3 mg/dL. Evolución de la bilirrubina: día 0 menos día 7.
function lille(edad, albGdl, bili0, bili7, cr, tp) {
  var b0 = bili0 * 17.1, b7 = bili7 * 17.1, ir = cr > 1.3 ? 1 : 0;
  var r = 3.19 - 0.101 * edad + 0.147 * (albGdl * 10) + 0.0165 * (b0 - b7) - 0.206 * ir - 0.0065 * b0 - 0.0096 * tp;
  return Math.exp(-r) / (1 + Math.exp(-r));
}

// ---- Unidades: valores imposibles (no se calcula) o sospechosos (se calcula con aviso) ----
// Cada campo: alto/bajo = [límite, mensaje] que bloquea; aviso = [límite, mensaje] que solo advierte.
var BILI_MAL = 'La bilirrubina va en mg/dL; si está en µmol/L, divídala entre 17,1.';
var BILI_ALTA = 'Bilirrubina muy alta: confirme que esté en mg/dL y no en µmol/L (1 mg/dL = 17,1 µmol/L).';
var TP_MAL = 'Aquí va el tiempo de protrombina en segundos, no el INR.';
var LIMITES = {
  alb: { alto: [7, 'La albúmina va en g/dL; si su laboratorio la da en g/L (por ejemplo, 32), divídala entre 10.'] },
  plt: { alto: [1500, 'Las plaquetas van en miles por µL: 150, no 150.000.'] },
  bili: { alto: [80, BILI_MAL], aviso: [30, BILI_ALTA] },
  b0: { alto: [80, BILI_MAL], aviso: [30, BILI_ALTA] },
  b7: { alto: [80, BILI_MAL], aviso: [30, BILI_ALTA] },
  cr: { alto: [25, 'La creatinina va en mg/dL; si está en µmol/L, divídala entre 88,4.'], aviso: [15, 'Creatinina muy alta: confirme que esté en mg/dL y no en µmol/L (1 mg/dL = 88,4 µmol/L).'] },
  inr: { alto: [20, 'Aquí va el INR, no el tiempo de protrombina en segundos.'], aviso: [8, 'INR muy alto: confirme que sea el INR y no el tiempo de protrombina en segundos.'] },
  na: { alto: [180, 'El sodio va en mEq/L (normal: 135–145).'], bajo: [100, 'El sodio va en mEq/L (normal: 135–145).'] },
  tp: { bajo: [5, TP_MAL], alto: [150, 'Revise el tiempo de protrombina (en segundos).'] },
  tpc: { bajo: [5, TP_MAL], alto: [150, 'Revise el tiempo de protrombina (en segundos).'] },
  edad: { alto: [120, 'Revise la edad (en años).'] },
  uln: { alto: [150, 'El límite superior normal de AST suele estar entre 30 y 50 U/L.'] },
  ulnalt: { alto: [150, 'El límite superior normal de ALT suele estar entre 30 y 50 U/L.'] },
  imc: { alto: [80, 'Revise el IMC (en kg/m²).'], bajo: [10, 'Revise el IMC (en kg/m²).'] }
};
// Revisa los campos de un formulario y muestra los avisos debajo del resultado. Devuelve false si no se debe calcular.
function revisarUnidades(f) {
  var msgs = [], ok = true;
  [].forEach.call(f.querySelectorAll('input[name]'), function (el) {
    var r = LIMITES[el.name], v = parseFloat(String(el.value).replace(',', '.'));
    if (!r || el.value === '' || !isFinite(v)) return;
    if (r.alto && v > r.alto[0]) { ok = false; msgs.push(r.alto[1]); }
    else if (r.bajo && v < r.bajo[0]) { ok = false; msgs.push(r.bajo[1]); }
    else if (r.aviso && v > r.aviso[0]) msgs.push(r.aviso[1]);
  });
  msgs = msgs.filter(function (m, i) { return msgs.indexOf(m) === i; });
  var p = f.querySelector('.aviso');
  if (!p && msgs.length) {
    p = document.createElement('p'); p.className = 'aviso'; p.setAttribute('role', 'status');
    var o = f.querySelector('.out, .qout'); o.parentNode.insertBefore(p, o.nextSibling);
  }
  if (p) { p.textContent = msgs.join(' '); p.hidden = !msgs.length; }
  return ok;
}

// ---- Conexión con los formularios ----
function num(f, n) { var v = f.elements[n].value; return v === '' ? NaN : parseFloat(String(v).replace(',', '.')); }

var CALCS = {
  meldna: function (f) {
    var b = num(f, 'bili'), i = num(f, 'inr'), c = num(f, 'cr'), n = num(f, 'na');
    if (!allNum([b, i, c, n])) return null;
    var d = f.elements.dial.checked;
    return { n: meldNa(b, i, c, n, d), l: 'puntos · MELD clásico <b>' + meld(b, i, c, d) + '</b>' };
  },
  meld3: function (f) {
    var b = num(f, 'bili'), i = num(f, 'inr'), c = num(f, 'cr'), n = num(f, 'na'), a = num(f, 'alb');
    if (!allNum([b, i, c, n, a])) return null;
    return { n: meld3(f.elements.sexo.value === 'f', b, i, c, n, a, f.elements.dial.checked), l: 'puntos' };
  },
  cp: function (f) {
    var b = num(f, 'bili'), a = num(f, 'alb'), i = num(f, 'inr');
    if (!allNum([b, a, i])) return null;
    var r = childPugh(b, a, i, parseInt(f.elements.asc.value, 10), parseInt(f.elements.enc.value, 10));
    return { n: r.puntos, l: 'puntos · <b>clase ' + r.clase + '</b>' };
  },
  fib4: function (f) {
    var e = num(f, 'edad'), s = num(f, 'ast'), l = num(f, 'alt'), p = num(f, 'plt');
    if (!allNum([e, s, l, p])) return null;
    return { n: fmt(fib4(e, s, l, p), 2), l: '' };
  },
  apri: function (f) {
    var s = num(f, 'ast'), u = num(f, 'uln'), p = num(f, 'plt');
    if (!allNum([s, u, p])) return null;
    return { n: fmt(apri(s, u, p), 2), l: '' };
  },
  maddrey: function (f) {
    var t = num(f, 'tp'), c = num(f, 'tpc'), b = num(f, 'bili');
    if (!allNum([t, c, b])) return null;
    var m = maddrey(t, c, b);
    return { n: fmtCut(m, 1, [32]), l: '<b>' + (m >= 32 ? '≥ 32' : '&lt; 32') + '</b>' };
  },
  lille: function (f) {
    var e = num(f, 'edad'), a = num(f, 'alb'), b0 = num(f, 'b0'), b7 = num(f, 'b7'), c = num(f, 'cr'), t = num(f, 'tp');
    if (!allNum([e, a, b0, b7, c, t])) return null;
    var s = lille(e, a, b0, b7, c, t);
    return { n: fmtCut(s, 2, [0.45]), l: '<b>' + (s > 0.45 ? '&gt; 0,45' : '≤ 0,45') + '</b>' };
  },
  nfs: function (f) {
    var e = num(f, 'edad'), i = num(f, 'imc'), s = num(f, 'ast'), l = num(f, 'alt'), p = num(f, 'plt'), a = num(f, 'alb');
    if (!allNum([e, i, s, l, p, a])) return null;
    var v = nfs(e, i, parseInt(f.elements.dm.value, 10), s, l, p, a), bajo = e >= 65 ? 0.12 : -1.455, bt = fmt(bajo, e >= 65 ? 2 : 3);
    var z = v < bajo ? '&lt; ' + bt : (v > 0.676 ? '&gt; 0,676' : 'entre ' + bt + ' y 0,676');
    return { n: fmtCut(v, 2, [bajo, 0.676]), l: '<b>' + z + '</b>' };
  },
  factorr: function (f) {
    var a = num(f, 'alt'), ua = num(f, 'ulnalt'), x = num(f, 'fa'), ux = num(f, 'ulnfa');
    if (!allNum([a, ua, x, ux])) return null;
    var r = factorR(a, ua, x, ux);
    return { n: fmtCut(r, 2, [2, 5]), l: '<b>' + (r > 5 ? 'hepatocelular' : (r < 2 ? 'colestásico' : 'mixto')) + '</b>' };
  },
  auditc: function (f) {
    var q = ['q1', 'q2', 'q3'].map(function (n) { return parseInt(f.elements[n].value, 10); });
    if (!q.every(function (x) { return x >= 0; })) return null;
    var t = auditC(q[0], q[1], q[2]), corte = f.elements.sexo.value === 'f' ? 3 : 4;
    return { n: t, l: 'puntos · <b>' + (t >= corte ? 'positivo' : 'negativo') + ' (corte ' + corte + ')</b>' };
  },
  albi: function (f) {
    var b = num(f, 'bili'), a = num(f, 'alb');
    if (!allNum([b, a])) return null;
    var r = albi(b, a);
    return { n: fmtCut(r.score, 2, [-2.6, -1.39]), l: '<b>grado ' + r.grado + '</b>' };
  }
};

if (typeof document !== 'undefined') {
  document.querySelectorAll('form[data-calc]').forEach(function (f) {
    var box = f.querySelector('.out > div');
    box.setAttribute('aria-live', 'polite');
    var run = function () {
      var r = revisarUnidades(f) ? CALCS[f.dataset.calc](f) : null;
      box.innerHTML = r
        ? '<span class="n">' + r.n + '</span>' + (r.l ? ' <span class="l">' + r.l + '</span>' : '')
        : '<span class="n">—</span>';
    };
    f.addEventListener('input', run);
    f.addEventListener('change', run);
    f.addEventListener('reset', function () { setTimeout(run, 0); });
    f.addEventListener('submit', function (e) { e.preventDefault(); });
  });
}

if (typeof module !== 'undefined') {
  module.exports = { nfs: nfs, factorR: factorR, auditC: auditC, fmtCut: fmtCut, meld: meld, meldNa: meldNa, meld3: meld3, childPugh: childPugh, fib4: fib4, apri: apri, albi: albi, maddrey: maddrey, lille: lille };
}
