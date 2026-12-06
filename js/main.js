(() => {
  const root = document.documentElement;
  const theme = document.getElementById('theme-toggle');
  const menu = document.getElementById('menu-toggle');
  const nav = document.getElementById('navigation');
  const dark = window.matchMedia('(prefers-color-scheme: dark)');
  const mobile = window.matchMedia('(max-width: 850px)');
  root.classList.add('js');
  const effectiveTheme = () => root.dataset.theme || (dark.matches ? 'dark' : 'light');
  function updateTheme() {
    const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    theme.textContent = next === 'light' ? 'Light' : 'Dark';
    theme.setAttribute('aria-label', `Switch to ${next} theme`);
  }
  theme.hidden = false;
  updateTheme();
  theme.addEventListener('click', () => {
    root.dataset.theme = effectiveTheme() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('rojina-theme', root.dataset.theme); } catch (_) {}
    updateTheme();
  });
  dark.addEventListener('change', updateTheme);
  function setMenu(open, restoreFocus = false) {
    nav.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
    if (restoreFocus) menu.focus();
  }
  menu.hidden = false;
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a') && mobile.matches) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') setMenu(false, true); });
  mobile.addEventListener('change', () => setMenu(false));
})();
