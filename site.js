(() => {
  'use strict';
  const doc = document;
  const root = doc.documentElement;
  const byId = id => doc.getElementById(id);
  const select = byId('languageSelect');
  const themeButton = byId('themeToggle');
  const menuButton = byId('menuToggle');
  const nav = byId('guideNav');
  // The recovery page needs the saved theme without initializing the lessons.
  if (!nav && doc.querySelector('.simple-page-shell')) {
    if (preference('gil-theme') === 'light') root.dataset.theme = 'light';
    return;
  }
  const narrow = matchMedia('(max-width:900px)');
  // Keep region names available to assistive technology in the compact header.
  const compact = matchMedia('(max-width:560px)');
  const languages = [...select.options].map(option => [option, option.text]);
  function sizeLanguageNames() {
    for (const [option, name] of languages) {
      option.setAttribute('aria-label', name);
      option.text = compact.matches && option.value.includes('-') && option.value !== 'zh-CN'
        ? option.value.toUpperCase() : name;
    }
    select.title = languages[select.selectedIndex][1];
  }
  compact.addEventListener('change', sizeLanguageNames);
  const sections = [...doc.querySelectorAll('.tracked-section')];
  const navLinks = [...nav.querySelectorAll('a')];
  const banner = byId('sectionBanner');
  const bannerLink = banner.querySelector('a');
  const backToTop = byId('backToTop');
  const returnButton = byId('returnToReading');
  const progress = byId('progressFill');
  const originals = new Map([...doc.querySelectorAll('[data-i18n]')].map(node => [node, node.textContent]));
  let words = {};
  let scrollFrame = 0;

  // Preferences are optional. The guide still works when storage is blocked.
  function preference(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch {
      return null;
    }
  }
  function updateThemeLabel() {
    const light = root.dataset.theme === 'light';
    themeButton.textContent = light ? words.dark || 'Dark' : words.light || 'Light';
    themeButton.lang = select.value;
  }
  function setLanguage(value) {
    select.value = [...select.options].some(option => option.value === value) ? value : 'en';
    sizeLanguageNames();
    const locale = select.value.startsWith('es') ? 'es' : select.value;
    words = window.GIL_TRANSLATIONS?.[locale] || {};
    // Detailed lessons remain English. Mark only translated text with the chosen language.
    for (const [node, original] of originals) {
      const translation = words[node.dataset.i18n];
      node.textContent = translation || original;
      if (translation) node.lang = select.value;
      else node.removeAttribute('lang');
    }
    menuButton.setAttribute('aria-label', words.guideContents || 'Guide contents');
    menuButton.lang = select.value;
    nav.setAttribute('aria-label', menuButton.getAttribute('aria-label'));
    updateThemeLabel();
    queuePageUpdate();
  }
  select.addEventListener('change', () => {
    setLanguage(select.value);
    preference('gil-language', select.value);
  });
  themeButton.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    preference('gil-theme', root.dataset.theme);
    updateThemeLabel();
  });

  function show(node, visible) {
    node.inert = !visible;
    node.classList.toggle('show', visible);
  }
  function setMenu(open) {
    doc.body.classList.toggle('nav-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    nav.inert = narrow.matches && !open;
    if (open) navLinks[0].focus({ preventScroll: true });
  }
  menuButton.addEventListener('click', () => setMenu(!doc.body.classList.contains('nav-open')));
  narrow.addEventListener('change', () => setMenu(false));
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !narrow.matches) return;
    setMenu(false);
    const target = byId(link.hash.slice(1));
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  });
  doc.addEventListener('focusin', event => {
    if (narrow.matches && !nav.contains(event.target) && event.target !== menuButton) setMenu(false);
  });

  function selectCurrentSection() {
    const readingLine = Math.max(145, innerHeight * 0.28);
    let selected = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= readingLine) selected = section;
      else break;
    }
    if (scrollY + innerHeight >= root.scrollHeight - 4) selected = sections.at(-1);
    const index = sections.indexOf(selected);
    navLinks.forEach((link, i) => {
      link.classList.toggle('active', i === index);
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const page = (words.page || 'Page') + ' ' + selected.dataset.page;
    byId('pageIndicator').textContent = page + ' / ' + sections.length;
    byId('bannerPage').textContent = page;
    byId('bannerTitle').textContent = navLinks[index].querySelector('b').textContent;
    banner.lang = byId('pageIndicator').lang = select.value;
    bannerLink.hash = selected.id;
    const visible = scrollY > Math.max(160, innerHeight * 0.35);
    show(banner, visible);
    doc.body.classList.toggle('section-banner-visible', visible);
    doc.body.classList.toggle('scroll-blur-active', scrollY > 24);
  }

  function updatePage() {
    scrollFrame = 0;
    const maximum = doc.documentElement.scrollHeight - innerHeight;
    const ratio = maximum > 0 ? Math.min(1, Math.max(0, scrollY / maximum)) : 0;
    if (progress) progress.style.width = `${ratio * 100}%`;
    show(backToTop, scrollY > 600);
    selectCurrentSection();
    updateCardShuffle();
  }

  function queuePageUpdate() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updatePage);
  }

  const stackedCards = [...doc.querySelectorAll('.stack-card')];
  function updateCardShuffle() {
    if (!stackedCards.length || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stackedCards.forEach(card => {
        card.style.removeProperty('--card-exit-blur');
        card.style.removeProperty('--card-exit-opacity');
      });
      return;
    }
    const headerOffset = 114;
    const exitRange = 110;
    stackedCards.forEach(card => {
      const cardBottom = card.getBoundingClientRect().bottom;
      const amount = Math.min(1, Math.max(0, (headerOffset + exitRange - cardBottom) / exitRange));
      card.style.setProperty('--card-exit-blur', `${(amount * 8).toFixed(2)}px`);
      card.style.setProperty('--card-exit-opacity', String(1 - amount * .72));
    });
  }

  addEventListener('scroll', queuePageUpdate, { passive: true });
  addEventListener('resize', queuePageUpdate);
  // Use the full glossary as the single source for the short definitions.
  const entries = [...doc.querySelectorAll('.glossary-group details')];
  const panel = byId('termPanel');
  const panelLink = byId('termPanelLink');
  const close = byId('termPanelClose');
  let trigger;
  let reading;
  function closePanel(restore = false) {
    if (!trigger) return;
    const button = trigger;
    trigger = null;
    button.setAttribute('aria-expanded', 'false');
    panel.classList.remove('open');
    panel.inert = true;
    if (restore) button.focus({ preventScroll: true });
  }
  function openOnly(entry) {
    for (const item of entries) item.open = item === entry;
  }
  entries.forEach(entry => entry.addEventListener('toggle', () => {
    if (entry.open) openOnly(entry);
  }));
  doc.querySelectorAll('button[data-term]').forEach(button => {
    button.setAttribute('aria-controls', panel.id);
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
      if (button === trigger) return closePanel(true);
      closePanel();
      trigger = button;
      const entry = byId('glossary-' + button.dataset.term);
      const [meaning, example] = entry.querySelectorAll('p');
      byId('termPanelTitle').textContent = entry.querySelector('summary').textContent;
      panel.querySelector('.term-panel-label').textContent = button.closest('#troubleshoot') && button.classList.contains('term-guide') ? 'Guide term' : 'Keyboard term';
      const heading = doc.createElement('h3');
      heading.textContent = 'What it means';
      byId('termPanelBody').replaceChildren(heading, meaning.cloneNode(true), example.cloneNode(true));
      panelLink.hash = entry.id;
      // A short screen may have scrolled the last definition down to its link.
      panel.scrollTop = 0;
      panel.inert = false;
      panel.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      close.focus({ preventScroll: true });
    });
  });
  close.addEventListener('click', () => closePanel(true));
  doc.addEventListener('click', event => {
    if (!panel.contains(event.target) && !event.target.closest('[data-term]')) closePanel();
    if (!nav.contains(event.target) && event.target !== menuButton && narrow.matches) setMenu(false);
  });
  doc.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    closePanel(true);
    if (doc.body.classList.contains('nav-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });
  function revealEntry(entry) {
    if (!entries.includes(entry)) return;
    openOnly(entry);
    entry.querySelector('summary').focus({ preventScroll: true });
    entry.scrollIntoView({ block: 'start' });
  }
  // A return bookmark exists only for this tab and can never navigate off site.
  panelLink.addEventListener('click', event => {
    event.preventDefault();
    reading = { button: trigger, y: scrollY, hash: location.hash };
    closePanel();
    show(returnButton, true);
    location.hash = panelLink.hash;
    revealEntry(byId(panelLink.hash.slice(1)));
  });
  returnButton.addEventListener('click', () => {
    if (!reading) return;
    show(returnButton, false);
    const { button, y, hash } = reading;
    reading = null;
    history.replaceState(null, '', location.pathname + location.search + hash);
    button.focus({ preventScroll: true });
    window.scrollTo({ top: y, behavior: 'instant' });
  });
  const followHash = () => revealEntry(byId(location.hash.slice(1)));
  addEventListener('hashchange', followHash);
  if (preference('gil-theme') === 'light') root.dataset.theme = 'light';
  setLanguage(preference('gil-language'));
  setMenu(false);
  followHash();
  updatePage();
})();
