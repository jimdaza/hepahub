// Buscador de la portada: guías por condición y calculadoras.
// Una portada de país puede definir window.BUSCADOR con su propio índice antes de cargar este archivo.
{
  const ACH = 'https://higadocolombia.org/inicio/directorio/';
  const IDX = (window.BUSCADOR || [
    ['Hepatitis B', 'Guías', 'guias.html#hepatitis-b', 'vhb hbv entecavir tenofovir'],
    ['Hepatitis C', 'Guías', 'guias.html#hepatitis-c', 'vhc hcv antivirales accion directa sofosbuvir velpatasvir glecaprevir'],
    ['Hepatitis D (delta)', 'Guías', 'guias.html#hepatitis-d', 'vhd hdv delta bulevirtida anti-hdv'],
    ['MASLD (hígado graso)', 'Guías', 'guias.html#masld', 'higado graso esteatosis nafld masld masld metabolico pruebas no invasivas elastografia'],
    ['Enfermedad hepática por alcohol', 'Guías', 'guias.html#alcohol', 'alcohol alcoholica hepatitis alcoholica ald arld maddrey lille consumo abstinencia'],
    ['Webinars HepaHub', 'Educación', 'educacion.html', 'webinars webinar hepahub educacion cursos videos youtube grabaciones formacion dhh'],
    ['Cursos de hepatología', 'Educación', 'educacion.html', 'cursos easl campus aasld aleh liverlearning educacion formacion cme'],
    ['Cirrosis', 'Guías', 'guias.html#cirrosis', 'cirrosis ascitis varices encefalopatia aclf falla hepatica aguda sobre cronica tips hipertension portal sangrado trombosis vascular cirugia'],
    ['Carcinoma hepatocelular', 'Guías', 'guias.html#chc', 'chc hcc cancer higado tumor colangiocarcinoma vigilancia'],
    ['Autoinmunes y colestásicas', 'Guías', 'guias.html#autoinmunes', 'hepatitis autoinmune hai cbp pbc colangitis biliar primaria esclerosante cep psc colestasis'],
    ['Otras guías', 'Guías', 'guias.html#otras', 'medicamentos dili toxicidad trasplante embarazo nutricion hepcampus webinars revista'],
    ['FIB-4', 'Calculadora', 'calculadoras.html#fib-4', 'fib4 fib 4 fibrosis'],
    ['APRI', 'Calculadora', 'calculadoras.html#apri', 'apri fibrosis cirrosis ast plaquetas'],
    ['Child-Pugh', 'Calculadora', 'calculadoras.html#child-pugh', 'child pugh turcotte cirrosis funcion hepatica'],
    ['MELD-Na', 'Calculadora', 'calculadoras.html#meld-na', 'meld sodio pronostico trasplante'],
    ['MELD 3.0', 'Calculadora', 'calculadoras.html#meld-3', 'meld 3 albumina sexo pronostico trasplante'],
    ['Maddrey', 'Calculadora', 'calculadoras.html#maddrey', 'maddrey funcion discriminante hepatitis alcoholica alcohol gravedad corticoides'],
    ['Lille', 'Calculadora', 'calculadoras.html#lille', 'lille hepatitis alcoholica alcohol respuesta corticoides prednisolona'],
    ['ALBI', 'Calculadora', 'calculadoras.html#albi', 'albi albumina bilirrubina chc'],
    ['Encuentra un hepatólogo', 'Directorio ACH ↗', ACH, 'hepatologo especialista directorio medico ach asociacion'],
  ]).map(([t, d, u, k]) => ({ t, d, u, k: norm(t + ' ' + k) }));

  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' '); }
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const q = document.getElementById('q');
  const box = document.getElementById('q-res');
  let hits = [], sel = -1;

  function render() {
    const words = norm(q.value).split(' ').filter(Boolean);
    if (!words.length) { box.hidden = true; q.setAttribute('aria-expanded', 'false'); return; }
    hits = IDX.filter((e) => words.every((w) => e.k.includes(w))).slice(0, 7);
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
