(() => {
  'use strict';
  const panel = document.getElementById('practice');
  const buttons = [...panel.querySelectorAll('[data-attempt]')];
  const undo = document.getElementById('undoAttempt');
  const save = document.getElementById('saveSet');
  const reset = document.getElementById('resetSet');
  const status = document.getElementById('drillStatus');
  const slots = document.getElementById('attempts');
  const results = [];
  const limit = 10;
  const goal = 9;
  const names = buttons.map(button => button.dataset.attempt);
  const icons = ['✓', '1', '2', '×'];

  const notes = document.getElementById('scoreNotes');
  const sheet = document.getElementById('scoreSheet');

  // A set only lives in this tab. The user decides where to copy it.
  function render(message = '') {
    const clean = results.filter(result => result === 0).length;
    const full = results.length === limit;
    const empty = results.length === 0;
    document.getElementById('cleanCount').textContent = String(clean);
    slots.replaceChildren();
    for (let i = 0; i < limit; i++) {
      const item = document.createElement('li');
      const result = results[i];
      const label = 'Start ' + (i + 1) + '. ' + (names[result] || 'Waiting');
      item.title = label;
      item.setAttribute('aria-label', label);
      item.textContent = icons[result] || '·';
      if (result !== undefined) item.className = result === 0 ? 'clean' : 'miss';
      slots.append(item);
    }
    buttons.forEach(button => { button.disabled = full; });
    undo.disabled = save.disabled = reset.disabled = empty;
    toggleNotes(false);
    reset.textContent = 'Start over';
    const count = clean + ' clean in ' + results.length + ' starts. ';
    const next = full
      ? (clean >= goal ? 'Save this setup and try it in a match.' : 'Check the most common miss and repeat the drill.')
      : 'Next start ' + (results.length + 1) + ' of ' + limit + '.';
    status.textContent = message + (empty ? 'Start 1 of 10. Walk, pick up your target and take two shots.' : count + next);
    if (full) undo.focus({ preventScroll: true });
    if (empty && message) buttons[0].focus({ preventScroll: true });
  }
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      if (results.length === limit) return;
      results.push(index);
      render(names[index] + '. ');
    });
  });
  undo.addEventListener('click', () => {
    results.pop();
    render('Last start removed. ');
  });
  reset.addEventListener('blur', () => { reset.textContent = 'Start over'; });
  reset.addEventListener('click', () => {
    if (reset.textContent === 'Start over') {
      reset.textContent = 'Clear this set?';
      return;
    }
    results.length = 0;
    render('Set cleared. ');
  });
  function selectText() {
    sheet.focus();
    sheet.select();
  }
  function toggleNotes(open) {
    notes.hidden = !open;
    if (!open) sheet.value = '';
    save.setAttribute('aria-expanded', String(open));
    save.textContent = open ? 'Hide notes' : 'Show notes';
  }
  document.getElementById('selectScore').addEventListener('click', selectText);
  save.addEventListener('click', () => {
    toggleNotes(notes.hidden);
    if (notes.hidden) return;
    const lines = [
      'GunZ training · Two-shot drill',
      new Date().toLocaleString(),
      'Clean starts ' + results.filter(value => value === 0).length + ' of ' + results.length + ' attempted',
      ...results.map((result, index) => (index + 1) + '. ' + names[result]),
      '', 'Server and client', 'My saved profile and previous profile', 'Map, weapon and range',
      'DPI, sensitivity, vertical ratio, resolution, FOV, camera and crosshair',
      'Switch, travel, actuation and exceptions, RT mode, RT A and RT D',
      'Standing aim and shot placement after five minutes',
      'One change, what repeated and which setting I kept'
    ];
    sheet.value = lines.join('\n');
    selectText();
  });
  render();
  panel.hidden = false;
  document.getElementById('scoreLink').hidden = false;
})();
