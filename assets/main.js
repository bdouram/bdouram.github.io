(function () {
  const root = document.documentElement;

  // Theme toggle
  const themeBtn = document.querySelector('.theme-toggle');
  const prefersDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;
  const current = () => root.dataset.theme || (prefersDark() ? 'dark' : 'light');
  themeBtn && themeBtn.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // Mobile menu
  const menuBtn = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (menuBtn && nav) {
    const set = open => {
      nav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    menuBtn.addEventListener('click', () => set(!nav.classList.contains('is-open')));
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }

  // Year
  document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });

  // ---------- Language switcher ----------
  const base = (document.currentScript && document.currentScript.src || '').replace(/main\.js(\?.*)?$/, '');
  const HTML_LANG = { en: 'en-GB', pt: 'pt-BR', es: 'es', ca: 'ca', it: 'it' };
  const units = [...document.querySelectorAll('[data-i18n]')];
  const original = new Map(units.map(el => [el, el.innerHTML]));
  const ariaUnits = [...document.querySelectorAll('[data-i18n-aria]')];
  const ariaOriginal = new Map(ariaUnits.map(el => [el, el.getAttribute('aria-label')]));
  const flags = [...document.querySelectorAll('.flag[data-lang]')];
  const load = lang => new Promise((res, rej) => {
    if (lang === 'en' || (window.I18N && window.I18N[lang])) return res();
    const pre = document.getElementById('i18n-preload');
    if (pre && pre.src.indexOf('/' + lang + '.js') !== -1) {
      pre.addEventListener('load', () => res(), { once: true });
      pre.addEventListener('error', () => rej(), { once: true });
      return;
    }
    const s = document.createElement('script');
    s.src = base + 'i18n/' + lang + '.js';
    s.onload = res; s.onerror = rej;
    document.head.appendChild(s);
  });
  const apply = lang => {
    const dict = lang === 'en' ? {} : (window.I18N && window.I18N[lang]) || {};
    units.forEach(el => {
      const k = el.dataset.i18n;
      const html = Object.prototype.hasOwnProperty.call(dict, k) ? dict[k] : original.get(el);
      if (el.tagName === 'TITLE') document.title = html; else el.innerHTML = html;
      el.classList.toggle('is-empty', html === '');
    });
    ariaUnits.forEach(el => {
      const k = el.dataset.i18nAria;
      el.setAttribute('aria-label', Object.prototype.hasOwnProperty.call(dict, k) ? dict[k] : ariaOriginal.get(el));
    });
    document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });
    root.lang = HTML_LANG[lang] || 'en-GB';
    flags.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    root.classList.remove('i18n-pending');
  };
  const setLang = lang => {
    if (!HTML_LANG[lang]) lang = 'en';
    load(lang).then(() => apply(lang)).catch(() => apply('en'));
    try { localStorage.setItem('lang', lang); } catch (e) {}
  };
  flags.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  let saved = 'en';
  try { saved = localStorage.getItem('lang') || 'en'; } catch (e) {}
  setLang(saved);

  // Education cards and highlights open the matching research section
  document.querySelectorAll('[data-href]').forEach(el => {
    el.setAttribute('role', 'link');
    el.tabIndex = 0;
    const go = () => { window.location.href = el.dataset.href; };
    el.addEventListener('click', e => {
      if (e.target.closest('a, button') || String(window.getSelection())) return;
      go();
    });
    el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === el) go(); });
  });

  // Highlight the nav item for the section in view (home page only)
  const links = nav ? [...nav.querySelectorAll('a[data-section]')] : [];
  if (links.length && 'IntersectionObserver' in window) {
    const byId = new Map(links.map(a => [a.dataset.section, a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.classList.remove('is-active'));
        const a = byId.get(en.target.id);
        a && a.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    byId.forEach((_, id) => { const s = document.getElementById(id); s && io.observe(s); });
  }
})();
