"""Copia en las páginas de Perú y Paraguay partes de las páginas de Colombia (rutas comunes,
novedades internacionales, franja del proyecto, calculadoras, webinars, cursos, material para pacientes,
seguridad de medicamentos, «Cómo se elabora» y eventos), para no mantener dos copias a mano.

En la página del país, cada parte va entre dos comentarios:

    <!-- INCLUIR src="../index.html" sel=".ncards > a.int" quitar=".src.co" local -->
    …lo que genera herramientas/generar_guias.py…
    <!-- /INCLUIR -->

    src     página de origen, relativa a la página del país
    sel     selector CSS de lo que se copia (etiqueta, #id, .clase, [atributo="valor"], *, espacio, > y comas)
    quitar  selector de lo que se quita de lo copiado (p. ej. las fuentes colombianas, ".src.co")
    local   los enlaces a guías, calculadoras, medicamentos, educación, acerca y aviso legal de Colombia
            llevan a la página del país

Los demás enlaces e imágenes se reescriben para que sigan apuntando al mismo archivo.
Un <template id="notas-pais"> con <p data-para="fib-4">…</p> agrega esas notas al panel indicado de lo
copiado, antes de su nota final (.note).
Solo usa la biblioteca estándar de Python.
"""
import posixpath
import re
from html.parser import HTMLParser

VACIOS = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}
LOCALES = re.compile(r'^(guias|calculadoras|medicamentos|educacion|acerca|aviso-legal)\.html$')
MARCA = re.compile(r'<!-- INCLUIR (?P<args>.*?) -->(?P<cuerpo>.*?)<!-- /INCLUIR -->', re.S)
ARG = re.compile(r'(\w+)(?:=(?:"([^"]*)"|\'([^\']*)\'))?')


class Nodo:
    def __init__(self, tag, attrs, ini, padre):
        self.tag, self.attrs, self.ini, self.fin, self.padre, self.hijos = tag, dict(attrs), ini, None, padre, []
        self.clases = set((self.attrs.get('class') or '').split())


class Arbol(HTMLParser):
    """Árbol de elementos con la posición de cada uno en el texto original (ini:fin)."""

    def __init__(self, texto):
        super().__init__(convert_charrefs=True)
        self.texto = texto
        self.lineas = [0]
        for m in re.finditer('\n', texto):
            self.lineas.append(m.end())
        self.raiz = Nodo('#raiz', {}, 0, None)
        self.pila = [self.raiz]
        self.feed(texto)
        self.close()
        if len(self.pila) > 1:
            raise ValueError('elementos sin cerrar: ' + ', '.join(n.tag for n in self.pila[1:]))
        self.raiz.fin = len(texto)

    def _pos(self):
        linea, col = self.getpos()
        return self.lineas[linea - 1] + col

    def handle_starttag(self, tag, attrs):
        ini = self._pos()
        n = Nodo(tag, attrs, ini, self.pila[-1])
        self.pila[-1].hijos.append(n)
        if tag in VACIOS:
            n.fin = ini + len(self.get_starttag_text())
        else:
            self.pila.append(n)

    def handle_startendtag(self, tag, attrs):
        ini = self._pos()
        n = Nodo(tag, attrs, ini, self.pila[-1])
        n.fin = ini + len(self.get_starttag_text())
        self.pila[-1].hijos.append(n)

    def handle_endtag(self, tag):
        if tag in VACIOS:
            return
        if tag not in [n.tag for n in self.pila[1:]]:
            raise ValueError(f'</{tag}> sin abrir en la posición {self._pos()}')
        fin = self.texto.index('>', self._pos()) + 1
        while True:
            n = self.pila.pop()
            if n.tag == tag:
                n.fin = fin
                return
            raise ValueError(f'<{n.tag}> sin cerrar antes de </{tag}> en la posición {self._pos()}')

    def elementos(self, desde=None):
        """Descendientes de `desde` (o de todo el documento), en orden del documento."""
        pila = list(reversed((desde or self.raiz).hijos))
        while pila:
            n = pila.pop()
            yield n
            pila.extend(reversed(n.hijos))


# --- Selectores CSS (lo que usan las páginas) -------------------------------------------------------

COMPUESTO = re.compile(r'(?P<tag>[a-zA-Z][\w-]*|\*)?(?P<resto>(?:#[\w-]+|\.[\w-]+|\[[\w-]+(?:="[^"]*")?\])*)')
PARTE = re.compile(r'#(?P<id>[\w-]+)|\.(?P<clase>[\w-]+)|\[(?P<attr>[\w-]+)(?:="(?P<valor>[^"]*)")?\]')


def _compuesto(txt):
    m = COMPUESTO.fullmatch(txt)
    if not txt or not m:
        raise ValueError(f'selector no admitido: {txt!r}')
    cond = {'tag': None if m['tag'] in (None, '*') else m['tag'].lower(), 'id': None, 'clases': set(), 'attrs': []}
    for p in PARTE.finditer(m['resto']):
        if p['id']:
            cond['id'] = p['id']
        elif p['clase']:
            cond['clases'].add(p['clase'])
        else:
            cond['attrs'].append((p['attr'], p['valor']))  # valor None: basta con que exista el atributo
    return cond


def _cumple(n, c):
    if c['tag'] and n.tag != c['tag']:
        return False
    if c['id'] and n.attrs.get('id') != c['id']:
        return False
    if not c['clases'] <= n.clases:
        return False
    return all(a in n.attrs and (v is None or n.attrs[a] == v) for a, v in c['attrs'])


