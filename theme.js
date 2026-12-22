(() => {
  const root = document.documentElement;
  const button = document.getElementById('themeToggle');
  const meta = document.querySelector('meta[name="theme-color"]');
  const apply = theme => {
    root.dataset.theme = theme;
    if (meta) meta.content = theme === 'dark' ? '#110d12' : '#fff8fc';
    if (button) {
      button.textContent = theme === 'dark' ? '☀' : '☾';
      button.setAttribute('aria-label', theme === 'dark' ? 'ライトテーマに切り替え' : 'ダークテーマに切り替え');
      button.setAttribute('aria-pressed', String(theme === 'light'));
    }
  };
  let saved = null;
  try { saved = localStorage.getItem('melto-theme'); } catch {}
  apply(saved === 'light' ? 'light' : 'dark');
  if (button) button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('melto-theme', next); } catch {}
    apply(next);
  });
})();
