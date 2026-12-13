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
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: 'start' });
    });
    t.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (d) show((i + d + tabs.length) % tabs.length, true);
    });
  });

  const fromHash = panels.findIndex((p) => '#' + p.id === location.hash);
  show(fromHash >= 0 ? fromHash : 0);
  if (fromHash >= 0) requestAnimationFrame(() => root.scrollIntoView({ block: 'start' }));
});
