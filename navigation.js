(() => {
  const pages = ['index.html','about.html','prompts.html','gacha.html','works.html','log.html','links.html','about.html'];
  const current = location.pathname.split('/').pop() || 'index.html';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let direction = 1;
  try {
    const transition = JSON.parse(sessionStorage.getItem('melto-slide') || 'null');
    sessionStorage.removeItem('melto-slide');
    if (transition && transition.page === current && Date.now() - transition.time < 5000) direction = transition.direction;
  } catch {}
  if (!reduced) {
    document.documentElement.style.setProperty('--slide-from', direction > 0 ? '36px' : '-36px');
    document.documentElement.classList.add('slide-enter');
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || url.hash || url.search || url.pathname.slice(0,url.pathname.lastIndexOf('/')) !== location.pathname.slice(0,location.pathname.lastIndexOf('/'))) return;
    const target = url.pathname.split('/').pop() || 'index.html';
    const from = pages.indexOf(current), to = pages.indexOf(target);
    if (from < 0 || to < 0 || from === to || reduced) return;
    event.preventDefault();
    const dir = to > from ? 1 : -1;
    try { sessionStorage.setItem('melto-slide', JSON.stringify({page:target,direction:dir,time:Date.now()})); } catch {}
    document.documentElement.classList.remove('slide-enter');
    document.documentElement.style.setProperty('--slide-to', dir > 0 ? '-24px' : '24px');
    document.documentElement.classList.add('slide-exit');
    setTimeout(() => { location.href = url.href; }, 160);
  });
})();