def _cadena(sel):
    """'main .split' -> [(None, main), (' ', .split)];  '#a > *' -> [(None, #a), ('>', *)].
    Los valores de atributo no pueden tener espacios."""
    out, comb = [], None
    for f in re.sub(r'\s*>\s*', ' > ', sel.strip()).split():
        if f == '>':
            comb = '>'
            continue
        out.append((comb if out else None, _compuesto(f)))
        comb = ' '
    if not out or comb == '>':
        raise ValueError(f'selector no admitido: {sel!r}')
    return out


def _coincide(n, cadena):
    comb, c = cadena[-1]
    if not _cumple(n, c):
        return False
    if len(cadena) == 1:
        return True
    resto = cadena[:-1]
    p = n.padre
    if comb == '>':
        return p is not None and p.tag != '#raiz' and _coincide(p, resto)
    while p is not None and p.tag != '#raiz':
        if _coincide(p, resto):
            return True
        p = p.padre
    return False


def buscar(arbol, sel, desde=None):
    cadenas = [_cadena(s.strip()) for s in sel.split(',')]
    return [n for n in arbol.elementos(desde) if any(_coincide(n, c) for c in cadenas)]


# --- Copiar -----------------------------------------------------------------------------------------

def _enlaces(texto, origen, destino, local):
    """Reescribe href y src relativos: del directorio de `origen` al de `destino` (rutas desde la raíz)."""
    dir_o, dir_d = posixpath.dirname(origen), posixpath.dirname(destino)

    def cambiar(m):
        v = m.group(3)
        if not v or re.match(r'^(#|[a-zA-Z][a-zA-Z0-9+.-]*:|/)', v):
            return m.group(0)
        ruta, _, hash_ = v.partition('#')
        ruta, _, query = ruta.partition('?')
        absoluta = posixpath.normpath(posixpath.join(dir_o, ruta)) if ruta else origen
        if local and LOCALES.match(absoluta):
            nuevo = absoluta
        else:
            nuevo = posixpath.relpath(absoluta, dir_d or '.')
        nuevo += ('?' + query if query else '') + ('#' + hash_ if hash_ else '')
        return m.group(1) + m.group(2) + nuevo + m.group(2)

    return re.sub(r'(\s(?:href|src)=)(["\'])(.*?)\2', cambiar, texto)


def _recortar(arbol, nodo, quitar):
    """Texto de `nodo` sin los descendientes que cumplen `quitar`."""
    texto, ini = arbol.texto, nodo.ini
    tramos = []
    if quitar:
        for q in buscar(arbol, quitar, nodo):
            if not any(a <= q.ini and q.fin <= b for a, b in tramos):
                tramos.append((q.ini, q.fin))
    out, pos = [], ini
    for a, b in sorted(tramos):
        out.append(texto[pos:a])
        pos = b
    out.append(texto[pos:nodo.fin])
    return ''.join(out)


def _notas(texto, notas):
    """Inserta cada <p data-para="X"> en el [data-panel="X"] de `texto`, antes de su hijo .note."""
    if not notas:
        return texto
    inserciones = []
    arbol = Arbol(texto)
    for para, html_nota in notas:
        panel = next((n for n in arbol.elementos() if n.attrs.get('data-panel') == para), None)
        if panel is None:
            raise ValueError(f'notas-pais: no hay panel {para!r}')
        nota = next((h for h in panel.hijos if 'note' in h.clases), None)
        if nota is None:
            raise ValueError(f'notas-pais: el panel {para!r} no tiene .note')
        linea = texto.rfind('\n', 0, nota.ini) + 1
        sangria = texto[linea:nota.ini] if texto[linea:nota.ini].strip() == '' else ''
        inserciones.append((nota.ini, html_nota + '\n' + sangria))
    for pos, s in sorted(inserciones, reverse=True):
        texto = texto[:pos] + s + texto[pos:]
    return texto


def generar(ruta, texto, leer):
    """Devuelve `texto` (la página `ruta`, relativa a la raíz) con cada INCLUIR regenerado.
    `leer(ruta_desde_la_raiz)` da el texto actual de otra página."""
    notas = []
    t = re.search(r'<template id="notas-pais">(.*?)</template>', texto, re.S)
    if t:
        notas = [(m.group(1), m.group(0)) for m in re.finditer(r'<p [^>]*data-para="([^"]+)"[^>]*>.*?</p>', t.group(1), re.S)]
    usadas = set()

    def uno(m):
        args = {k: a or b for k, a, b in ARG.findall(m['args'])}
        origen = posixpath.normpath(posixpath.join(posixpath.dirname(ruta), args['src']))
        fuente = Arbol(leer(origen))
        nodos = buscar(fuente, args['sel'])
        if not nodos:
            raise ValueError(f'{ruta}: {args["sel"]!r} no encuentra nada en {origen}')
        partes = [_enlaces(_recortar(fuente, n, args.get('quitar')), origen, ruta, 'local' in args) for n in nodos]
        inicio = texto.rfind('\n', 0, m.start()) + 1
        sangria = texto[inicio:m.start()] if not texto[inicio:m.start()].strip() else ''
        cuerpo = '\n'.join(sangria + x for x in partes)
        propias = [x for x in notas if any(n.attrs.get('data-panel') == x[0] for p in nodos for n in [p, *fuente.elementos(p)])]
        usadas.update(x[0] for x in propias)
        cuerpo = _notas(cuerpo, propias)
        return f'<!-- INCLUIR {m["args"]} -->\n{cuerpo}\n{sangria}<!-- /INCLUIR -->'

    nuevo = MARCA.sub(uno, texto)
    sobran = {p for p, _ in notas} - usadas
    if sobran:
        raise ValueError(f'{ruta}: notas-pais sin panel: {sorted(sobran)}')
    return nuevo
