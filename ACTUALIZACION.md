# Actualización mensual de HepaHub

Guía para la revisión mensual (la usa la tarea programada de Claude; también sirve a mano).

## Regla principal
Nada se publica directamente. Todo cambio va en una rama `actualizacion-AAAA-MM` y una pull request hacia `main`, que aprueba Jimmy Daza (jimdaza). El sitio es informativo y no diagnóstico: solo enlaces y resúmenes cortos con su fuente; no copiar texto de las guías.

## Fuentes a revisar
| Sección | Fuente | Qué buscar |
|---|---|---|
| Guías Colombia | MinSalud (gpc.minsalud.gov.co, minsalud.gov.co normativa), IETS, INS (protocolos e informes de evento «PE XII» de hepatitis A y B, C y B-Delta; Red de Donación y Trasplantes), ACH (higadocolombia.org) | GPC o vías clínicas nuevas/actualizadas de cualquiera de los 14 temas de la base de guías; la Ley 2566 de 2026 exige actualizar las de hepatitis B y C cada dos años (la de hepatitis B está prevista para 2027); criterios de asignación del INS según la Ley 2620 de 2026 |
| Guías latinoamericanas y de salud pública | ALEH (documentos en Annals of Hepatology), OPS (paho.org/es/documentos, IRIS) | Posiciones y consensos de la ALEH; documentos de eliminación de las hepatitis y ETMI-Plus |
| Guías internacionales | EASL (Journal of Hepatology, JHEP Reports), AASLD (Hepatology, Liver Transplantation), ACG (Am J Gastroenterol), AGA (Gastroenterology, Clin Gastroenterol Hepatol), BSG (Gut), Baveno, BCLC, OMS | Guías o actualizaciones publicadas desde la última revisión; enlazar por DOI; si una guía reemplaza a otra del sitio, quitar la anterior |
| Búsqueda | PubMed: `(guideline[pt] OR practice guideline[pt] OR "clinical practice guidelines"[ti]) AND (liver OR hepat* OR cirrhosis)` último mes | Guías de EASL/AASLD/ALEH/APASL/OMS nuevas |
| Medicamentos | MinSalud resoluciones PBS (Anexos 1–4), POS Pópuli, INVIMA, MIPRES, compra centralizada hepatitis C | Cambios en financiación o registro de medicamentos de la tabla |
| Cifras (portada) | GLOBOCAN, INS (BES, trasplantes), Rev Col Gastroenterol | Datos más recientes que reemplacen los actuales |
| Educación | Canal youtube.com/@HepaHub, EASL Campus, AASLD LiverLearning (webinars AASLD–ALEH), ALEH, ACH, APEH, SPGE | Sesiones nuevas de la serie HepaHub (fecha, tema, conferencista) en educacion.html; próximos eventos gratuitos o abiertos en la lista «Próximos eventos» de cada país (`educacion.html`, `pe/educacion.html`, `py/educacion.html`) con `data-hasta` (se ocultan solos al pasar la fecha) |
| Novedades (portada) | Las 6 tarjetas | Mantener las 6 más recientes y relevantes. Ninguna se pierde al rotar: cada guía nueva debe estar también en guias.html y cada norma nueva en la tabla «Normas recientes» de medicamentos.html (más reciente primero). Las tarjetas internacionales llevan `class="int"` en `index.html` y aparecen solas en Perú y Paraguay, que suman 3 tarjetas nacionales propias |
| Perú: normas y guías (pe/) | MINSA normas legales (gob.pe/institucion/minsa/normas-legales), EsSalud–IETSI guías de práctica clínica, Rev Gastroenterol Perú | NTS o GPC nuevas/actualizadas de hepatitis B y C, CHC y otras condiciones; si aparece una guía nacional para MASLD, alcohol, cirrosis o autoinmunes, agregarla y ajustar el texto de «Otras condiciones» |
| Perú: medicamentos (pe/) | DIGEMID (PNUME y listas complementarias), El Peruano (busquedas.elperuano.pe), IETSI (ietsi.essalud.gob.pe/dictamenes-evaluacion-tecnologica) | Resoluciones ministeriales que cambien el PNUME o sus listas para hepatitis (tabla «Medicamentos por condición»; el documento técnico del PNUME 2023 es un PDF escaneado: buscar cada principio activo en el texto); dictámenes nuevos del IETSI sobre medicamentos para el hígado (sección «Evaluaciones de tecnologías», con su resultado); normas nuevas en «Normas recientes» (más reciente primero) |
| Perú: trasplante (pe/guias.html#trasplante) | El Peruano, DIGDOT (MINSA) | Normas nuevas de donación, asignación o acreditación de trasplante hepático |
| Perú: educación y novedades (pe/) | APEH (apeh.com.pe): congresos, Curso Monotemático, charlas | Fechas del próximo Congreso Nacional y del Monotemático; mantener las 3 tarjetas de Novedades de Perú al día |
| Paraguay (py/) | MSPBS (mspbs.gov.py, dgvs.mspbs.gov.py), PRONASIDA, INAT, DINAVISA, BACN (leyes), SPGE (spge.org.py) | Guías o protocolos nuevos de hepatitis y trasplante en `datos/guias/py.json`; si cambia la guía de hepatitis B, revisar los 5 pasos de la ruta de la portada (la guía de 2026 es un PDF escaneado: abrirla con Google Docs para leer el texto); cifras; las 3 tarjetas de Novedades; actividades de la SPGE; en `py/medicamentos.html`, la tabla sigue la Lista de Tecnologías Sanitarias (Res. S.G. 536/2022), que no está en la web del MSPBS sino en el portal de acceso a la información pública (solicitud 100155; PDF escaneado con las tablas giradas: para leerlo, girar cada página 90° antes del OCR); si se aprueba la nueva Lista Nacional de Tecnologías Sanitarias, actualizar la tabla; normas nuevas en «Normas recientes» |
| Perú: cifras, ruta y notas (pe/index.html, pe/calculadoras.html) | GLOBOCAN (ficha de Perú), INS, EsSalud–IETSI | Cifras más recientes; si EsSalud o el MINSA actualizan la guía de hepatitis C, revisar los 4 pasos de la ruta y las notas «En Perú» de las calculadoras (FIB-4, APRI, Child-Pugh, MELD-Na) |

## Qué entregar en la pull request
- Título: `Actualización AAAA-MM: <resumen>`.
- Cuerpo: lista de cambios, cada uno con fuente (DOI o URL oficial) y fecha; apartado "Para revisión del comité" con lo que cambia una recomendación (rutas por condición, umbrales); lo revisado sin cambios.
- Si no hay novedades: no abrir pull request; solo informar.

## Fecha de revisión
- Al terminar la revisión de un país, poner el mes en `datos/revision.json` (`"co": "2027-02"`) y correr `python3 herramientas/generar_guias.py`: cambia «Fuentes revisadas en …» en el pie de todas las páginas de ese país y bajo el título de Guías y Medicamentos. Solo se cambia si ese mes de verdad se revisaron sus fuentes.

## Comprobaciones antes de abrir la pull request
- Cada DOI resuelve al artículo correcto (PubMed).
- Las páginas cambiadas abren sin errores en escritorio y móvil.
- Las calculadoras no cambian salvo nueva fórmula validada.
- `python3 herramientas/generar_guias.py --revisar` dice «Sin cambios.».
- Abrir a mano los enlaces que la revisión automática no puede comprobar: ins.gov.co, pospopuli.minsalud.gov.co, bacn.gov.py, hepatitis.va.gov y uk-pbc.com.

## Dónde se edita
- Guías: nunca en los `.html`. Las comunes (latinoamericanas, internacionales, salud pública) en `datos/guias/comun.json`; las nacionales en `co.json`, `pe.json` o `py.json`. Después correr `python3 herramientas/generar_guias.py` e incluir en la pull request los `.html` e `indice-guias.js` que cambie. Un cambio en `comun.json` llega a los tres países a la vez.
- Calculadoras, webinars, cursos, material para pacientes, seguridad de medicamentos, «Cómo se elabora» y eventos de «Acerca de», y la franja «Desde el territorio» de la portada: en las páginas de Colombia. Después de cambiarlas, correr `python3 herramientas/generar_guias.py`: copia esas partes en Perú y Paraguay (entre las marcas `<!-- INCLUIR … -->`, que no se editan a mano) e incluir en la pull request las páginas de `pe/` y `py/` que cambie. Las páginas de los tres países tienen las mismas secciones; solo cambia lo nacional (normas, medicamentos, sociedad científica).
- Entradas del buscador que no son guías: las comunes en `indice-comun.js`; las propias de cada país en `window.BUSCADOR_LOCAL` de su portada.
- Rutas de la portada: MASLD, alcohol, cirrosis, tumores y autoinmunes se editan en `index.html` (Colombia) y llegan a Perú y Paraguay; las fuentes colombianas (`src co`) no se copian. Una ruta común puede llevar fuentes nacionales de los tres países (`src co`, `src pe`, `src py`): cada portada muestra solo las suyas, como en la ruta de hepatitis D. Hepatitis D es común (con la fuente de cada país); las rutas de hepatitis B y C son de cada país (Perú: NTS 146 y EsSalud; Paraguay: MSPBS 2026).
- Portadas, medicamentos y novedades: en la carpeta de cada país.
