#!/usr/bin/env python3
"""Genera las páginas de guías de cada país a partir de los datos.

    datos/guias/comun.json  base común: temas, subtemas y documentos latinoamericanos,
                            internacionales y de salud pública (iguales en todos los países)
    datos/guias/co.json     Colombia: documentos nacionales, notas y palabras de búsqueda
    datos/guias/pe.json     Perú
    datos/guias/py.json     Paraguay

Escribe, entre las marcas GUIAS:INICIO y GUIAS:FIN, el contenido de guias.html, pe/guias.html
y py/guias.html, y el índice del buscador de cada portada (indice-guias.js, pe/…, py/…).
También pone en cada página de cada país el mes de datos/revision.json en los elementos con
data-revision («Fuentes revisadas en enero de 2027»), y copia en las páginas de Perú y Paraguay las
partes de las páginas de Colombia marcadas con <!-- INCLUIR … --> (ver herramientas/incluir.py).
Uso:  python3 herramientas/generar_guias.py           (regenera)
      python3 herramientas/generar_guias.py --revisar (falla si algo no está al día)
Solo usa la biblioteca estándar de Python.
"""
import html
import json
import re
import sys
from pathlib import Path

sys.dont_write_bytecode = True  # sin carpeta __pycache__ en el repositorio
import incluir  # herramientas/incluir.py  # noqa: E402

RAIZ = Path(__file__).resolve().parent.parent
DATOS = RAIZ / 'datos' / 'guias'
PAISES = {  # código: (página de guías, índice del buscador)
    'co': ('guias.html', 'indice-guias.js'),
    'pe': ('pe/guias.html', 'pe/indice-guias.js'),
    'py': ('py/guias.html', 'py/indice-guias.js'),
}
INICIO, FIN = '<!-- GUIAS:INICIO (generado por herramientas/generar_guias.py; no editar a mano) -->', '<!-- GUIAS:FIN -->'
ORDEN_GRUPOS = ['Latinoamérica', 'Internacional', 'Salud pública (OPS/OMS)']
# Primero las guías generales de estas organizaciones; luego el resto. En cada nivel, de la más reciente a la más antigua.
PRINCIPALES = ('EASL', 'AASLD', 'ACG', 'OMS', 'Baveno', 'BCLC', 'AGA–AASLD', 'ALEH', 'OPS')

esc = lambda s: html.escape(s, quote=False)


def anio(fuente):
    ys = [int(y) for y in re.findall(r'(?<!\d)((?:19|20)\d\d)(?!\d)', fuente)]
    return max(ys) if ys else 9999  # sin año (guías en línea que se actualizan): primero


def ordenar(docs):
    return sorted(docs, key=lambda d: (0 if d['fuente'].startswith(PRINCIPALES) else 1, -anio(d['fuente'])))


def enlace(d):
    return 'https://doi.org/' + d['doi'] if 'doi' in d else d['url']


def li(d, i):
    return (f'{i}<li><a href="{html.escape(enlace(d))}" target="_blank" rel="noopener"><span>'
            f'<span class="t">{esc(d["titulo"])}</span><span class="m">{esc(d["fuente"])}</span></span></a></li>')


def grupo(titulo, docs, i):
    out = [f'{i}<div class="group">', f'{i}  <h3>{esc(titulo)}</h3>', f'{i}  <ul class="links">']
    out += [li(d, i + '    ') for d in docs]
    return out + [f'{i}  </ul>', f'{i}</div>']


def parrafo(textos, i):
    t = ' '.join(x for x in textos if x)
    return [f'{i}<p class="scope">{t}</p>'] if t else []  # las notas pueden llevar enlaces: no se escapan


def bloque(nodo, local, pais, i):
    out = []
    loc = local.get(nodo['id'], {})
    if loc.get('documentos'):
        out += grupo(pais['pais'], loc['documentos'], i)
    for g in ORDEN_GRUPOS:
        docs = nodo.get('grupos', {}).get(g)
        if docs:
            out += grupo(g, ordenar(docs), i)
    return out


def tiene_locales(tema, local):
    ids = [tema['id']] + [s['id'] for s in tema.get('subtemas', [])]
    return any(local.get(x, {}).get('documentos') for x in ids)


