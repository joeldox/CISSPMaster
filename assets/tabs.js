// Accessible tabs. Without JavaScript every panel stays visible, so all content is readable and indexable.
document.querySelectorAll('.tabs').forEach((root) => {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  root.classList.add('js');

  const show = (i, focus) => {
    tabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      panels[k].hidden = !on;
    });
    if (focus) tabs[i].focus();
  };

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      show(i);
      history.replaceState(null, '', '#' + panels[i].id);
      // If the reader is already scrolled past the top of the tabs, bring the new panel's start into view.
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
    t.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) show((i + d + tabs.length) % tabs.length, true);
    });
  });

  // A hash can name a panel (#practice) or something inside one (#sources). Open the right panel and scroll to it.
  const openFromHash = (initial) => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) { if (initial) show(0); return; }
    const target = document.getElementById(id);
    const k = panels.findIndex((p) => p === target || (target && p.contains(target)));
    if (k < 0) { if (initial) show(0); return; }
    show(k);
    requestAnimationFrame(() => (target === panels[k] ? root : target).scrollIntoView({ block: 'start', behavior: 'instant' }));
  };
  openFromHash(true);
  window.addEventListener('hashchange', () => openFromHash(false));
});
