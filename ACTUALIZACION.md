# Actualización mensual de HepaHub

Guía para la revisión mensual (la usa la tarea programada de Claude; también sirve a mano).

## Regla principal
Nada se publica directamente. Todo cambio va en una rama `actualizacion-AAAA-MM` y una pull request hacia `main`, que aprueba Jimmy Daza (jimdaza). El sitio es informativo y no diagnóstico: solo enlaces y resúmenes cortos con su fuente; no copiar texto de las guías.

## Fuentes a revisar
| Sección | Fuente | Qué buscar |
|---|---|---|
| Guías Colombia | MinSalud (gpc.minsalud.gov.co, minsalud.gov.co normativa), IETS, ACH (higadocolombia.org) | GPC o vías clínicas nuevas/actualizadas de hepatitis B y C, MASLD, enfermedad por alcohol, cirrosis, CHC, autoinmunes |
| Guías internacionales | EASL (Journal of Hepatology), AASLD (Hepatology/aasld.org), ACG (Am J Gastroenterol), ALEH, OMS | Guías o actualizaciones publicadas desde la última revisión; enlazar por DOI |
| Búsqueda | PubMed: `(guideline[pt] OR practice guideline[pt] OR "clinical practice guidelines"[ti]) AND (liver OR hepat* OR cirrhosis)` último mes | Guías de EASL/AASLD/ALEH/APASL/OMS nuevas |
| Medicamentos | MinSalud resoluciones PBS (Anexos 1–4), POS Pópuli, INVIMA, MIPRES, compra centralizada hepatitis C | Cambios en financiación o registro de medicamentos de la tabla |
| Cifras (portada) | GLOBOCAN, INS (BES, trasplantes), Rev Col Gastroenterol | Datos más recientes que reemplacen los actuales |
| Educación | Canal youtube.com/@HepaHub, EASL Campus, AASLD LiverLearning (webinars AASLD–ALEH), ALEH, ACH | Sesiones nuevas de la serie HepaHub (fecha, tema, conferencista) en educacion.html; próximos eventos gratuitos o abiertos en la lista «Próximos eventos» con `data-hasta` (se ocultan solos al pasar la fecha) |
| Novedades (portada) | Las 6 tarjetas | Mantener las 6 más recientes y relevantes. Ninguna se pierde al rotar: cada guía nueva debe estar también en guias.html y cada norma nueva en la tabla «Normas recientes» de medicamentos.html (más reciente primero) |
| Perú: normas y guías (pe/) | MINSA normas legales (gob.pe/institucion/minsa/normas-legales), EsSalud–IETSI guías de práctica clínica, Rev Gastroenterol Perú | NTS o GPC nuevas/actualizadas de hepatitis B y C, CHC y otras condiciones; si aparece una guía nacional para MASLD, alcohol, cirrosis o autoinmunes, agregarla y ajustar el texto de «Otras condiciones» |
| Perú: medicamentos (pe/) | DIGEMID (PNUME y listas complementarias), El Peruano (busquedas.elperuano.pe) | Resoluciones ministeriales que cambien el PNUME o sus listas para hepatitis |
| Perú: educación y novedades (pe/) | APEH (apeh.com.pe): congresos, Curso Monotemático, charlas | Fechas del próximo Congreso Nacional y del Monotemático; mantener las 3 tarjetas de Novedades de Perú al día |
| Perú: cifras, ruta y notas (pe/index.html, pe/calculadoras.html) | GLOBOCAN (ficha de Perú), INS, EsSalud–IETSI | Cifras más recientes; si EsSalud o el MINSA actualizan la guía de hepatitis C, revisar los 4 pasos de la ruta y las notas «En Perú» de las calculadoras (FIB-4, APRI, Child-Pugh, MELD-Na) |

## Qué entregar en la pull request
- Título: `Actualización AAAA-MM: <resumen>`.
- Cuerpo: lista de cambios, cada uno con fuente (DOI o URL oficial) y fecha; apartado "Para revisión del comité" con lo que cambia una recomendación (rutas por condición, umbrales); lo revisado sin cambios.
- Si no hay novedades: no abrir pull request; solo informar.

## Comprobaciones antes de abrir la pull request
- Cada DOI resuelve al artículo correcto (PubMed).
- Las páginas cambiadas abren sin errores en escritorio y móvil.
- Las calculadoras no cambian salvo nueva fórmula validada.

## Páginas de Perú
Las guías latinoamericanas e internacionales, las calculadoras y la lista de webinars de `pe/` se cargan desde las páginas de Colombia con `incluir.js`. No se copian: basta actualizar la página de Colombia. Solo el contenido peruano (normas, guías de EsSalud, medicamentos, novedades, cifras, notas) vive en `pe/`.
