// Page change slide: moving to a tab further right (Home, Work, About, Contact) slides the old page out
// to the left and the new one in from the right; moving left does the reverse. The header stays put.
// Browsers without cross-page view transitions (Firefox) just switch pages.
(() => {
  const ORDER = ['index', 'portfolio', 'aboutme', 'contact'];
  const idx = url => ORDER.indexOf((new URL(url, location.href).pathname.split('/').pop().replace(/\.html$/, '') || 'index'));
  addEventListener('pageswap', () => sessionStorage.setItem('jd-from', idx(location.href)));
  addEventListener('pagereveal', e => {
    const from = +sessionStorage.getItem('jd-from'), to = idx(location.href);
    sessionStorage.removeItem('jd-from');
    if (!e.viewTransition || from < 0 || to < 0 || from === to || isNaN(from)) return;
    const c = to > from ? 'slide-next' : 'slide-prev';
    document.documentElement.classList.add(c);
    e.viewTransition.finished.finally(() => document.documentElement.classList.remove(c));
  });
})();
