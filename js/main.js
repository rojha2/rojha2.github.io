(() => {
  const menu = document.getElementById('menu-toggle');
  const nav = document.getElementById('navigation');
  const mobile = window.matchMedia('(max-width: 768px)');
  document.documentElement.classList.add('js');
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
