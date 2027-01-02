# HepaHub — hepahub.org

Sitio estático (HTML + CSS + JS, sin compilación) publicado con GitHub Pages. Tres países: Colombia (raíz), Perú (`pe/`) y Paraguay (`py/`).

## Cómo está organizado el contenido

Una base común y una base por país:

| Qué | Dónde vive | Se reparte a |
|---|---|---|
| Guías latinoamericanas, internacionales y de salud pública; temas, subtemas y su orden | `datos/guias/comun.json` | Las tres páginas de guías y los tres buscadores |
| Guías, normas y notas nacionales | `datos/guias/co.json`, `pe.json`, `py.json` | La página de guías y el buscador de ese país |
| Calculadoras | `calculadoras.html` + `calculadoras.js` | El generador las copia en `pe/` y `py/` (Perú agrega notas propias) |
| Webinars, cursos, material para pacientes, seguridad de medicamentos | `educacion.html`, `medicamentos.html` | El generador los copia en `pe/` y `py/` |
| Entradas comunes del buscador (calculadoras, educación, seguridad) | `indice-comun.js` | Las tres portadas |
| Rutas de la portada: MASLD, alcohol, cirrosis, tumores y autoinmunes | `index.html` (Colombia) | El generador las copia en `pe/` y `py/`, sin las fuentes colombianas (`quitar=".src.co"`) |
| Rutas de hepatitis B y C, cifras, medicamentos y novedades de cada país | `index.html`, `pe/index.html`, `py/index.html`, etc. | Solo ese país |

Las páginas de guías, los archivos `indice-guias.js` y las partes que Perú y Paraguay toman de Colombia se generan:

```
python3 herramientas/generar_guias.py           # reescribe las guías, los indice-guias.js, la fecha de revisión y las partes copiadas
python3 herramientas/generar_guias.py --revisar # solo comprueba que estén al día
```

