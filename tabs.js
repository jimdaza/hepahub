// Muestra un panel a la vez (guías y calculadoras). Sin JavaScript se ven todos.
// Los paneles se identifican con data-panel (no con id) para que #enlace no haga saltar la página.
{
  const tabs = [...document.querySelectorAll('[data-tab]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  const show = (id) => {
    if (!panels.some((p) => p.dataset.panel === id)) id = panels[0].dataset.panel;
    panels.forEach((p) => { p.hidden = p.dataset.panel !== id; });
    tabs.forEach((t) => t.setAttribute('aria-selected', t.dataset.tab === id));
    const on = tabs.find((t) => t.dataset.tab === id);
    const row = on && on.parentElement;
    if (row && row.scrollWidth > row.clientWidth) row.scrollLeft = on.offsetLeft - row.offsetLeft - 20;
  };
  tabs.forEach((t) => t.addEventListener('click', (e) => {
    e.preventDefault();
    history.replaceState(null, '', '#' + t.dataset.tab);
    show(t.dataset.tab);
  }));
  addEventListener('hashchange', () => show(location.hash.slice(1)));
  show(location.hash.slice(1));
}
