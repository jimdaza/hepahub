// Muestra un panel a la vez (guías y calculadoras). Sin JavaScript se ven todos.
// Los paneles se identifican con data-panel (no con id) para que #enlace no haga saltar la página.
// Un panel puede tener subpestañas (data-subtab / data-sub), como «Hepatitis virales»: B, C y D.
// Un enlace a una subpestaña (p. ej. guias.html#hepatitis-b) abre su panel y la muestra.
// Al abrir el panel sin subpestaña se muestra la marcada con data-principal (o la primera).
{
  const tabs = [...document.querySelectorAll('[data-tab]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  const subtabs = [...document.querySelectorAll('[data-subtab]')];
  const subs = [...document.querySelectorAll('[data-sub]')];
  subs.forEach((s) => { const p = s.closest('[data-panel]'); if (p) p.classList.add('has-subs'); });
  const showSub = (panel, id) => {
    const own = subs.filter((s) => panel.contains(s));
    if (!own.length) return;
    if (!own.some((s) => s.dataset.sub === id)) id = (own.find((s) => s.hasAttribute('data-principal')) || own[0]).dataset.sub;
    own.forEach((s) => { s.hidden = s.dataset.sub !== id; });
    subtabs.filter((t) => panel.contains(t)).forEach((t) => t.setAttribute('aria-selected', t.dataset.subtab === id));
  };
  const show = (id) => {
    const sub = subs.find((s) => s.dataset.sub === id);
    let pid = sub ? sub.closest('[data-panel]').dataset.panel : id;
    if (!panels.some((p) => p.dataset.panel === pid)) pid = panels[0].dataset.panel;
    panels.forEach((p) => { p.hidden = p.dataset.panel !== pid; });
    tabs.forEach((t) => t.setAttribute('aria-selected', t.dataset.tab === pid));
    const on = tabs.find((t) => t.dataset.tab === pid);
    const row = on && on.parentElement;
    if (row && row.scrollWidth > row.clientWidth) row.scrollLeft = on.offsetLeft - row.offsetLeft - 56;
    showSub(panels.find((p) => p.dataset.panel === pid), sub ? id : null);
  };
  tabs.forEach((t) => t.addEventListener('click', (e) => {
    e.preventDefault();
    history.replaceState(null, '', '#' + t.dataset.tab);
    show(t.dataset.tab);
  }));
  subtabs.forEach((t) => t.addEventListener('click', (e) => {
    e.preventDefault();
    history.replaceState(null, '', '#' + t.dataset.subtab);
    showSub(t.closest('[data-panel]'), t.dataset.subtab);
  }));
  addEventListener('hashchange', () => show(location.hash.slice(1)));
  if (panels.length) show(location.hash.slice(1));
  // Desvanece el borde de una fila de pestañas que sigue a la izquierda o a la derecha.
  const rows = [...new Set(tabs.map((t) => t.parentElement))];
  const edge = (r) => {
    const max = r.scrollWidth - r.clientWidth;
    r.classList.toggle('fade-l', max > 2 && r.scrollLeft > 4);
    r.classList.toggle('fade-r', max > 2 && r.scrollLeft < max - 4);
  };
  rows.forEach((r) => { r.addEventListener('scroll', () => edge(r), { passive: true }); edge(r); });
  addEventListener('resize', () => rows.forEach(edge));
}
