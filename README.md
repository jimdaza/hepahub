# HepaHub Colombia — hepahub.org

Sitio estático (HTML + CSS + JS, sin compilación) publicado con GitHub Pages.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` + `inicio.css` | Portada: buscador, cifras, rutas por condición, novedades y proyecto |
| `guias.html` | Guías por tema (14 temas; Hepatitis virales, Cirrosis, Tumores, Autoinmunes y Embarazo y pediatría tienen subpestañas) |
| `calculadoras.html` + `calculadoras.js` | FIB-4, APRI, Child-Pugh, MELD-Na, MELD 3.0, Maddrey, Lille, ALBI (una a la vez) |
| `medicamentos.html` | INVIMA, PBS, MIPRES y principios activos por condición |
| `acerca.html` | Proyecto, comité, contacto y eventos |
| `aviso-legal.html` | Aviso legal y privacidad |
| `educacion.html`, `educacion.js` | Webinars HepaHub, cursos de sociedades y próximos eventos (se ocultan al pasar su fecha) |
| `menu.js` | Botón «Menú» en celulares y tabletas (hasta 1040 px) |
| `pais.js` | Selector de país junto al logo (Colombia / Perú); funciona sin JavaScript y esto solo lo cierra al tocar fuera |
| `pe/*.html` | HepaHub Perú: portada (cifras, ruta de hepatitis C, novedades), normas y guías (MINSA, EsSalud–IETSI), calculadoras con notas de las guías peruanas, medicamentos (PNUME) y educación (APEH). Usan los estilos y scripts de la raíz |
| `incluir.js` | Inserta en las páginas de Perú partes de las páginas de Colombia (calculadoras, guías latinoamericanas e internacionales, lista de webinars) para no copiar contenido: si cambian allá, cambian aquí |
| `tabs.js` | Muestra un panel a la vez (guías, calculadoras, rutas) |
| `buscador.js`, `fib4-rapido.js`, `mini.js` | Buscador y calculadoras de la portada |
| `styles.css` | Colores y estilos |
| `assets/` | Logos, ícono y fotos del proyecto DHH (autorizadas) |
| `CNAME` | Dominio `hepahub.org` |

Para agregar una guía: en `guias.html`, copiar una línea `<li>…</li>` del tema y cambiar el enlace, el título (`class="t"`) y la fuente (`class="m"`). Dentro de cada tema, los grupos van en este orden: Colombia, Latinoamérica, Internacional y Salud pública (OPS/OMS). Para agregar un tema o una subpestaña: crear el `<article data-panel>` o la `<section class="sub" data-sub>` en `guias.html`, su entrada en el menú o en `nav.subtabs`, su espejo en `pe/guias.html` (con `data-incluir` y `data-sin="Colombia"`) y su línea en los buscadores (`buscador.js` y `pe/index.html`). `data-principal` marca la subpestaña que se abre por defecto.

Para editar contenido: abrir el `.html` en GitHub, lápiz ✏️, cambiar el texto o el enlace, "Commit changes". El sitio se actualiza en 1–2 minutos.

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
