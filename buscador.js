// Buscador de la portada: guías por condición y calculadoras.
// Una portada de país puede definir window.BUSCADOR con su propio índice antes de cargar este archivo.
{
  const ACH = 'https://higadocolombia.org/inicio/directorio/';
  const IDX = (window.BUSCADOR || [
    ['Hepatitis A', 'Guías', 'guias.html#hepatitis-a', 'vha hav vacuna'],
    ['Hepatitis B', 'Guías', 'guias.html#hepatitis-b', 'vhb hbv entecavir tenofovir reactivacion vacuna gpc 56 etmi'],
    ['Hepatitis C', 'Guías', 'guias.html#hepatitis-c', 'vhc hcv antivirales accion directa sofosbuvir velpatasvir glecaprevir gpc 57 via clinica'],
    ['Hepatitis D (delta)', 'Guías', 'guias.html#hepatitis-d', 'vhd hdv delta bulevirtida anti-hdv ins'],
    ['Hepatitis E', 'Guías', 'guias.html#hepatitis-e', 'vhe hev'],
    ['MASLD (hígado graso)', 'Guías', 'guias.html#masld', 'higado graso esteatosis nafld masld mash metabolico resmetirom semaglutida'],
    ['Enfermedad hepática por alcohol', 'Guías', 'guias.html#alcohol', 'alcohol alcoholica hepatitis alcoholica ald arld metald maddrey lille consumo abstinencia'],
    ['Cirrosis', 'Guías', 'guias.html#cirrosis', 'cirrosis descompensada'],
    ['Hipertensión portal y várices', 'Guías', 'guias.html#hipertension-portal', 'hipertension portal varices baveno carvedilol betabloqueador tips elastografia hemorragia variceal'],
    ['Ascitis y síndrome hepatorrenal', 'Guías', 'guias.html#ascitis', 'ascitis pbe peritonitis hepatorrenal lesion renal aguda albumina terlipresina hiponatremia'],
    ['Encefalopatía hepática', 'Guías', 'guias.html#encefalopatia', 'encefalopatia lactulosa rifaximina'],
    ['Falla hepática aguda sobre crónica (ACLF)', 'Guías', 'guias.html#aclf', 'aclf falla aguda sobre cronica uci critico'],
    ['Nutrición y cuidado paliativo en cirrosis', 'Guías', 'guias.html#nutricion', 'nutricion malnutricion sarcopenia fragilidad paliativo'],
    ['Cirrosis: prevención, coagulación y cirugía', 'Guías', 'guias.html#prevencion', 'prevencion vacunacion coagulacion trombosis sangrado cirugia perioperatorio'],
    ['Falla hepática aguda', 'Guías', 'guias.html#falla-aguda', 'falla hepatica aguda fulminante paracetamol acetaminofen'],
    ['Trasplante hepático', 'Guías', 'guias.html#trasplante', 'trasplante donacion lista espera ley 2620 ins'],
    ['Carcinoma hepatocelular', 'Guías', 'guias.html#chc', 'chc hcc cancer higado tumor bclc vigilancia'],
    ['Colangiocarcinoma', 'Guías', 'guias.html#colangiocarcinoma', 'colangiocarcinoma vias biliares estenosis biliar cancer biliar'],
    ['Lesiones benignas y quistes del hígado', 'Guías', 'guias.html#lesiones-benignas', 'lesion focal hemangioma adenoma hiperplasia nodular quiste hidatidico equinococosis'],
    ['Hepatitis autoinmune', 'Guías', 'guias.html#hai', 'hai autoinmune'],
    ['Colangitis biliar primaria', 'Guías', 'guias.html#cbp', 'cbp pbc colangitis biliar ursodesoxicolico elafibranor seladelpar'],
    ['Colangitis esclerosante primaria', 'Guías', 'guias.html#cep', 'cep psc colangitis esclerosante'],
    ['Enfermedad relacionada con IgG4', 'Guías', 'guias.html#igg4', 'igg4 colangitis igg4 pancreatitis autoinmune'],
    ['Enfermedades vasculares del hígado', 'Guías', 'guias.html#vasculares', 'vascular trombosis portal budd chiari porto sinusoidal telangiectasia'],
    ['Enfermedades genéticas y metabólicas', 'Guías', 'guias.html#geneticas', 'genetica wilson hemocromatosis alfa 1 antitripsina porfiria pfic alagille colestasis familiar'],
    ['Hígado y medicamentos (DILI)', 'Guías', 'guias.html#medicamentos-higado', 'dili toxicidad hepatotoxicidad farmacos medicamentos suplementos inmunoterapia rucam'],
    ['Embarazo y enfermedad hepática', 'Guías', 'guias.html#embarazo', 'embarazo gestante colestasis intrahepatica materno infantil reproductiva'],
    ['Hepatología pediátrica', 'Guías', 'guias.html#pediatria', 'ninos pediatria atresia biliar ictericia lactante'],
    ['Diagnóstico: pruebas hepáticas, imagen y biopsia', 'Guías', 'guias.html#diagnostico', 'diagnostico pruebas hepaticas alteradas transaminasas biopsia elastografia ecografia no invasivas'],
    ['Revistas y catálogos de guías', 'Guías', 'guias.html#otras', 'revista catalogo easl aasld hepatologia ach'],
    ['Webinars HepaHub', 'Educación', 'educacion.html', 'webinars webinar hepahub educacion cursos videos youtube grabaciones formacion dhh'],
    ['Cursos de hepatología', 'Educación', 'educacion.html', 'cursos easl campus aasld aleh liverlearning educacion formacion cme'],
    ['Seguridad de medicamentos', 'Medicamentos', 'medicamentos.html#seguridad', 'livertox interacciones liverpool hepatotoxicidad dosis cirrosis'],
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
