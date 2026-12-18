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
  const bookmarks = [];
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
    closePanel();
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
    bannerLink.setAttribute('href', '#' + selected.id);
    const visible = depth > 0 || scrollY > Math.max(160, innerHeight * 0.35);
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
  const panelVisit = byId('termPanelVisit');
  const panelTitle = byId('termPanelTitle');
  const panelBody = byId('termPanelBody');
  const panelLabel = panel.querySelector('.term-panel-label');
  const glossaryLinkText = panelLink.textContent;
  // The lesson text stays readable even if the optional translations fail to load.
  const previews = {
    "previewLabel": "Lesson preview",
    "previewCue": "What I watch for",
    "previewClose": "Close preview",
    "visitPage": "Visit {lesson} →",
    "previewAim": [
      "Standing aim",
      "I stand still and track one player. I use both shotguns. After each shot, I tap reload and switch guns right away. That cuts the wait between shots.",
      "Can I stay on their chest through the swap, even when they turn?"
    ],
    "previewSlash": [
      "Slash shot",
      "I jump, dash with my sword out, slash, then switch to my gun and fire. I switch back to my sword for the next dash.",
      "If I roll when I try to dash back, I check whether my sword was out in time."
    ],
    "previewDash": [
      "Your first dash",
      "With my sword out, I tap left twice, then right twice. I keep the sensitivity I just saved.",
      "If I walk instead of dashing, I check whether the key released between taps."
    ],
    "previewLate": [
      "Late dash",
      "After the shot, I switch back to my sword and dash the other way just before I land.",
      "I watch my feet. Did I change direction in the air? The second dash can be hard to hear."
    ],
    "previewMoving": [
      "Aiming while moving",
      "I bring my crosshair back and aim at the same player. This time I keep doing slash shots for about five minutes.",
      "If I start missing, I stand still and try again. If I’m back on target, I check when the next dash starts."
    ],
    "previewMatch": [
      "Clan War and TDM",
      "My next test is to go from walking to two shots on target in a match. The other player sets the pace.",
      "If I miss on a ramp, I’ll try the same turn on flat ground before changing a setting."
    ],
    "previewInitial": [
      "Starting RT A",
      "I subtract the actuation point from the full key travel, then take off 0.10 mm. With 3.30 mm of travel and 1.50 mm actuation, I start at 1.70 mm.",
      "Can I double tap comfortably? I keep the longest second press I can repeat."
    ]
  };
  function setVisit(link, destination) {
    const section = destination.closest('.tracked-section');
    const name = navLinks[sections.indexOf(section)].querySelector('b').textContent;
    link.setAttribute('href', '#' + destination.id);
    link.lang = select.value;
    link.textContent = (words.visitPage || previews.visitPage).replace('{lesson}', name);
  }
  function openPanel(source) {
    if (source === trigger) return closePanel(true);
    closePanel();
    trigger = source;
    const { term, preview, visit } = source.dataset;
    const heading = doc.createElement('h3');
    panel.toggleAttribute('data-preview', !!preview);
    panelVisit.hidden = !visit;
    if (visit) setVisit(panelVisit, byId(visit));
    else panelVisit.removeAttribute('href');
    if (preview) {
      const [title, action, cue] = words[preview] || previews[preview];
      panel.lang = words[preview] ? select.value : 'en';
      panelLabel.textContent = words.previewLabel || previews.previewLabel;
      close.setAttribute('aria-label', words.previewClose || previews.previewClose);
      panelTitle.textContent = title;
      heading.textContent = words.previewCue || previews.previewCue;
      const first = doc.createElement('p');
      const last = doc.createElement('p');
      first.textContent = action;
      last.textContent = cue;
      panelBody.replaceChildren(first, heading, last);
      setVisit(panelLink, byId(source.hash.slice(1)));
    } else {
      const entry = byId('glossary-' + term);
      const [meaning, example] = entry.querySelectorAll('p');
      panel.lang = panelLink.lang = 'en';
      panelLabel.textContent = source.classList.contains('term-guide') ? 'Guide term' : 'Keyboard term';
      close.setAttribute('aria-label', 'Close definition');
      panelTitle.textContent = entry.querySelector('summary').textContent;
      heading.textContent = 'What it means';
      panelBody.replaceChildren(heading, meaning.cloneNode(true), example.cloneNode(true));
      panelLink.textContent = glossaryLinkText;
      panelLink.setAttribute('href', '#' + entry.id);
    }
    // Always start at the top, even after a longer note on a short screen.
    panel.scrollTop = 0;
    panel.inert = false;
    panel.classList.add('open');
    source.setAttribute('aria-expanded', 'true');
    close.focus({ preventScroll: true });
  }
  // The links retain their real destinations for a new tab or a page without scripts.
  const triggers = 'button[data-term], a[data-preview]';
  doc.querySelectorAll(triggers).forEach(source => {
    source.setAttribute('aria-controls', panel.id);
    source.setAttribute('aria-haspopup', 'dialog');
    source.setAttribute('aria-expanded', 'false');
  });
  close.addEventListener('click', () => closePanel(true));
  doc.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    closePanel(true);
    if (doc.body.classList.contains('nav-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });

  function arrive(target) {
    if (entries.includes(target)) {
      openOnly(target);
      target.querySelector('summary').focus({ preventScroll: true });
    } else {
      const heading = target.querySelector('h1,h2,h3') || target;
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    target.scrollIntoView({ block: 'start' });
    queuePageUpdate();
  }

  // Each jump remembers its own source, including the word behind a pop-up.
  // Positions and elements live only in this document. The browser holds a step number.
  let depth = 0;
  function showReturn() {
    show(returnButton, depth > 0);
    if (depth) show(banner, true);
    queuePageUpdate();
  }
  function visitLesson(source, target) {
    const inline = source.closest('main');
    const y = scrollY;
    const offset = inline ? source.getBoundingClientRect().top : null;
    const open = entries.find(entry => entry.open);
    bookmarks.length = depth;
    bookmarks.push({ source, y, offset, open, target });
    history.scrollRestoration = 'manual';
    history.pushState({ guideStep: ++depth }, '', '#' + target.id);
    showReturn();
    arrive(target);
  }
  function restorePlace({ source, y, offset, open }) {
    // An expanded definition can change the position of everything below it.
    openOnly(open);
    const focus = nav.contains(source) && narrow.matches ? menuButton : source;
    const top = offset === null ? y : scrollY + source.getBoundingClientRect().top - offset;
    window.scrollTo({ top, behavior: 'instant' });
    updatePage();
    if (!focus.closest('[inert]')) focus.focus({ preventScroll: true });
    if (offset !== null) {
      const box = source.getBoundingClientRect();
      const pinned = banner.classList.contains('show') ? banner : doc.querySelector('.site-header');
      if (box.bottom <= pinned.getBoundingClientRect().bottom || box.top >= innerHeight) {
        source.scrollIntoView({ block: 'center', behavior: 'instant' });
      }
    }
  }
  doc.addEventListener('click', event => {
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const source = event.target.closest(triggers);
    if (source) {
      event.preventDefault();
      openPanel(source);
      return;
    }
    const link = event.target.closest('a[href^="#"]');
    const target = link && byId(link.hash.slice(1));
    const origin = panel.contains(link) ? trigger : link;
    if (!panel.contains(event.target) || link) closePanel();
    if (narrow.matches && event.target !== menuButton && !nav.contains(event.target)) setMenu(false);
    // Keep the accessibility shortcut and modified clicks native.
    if (!target || !origin || link.classList.contains('skip-link')) return;
    event.preventDefault();
    visitLesson(origin, target);
  });
  returnButton.addEventListener('click', () => {
    if (depth) history.back();
  });
  addEventListener('popstate', event => {
    closePanel();
    const step = event.state?.guideStep || 0;
    const prior = depth;
    depth = step <= bookmarks.length ? step : 0;
    showReturn();
    if (depth < prior) restorePlace(bookmarks[depth]);
    else if (depth > prior) arrive(bookmarks[depth - 1].target);
  });
  const followHash = () => {
    const entry = byId(location.hash.slice(1));
    if (entries.includes(entry) && !entry.open) arrive(entry);
  };
  addEventListener('hashchange', followHash);
  if (preference('gil-theme') === 'light') root.dataset.theme = 'light';
  setLanguage(preference('gil-language'));
  setMenu(false);
  followHash();
  updatePage();
})();