def pagina(comun, pais):
    local = pais['temas']
    aviso = f'No encontramos una guía nacional {pais["gentilicio"]}; se muestran las latinoamericanas e internacionales.'
    out = ['<nav class="menu" aria-label="Condiciones">']
    out += [f'  <a href="#{t["id"]}" data-tab="{t["id"]}">{esc(t["menu"])}</a>' for t in comun['temas']]
    out += ['</nav>', '', '<div>']
    for t in comun['temas']:
        out += [f'  <article class="panel" data-panel="{t["id"]}">', f'    <h2>{esc(t["titulo"])}</h2>']
        nota = local.get(t['id'], {}).get('nota')
        if not nota and not t.get('sin_aviso') and not tiene_locales(t, local):
            nota = aviso
        out += parrafo([t.get('descripcion'), nota], '    ')
        if t.get('subtemas'):
            out += [f'    <nav class="subtabs" aria-label="{esc(t["titulo"])}">']
            out += [f'      <a href="#{s["id"]}" data-subtab="{s["id"]}">{esc(s["etiqueta"])}</a>' for s in t['subtemas']]
            out += ['    </nav>']
            for s in t['subtemas']:
                pr = ' data-principal' if s.get('principal') else ''
                out += [f'    <section class="sub" data-sub="{s["id"]}"{pr}>', f'      <h3 class="subh">{esc(s["titulo"])}</h3>']
                out += parrafo([s.get('descripcion'), local.get(s['id'], {}).get('nota')], '      ')
                out += bloque(s, local, pais, '      ')
                out += ['    </section>']
        else:
            out += bloque(t, local, pais, '    ')
        out += ['  </article>', '']
    if pais.get('pie'):
        out += [f'  <p class="note">{esc(pais["pie"])}</p>']
    out += ['</div>']
    return '\n'.join(out)


def indice(comun, pais):
    filas = []
    for t in comun['temas']:
        for n in [t] + t.get('subtemas', []):
            if 'busqueda' in n:
                extra = pais['temas'].get(n['id'], {}).get('buscar', '')
                filas.append([n['busqueda'], 'Guías', 'guias.html#' + n['id'], ' '.join(x for x in [n['buscar'], extra] if x)])
    return ('// Generado por herramientas/generar_guias.py a partir de datos/guias/. No editar a mano.\n'
            'window.BUSCADOR_GUIAS = ' + json.dumps(filas, ensure_ascii=False, indent=0).replace('\n', '') + ';\n')


MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre',
         'noviembre', 'diciembre']
CARPETAS = {'co': '.', 'pe': 'pe', 'py': 'py'}
REVISION = re.compile(r'(<(\w+)[^>]*\sdata-revision[^>]*>)[^<]*(</\2>)')


def con_revision(s, mes):
    """Pone «Fuentes revisadas en <mes> de <año>» en los elementos con data-revision."""
    a, m = mes.split('-')
    texto = f'Fuentes revisadas en {MESES[int(m) - 1]} de {a}'
    return REVISION.sub(lambda x: x.group(1) + texto + x.group(3), s)


def main():
    revisar = '--revisar' in sys.argv
    comun = json.loads((DATOS / 'comun.json').read_text())
    textos = {}  # ruta desde la raíz -> contenido nuevo; cada paso lee lo que dejó el anterior

    def leer(ruta):
        return textos[ruta] if ruta in textos else (RAIZ / ruta).read_text()

    # 1) Guías e índices del buscador
    for cod, (pag, idx) in PAISES.items():
        pais = json.loads((DATOS / f'{cod}.json').read_text())
        sobra = set(pais['temas']) - {n['id'] for t in comun['temas'] for n in [t] + t.get('subtemas', [])}
        if sobra:
            sys.exit(f'{cod}.json usa temas que no existen en comun.json: {sorted(sobra)}')
        s = leer(pag)
        a, b = s.index(INICIO) + len(INICIO), s.index(FIN)
        textos[pag] = s[:a] + '\n' + pagina(comun, pais) + '\n' + s[b:]
        textos[idx] = indice(comun, pais)
    # 2) Fecha de revisión de fuentes
    revision = json.loads((RAIZ / 'datos' / 'revision.json').read_text())
    for cod, carpeta in CARPETAS.items():
        for r in sorted((RAIZ / carpeta).glob('*.html')):
            ruta = str(r.relative_to(RAIZ))
            textos[ruta] = con_revision(leer(ruta), revision[cod])
    # 3) Partes de las páginas de Colombia que se copian en Perú y Paraguay (herramientas/incluir.py)
    for carpeta in ('pe', 'py'):
        for r in sorted((RAIZ / carpeta).glob('*.html')):
            ruta = str(r.relative_to(RAIZ))
            try:
                textos[ruta] = incluir.generar(ruta, leer(ruta), leer)
            except ValueError as e:
                sys.exit(f'{ruta}: {e}')
    pendientes = []
    for ruta, contenido in textos.items():
        r = RAIZ / ruta
        if (r.read_text() if r.exists() else '') != contenido:
            pendientes.append(ruta)
            if not revisar:
                r.write_text(contenido)
    if revisar and pendientes:
        sys.exit('Páginas desactualizadas; ejecute python3 herramientas/generar_guias.py: ' + ', '.join(pendientes))
    print(('Sin cambios.' if not pendientes else ('Desactualizado: ' if revisar else 'Actualizado: ') + ', '.join(pendientes)))


if __name__ == '__main__':
    main()