El generador escribe entre las marcas `<!-- GUIAS:INICIO … -->` y `<!-- GUIAS:FIN -->`, y entre `<!-- INCLUIR … -->` y `<!-- /INCLUIR -->`; lo demás de cada página no se toca. Después de editar una página de Colombia que Perú y Paraguay copian, hay que correrlo. En cada grupo común ordena primero EASL, AASLD, ACG, OMS, Baveno, BCLC, AGA–AASLD, ALEH y OPS, luego el resto, y en cada nivel de la más reciente a la más antigua. Si un tema no tiene guía nacional ni nota, el país muestra «No encontramos una guía nacional …» (salvo los temas marcados `sin_aviso`). La acción `.github/workflows/guias.yml` falla si alguien edita un JSON o una página de Colombia y no corre el generador.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` + `inicio.css` | Portada: buscador, cifras, rutas por condición (hepatitis virales B, C y D, MASLD, alcohol, cirrosis, tumores y autoinmunes), novedades y proyecto |
| `guias.html` | Guías por tema (14 temas; Hepatitis virales, Cirrosis, Tumores, Autoinmunes y Embarazo y pediatría tienen subpestañas). Generada desde `datos/guias/` |
| `calculadoras.html` + `calculadoras.js` | FIB-4, APRI, NFS, Child-Pugh, MELD-Na, MELD 3.0, ALBI, AUDIT-C, Maddrey, Lille, factor R y enlaces a otras calculadoras oficiales (una a la vez). Avisan si un valor parece estar en otra unidad |
| `medicamentos.html` | INVIMA, PBS, MIPRES y principios activos por condición |
| `acerca.html` | Proyecto, comité, contacto y eventos |
| `aviso-legal.html` | Aviso legal y privacidad |
| `educacion.html`, `educacion.js` | Webinars HepaHub, cursos de sociedades, material para pacientes y próximos eventos (se ocultan al pasar su fecha) |
| `menu.js` | Botón «Menú» en celulares y tabletas (hasta 1040 px) |
| `pais.js` | Selector de país junto al logo (Colombia / Perú / Paraguay); funciona sin JavaScript y esto solo lo cierra al tocar fuera |
| `pe/*.html` | HepaHub Perú: portada (cifras, ruta de hepatitis C, novedades), normas y guías (MINSA, EsSalud–IETSI), calculadoras con notas de las guías peruanas, medicamentos (PNUME, tabla por condición, evaluaciones del IETSI y normas recientes), educación (APEH), acerca de y aviso legal. Usan los estilos y scripts de la raíz |
| `py/*.html` | HepaHub Paraguay, versión de referencia: portada (cifras, hepatitis B según la OMS y el MSPBS, novedades), guías (MSPBS, INAT), calculadoras, medicamentos (Lista de Tecnologías Sanitarias, tabla por condición y normas recientes), educación (SPGE), acerca de y aviso legal |
| `datos/guias/*.json`, `herramientas/generar_guias.py` | Base de guías (común y por país) y su generador |
| `datos/revision.json` | Mes de la última revisión de fuentes de cada país; el generador lo pone en todas sus páginas |
| `indice-guias.js` (uno por país), `indice-comun.js` | Índices del buscador: guías del país y entradas comunes |
| `herramientas/incluir.py` | Lo usa el generador para copiar en las páginas de Perú y Paraguay partes de las de Colombia (calculadoras, rutas comunes, novedades internacionales, franja del proyecto, webinars, cursos, pacientes, seguridad de medicamentos, «Cómo se elabora» y eventos), entre las marcas `<!-- INCLUIR … -->` y `<!-- /INCLUIR -->`. Las páginas llegan completas al navegador: no dependen de JavaScript para mostrar su contenido |
| `tabs.js` | Muestra un panel a la vez (guías, calculadoras, rutas) |
| `buscador.js`, `fib4-rapido.js`, `mini.js` | Buscador y calculadoras de la portada |
| `styles.css` | Colores y estilos |
| `assets/` | Logos, ícono, fotos del proyecto DHH (autorizadas) y tipografías Inter y Lexend en `assets/fuentes/` (licencia SIL OFL; se declaran en `styles.css`, sin pedirlas a Google) |
| `CNAME` | Dominio `hepahub.org` |
| `sitemap.xml`, `robots.txt` | Mapa del sitio para los buscadores (las 21 páginas, con su dirección canónica) y reglas de indexación. Al agregar o quitar una página, cambiar `sitemap.xml` |

Para agregar una guía: en `datos/guias/comun.json` (si es latinoamericana, internacional o de salud pública) o en el JSON del país, agregar `{"titulo": …, "fuente": …, "doi": …}` (o `"url"`) en el tema y grupo que corresponde, y correr el generador. Para agregar un tema o subtema: crearlo en `comun.json` (el orden del archivo es el orden del menú) y correr el generador; aparece en los tres países y en sus buscadores. Para agregar un país: crear `datos/guias/XX.json`, copiar la carpeta `py/` como `XX/`, agregar el país en `PAISES` de `herramientas/generar_guias.py` y en el selector de país de todas las páginas.

Para editar contenido que no sea de guías: abrir el `.html` en GitHub, lápiz ✏️, cambiar el texto o el enlace, "Commit changes". El sitio se actualiza en 1–2 minutos.

## Publicar (una sola vez)

1. En GitHub (cuenta `jimdaza`) crear un repositorio público llamado `hepahub`.
2. Subir todos los archivos de esta carpeta (Add file → Upload files), incluidos `CNAME` y `.nojekyll`.
3. Settings → Pages → Source: **Deploy from a branch** → `main` / `(root)` → Save.
4. En Settings → Pages → Custom domain escribir `hepahub.org` y guardar.

## DNS en Porkbun (hepahub.org)

Borrar los registros por defecto de Porkbun (ALIAS/CNAME de "parking") y crear:

| Tipo | Host | Respuesta |
|---|---|---|
| A | *(vacío)* | 185.199.108.153 |
| A | *(vacío)* | 185.199.109.153 |
| A | *(vacío)* | 185.199.110.153 |
| A | *(vacío)* | 185.199.111.153 |
| AAAA | *(vacío)* | 2606:50c0:8000::153 |
| AAAA | *(vacío)* | 2606:50c0:8001::153 |
| AAAA | *(vacío)* | 2606:50c0:8002::153 |
| AAAA | *(vacío)* | 2606:50c0:8003::153 |
| CNAME | www | jimdaza.github.io |

Cuando GitHub verifique el dominio (minutos a 24 h), activar **Enforce HTTPS** en Settings → Pages.
