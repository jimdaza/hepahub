// Páginas por país: inserta partes de otra página del sitio (calculadoras, guías internacionales, webinars)
// para no copiar contenido. Si algo cambia en la página original, cambia también aquí.
//   <div data-incluir="../guias.html" data-sel='[data-panel="masld"] .group' data-sin="Colombia">enlace de respaldo</div>
//   data-sin: omite los grupos cuyo título (h3) sea ese texto (varios, separados por |).
//   data-quitar: selector de lo que se quita de lo insertado (p. ej. ".src.co", las fuentes colombianas).
//   data-local: los enlaces a guias, calculadoras, medicamentos, educación, acerca y aviso legal de la raíz llevan a la página del país.
//   data-reemplazar: lo insertado reemplaza al contenedor (para rutas y otros elementos de una grilla).
//   <template id="notas-pais"><p data-para="fib-4">…</p></template>: notas que se agregan al panel indicado.
//   <body data-despues="../tabs.js ../calculadoras.js">: scripts que se cargan cuando el contenido ya está.
(function () {
  var cache = {};
  function doc(url) {
    return cache[url] || (cache[url] = fetch(url).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (t) { return new DOMParser().parseFromString(t, 'text/html'); }));
  }
  function absolutos(node, base) {
    [node].concat([].slice.call(node.querySelectorAll('[href],[src]'))).forEach(function (el) {
      ['href', 'src'].forEach(function (a) {
        var v = el.getAttribute && el.getAttribute(a);
        if (!v || /^(#|[a-z][a-z0-9+.-]*:)/i.test(v)) return;
        el.setAttribute(a, new URL(v, base).href);
      });
    });
  }
  var slots = [].slice.call(document.querySelectorAll('[data-incluir]'));
  Promise.all(slots.map(function (slot) {
    var url = slot.getAttribute('data-incluir'), base = new URL(url, location.href);
    var sin = (slot.getAttribute('data-sin') || '').split('|').filter(Boolean);
    return doc(url).then(function (d) {
      var nodes = [].slice.call(d.querySelectorAll(slot.getAttribute('data-sel'))).filter(function (n) {
        var h = n.querySelector('h3');
        return !(h && sin.indexOf(h.textContent.trim()) >= 0);
      });
      if (!nodes.length) return;
      var frag = document.createDocumentFragment();
      var quitar = slot.getAttribute('data-quitar'), local = slot.hasAttribute('data-local');
      nodes.forEach(function (n) {
        var c = document.importNode(n, true);
        if (quitar) [].slice.call(c.querySelectorAll(quitar)).forEach(function (x) { x.remove(); });
        absolutos(c, base);
        if (local) [].slice.call(c.querySelectorAll('a[href]')).forEach(function (a) {
          var u = new URL(a.href);
          if (u.origin === location.origin && /^\/(guias|calculadoras|medicamentos|educacion|acerca|aviso-legal)\.html$/.test(u.pathname)) a.setAttribute('href', u.pathname.slice(1) + u.hash);
        });
        frag.appendChild(c);
      });
      if (slot.hasAttribute('data-reemplazar')) { slot.replaceWith(frag); return; }
      slot.textContent = '';
      slot.appendChild(frag);
    }).catch(function () { /* queda el enlace de respaldo del propio slot */ });
  })).then(function () {
    var tpl = document.getElementById('notas-pais');
    if (tpl) [].slice.call(tpl.content.children).forEach(function (n) {
      var panel = document.querySelector('[data-panel="' + n.getAttribute('data-para') + '"]');
      if (panel) panel.insertBefore(n.cloneNode(true), panel.querySelector('.note'));
    });
    var srcs = (document.body.getAttribute('data-despues') || '').split(/\s+/).filter(Boolean);
    return srcs.reduce(function (p, src) {
      return p.then(function () {
        return new Promise(function (ok) {
          var s = document.createElement('script'); s.src = src; s.onload = s.onerror = ok; document.body.appendChild(s);
        });
      });
    }, Promise.resolve());
  });
})();
