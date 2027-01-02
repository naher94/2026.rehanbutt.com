// The debug panel, with ?debug in the address. Local builds only (see _includes/foot.html).
// Each tool adds its own segment with debugPanel.add():
//   id, title
//   controls: a list of
//     { type: 'range', label, min, max, step, get, set, unit }
//     { type: 'color', label, get, set }
//     { type: 'choice', options: { value: label }, get, set }, with an optional label,
//       preview(value), which returns a small picture for that option's button,
//       and when(), to only show it while that's true
//     Any of them can have help, a line that says what it does
//   actions: { label: function }. Give the function a text() if its label changes
//   reset: puts the original values back
//   copy: returns the text for "Copy settings"
(function () {
  const STORE = 'debug-panel';
  const state = Object.assign({ open: true, segment: '' }, JSON.parse(sessionStorage.getItem(STORE)));

  const style = document.createElement('style');
  style.textContent = `
    #debug { position: fixed; right: 12px; bottom: 12px; z-index: 1000; box-sizing: border-box; width: 300px; max-width: calc(100vw - 24px);
      max-height: calc(100vh - 24px); overflow: auto; border-radius: 12px; background: #fff; color: #222; color-scheme: light;
      font: 13px/1.3 system-ui, sans-serif; box-shadow: 0 8px 30px #0008; scrollbar-width: thin; }
    #debug:not([open]) { width: auto; }
    #debug summary { padding: 10px 14px; font-weight: 600; cursor: pointer; }
    #debug summary:hover { background: #f4f4f4; }
    #debug > summary { position: sticky; top: 0; z-index: 1; display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 14px; background: #222; color: #fff; font-size: 16px; font-weight: 700; list-style: none; }
    #debug > summary::-webkit-details-marker { display: none; }
    #debug > summary:hover { background: #3a3a3a; }
    #debug > summary::after { content: ''; width: 7px; height: 7px; margin-top: 4px; border: solid; border-width: 2px 0 0 2px; rotate: 45deg; }
    #debug[open] > summary::after { margin-top: -4px; rotate: 225deg; }
    #debug details { border-top: 1px solid #e6e6e6; }
    #debug .controls { display: grid; gap: 14px; padding: 4px 14px 14px; }
    #debug label { display: grid; grid-template-columns: 1fr auto; gap: 0 8px; margin: 0; color: inherit; font: inherit; font-weight: 600; }
    #debug output { font-weight: 400; font-variant-numeric: tabular-nums; }
    #debug small { display: block; grid-column: 1 / -1; margin-top: 2px; color: #5c5c5c; font: inherit; font-size: 12px; font-weight: 400; }
    #debug .heading { margin: 0 0 -8px; color: inherit; font: inherit; font-weight: 600; }
    #debug input[type=range] { grid-column: 1 / -1; width: 100%; margin: 4px 0 0; accent-color: #c93a26; }
    #debug input[type=color] { width: 40px; height: 24px; padding: 0; border: 1px solid #bbb; border-radius: 6px; background: none; }
    #debug .buttons { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; }
    #debug button { flex: 1 1 40%; margin: 0; padding: 8px; border: 1px solid #bbb; border-radius: 8px; background: #f4f4f4; color: #222; font: inherit; cursor: pointer; }
    #debug button:hover { background: #e9e9e9; }
    #debug .choices { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px 6px; }
    #debug .choices.thirds { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    #debug .choices button { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 5px 6px; border-color: #0000; }
    #debug .choices.previews button { justify-content: flex-start; background: none; text-align: left; }
    #debug .choices.previews button:hover { background: #f1f1f1; }
    #debug .choices button[aria-pressed=true] { background: #222; color: #fff; }
    #debug[data-side=left] { right: auto; left: 12px; }
    /* What usually sits at the bottom left swaps over */
    body:has(#debug[data-side=left]) .collect-buttons { right: 12px; left: auto; justify-content: flex-end; }
    @media (min-width: 768px) { body:has(#debug[data-side=left]) #timeline { right: 12px; left: auto; } }
    #debug .more { flex: none; display: grid; place-items: center; width: 28px; height: 24px; margin: -4px 0 -4px auto; padding: 0; border: 0; border-radius: 6px; background: none; color: inherit; }
    #debug .more:hover, #debug:has(.menu:popover-open) .more { background: #fff3; }
    #debug:not([open]) .more { display: none; }
    #debug .menu, #debug .menu button { box-sizing: border-box; }
    #debug .menu { inset: auto; width: 170px; margin: 0; padding: 6px; border: 0; border-radius: 10px; background: #fff; color: #222; box-shadow: 0 4px 20px #0006; font: 13px/1.3 system-ui, sans-serif; }
    #debug .menu p { margin: 4px 8px 6px; color: #5c5c5c; font: inherit; font-size: 12px; }
    #debug .menu button { display: flex; align-items: center; gap: 10px; width: 100%; padding: 7px 8px; border: 0; border-radius: 6px; background: none; text-align: left; }
    #debug .menu button:hover { background: #f1f1f1; }
    #debug .menu button[aria-pressed=true]::after { content: '✓'; margin-left: auto; font-weight: 700; }
    #debug :is(button, summary, input):focus-visible { outline: 2px solid #1a73e8; outline-offset: 1px; }
    #debug summary:focus-visible { outline-offset: -2px; border-radius: 12px; }
    #debug .more:focus-visible { outline-color: #fff; }
    #debug > summary:focus-visible { outline-color: #fff; outline-offset: -4px; }`;
  document.head.append(style);

  function make(tag, props, ...children) {
    const element = Object.assign(document.createElement(tag), props);
    element.append(...children);
    return element;
  }

  const panel = make('details', { id: 'debug', open: state.open }, make('summary', { textContent: 'Debug' }));
  document.body.append(panel);

  // The menu in the header picks which corner the panel sits in. The browser opens and closes it
  const SIDE = 'debug-side';
  const corner = (x) => `<svg width="20" height="15" viewBox="0 0 20 15" aria-hidden="true"><rect x=".75" y=".75" width="18.5" height="13.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="${x}" y="6" width="6" height="6" rx="1" fill="currentColor"/></svg>`;
  const menu = make('div', { id: 'debug-menu', className: 'menu', popover: 'auto' }, make('p', { textContent: 'Panel position' }));
  const more = make('button', { type: 'button', className: 'more', title: 'Panel position', popoverTargetElement: menu,
    innerHTML: '<svg width="16" height="4" viewBox="0 0 16 4" fill="currentColor" aria-hidden="true"><circle cx="2" cy="2" r="2"/><circle cx="8" cy="2" r="2"/><circle cx="14" cy="2" r="2"/></svg>' });
  more.setAttribute('aria-label', 'Panel position');
  const sides = Object.entries({ right: ['Bottom right', 11], left: ['Bottom left', 3] }).map(([side, [label, x]]) => {
    const option = make('button', { type: 'button', innerHTML: `${corner(x)}${label}` });
    option.addEventListener('click', () => { place(side); menu.hidePopover(); });
    menu.append(option);
    return [side, option];
  });
  function place(side) {
    panel.dataset.side = side;
    localStorage.setItem(SIDE, side);
    sides.forEach(([name, option]) => option.setAttribute('aria-pressed', name === side));
  }
  place(localStorage.getItem(SIDE) === 'left' ? 'left' : 'right');
  menu.addEventListener('beforetoggle', () => {
    const { right, bottom } = more.getBoundingClientRect();
    Object.assign(menu.style, { left: `${right - 170}px`, top: `${bottom + 8}px` });
  });
  panel.querySelector('summary').append(more);
  panel.append(menu);

  // Live reload refreshes the page on every edit, so what was open is kept
  panel.addEventListener('toggle', ({ target }) => {
    if (target === panel) state.open = panel.open;
    else if (target.open) state.segment = target.dataset.id;
    else if (state.segment === target.dataset.id) state.segment = '';
    sessionStorage.setItem(STORE, JSON.stringify(state));
  }, true);

  function add({ id, title, controls, actions = {}, reset, copy }) {
    const updates = [];
    const show = () => updates.forEach((update) => update());
    const button = (label, action) => {
      const element = make('button', { type: 'button', textContent: label });
      element.addEventListener('click', () => { action(element); show(); });
      return element;
    };

    const body = make('div', { className: 'controls' });
    controls.forEach((control) => {
      const help = control.help ? [make('small', { textContent: control.help })] : [];
      if (control.type === 'choice') {
        const heading = control.label ? [make('p', { className: 'heading' }, control.label, ...help)] : [];
        const choices = make('div', { className: `choices${control.preview ? ' previews' : ''}${Object.keys(control.options).length === 3 ? ' thirds' : ''}` }, ...Object.entries(control.options).map(([value, label]) => {
          const option = button(label, () => control.set(value));
          if (control.preview) option.prepend(control.preview(value));
          updates.push(() => option.setAttribute('aria-pressed', control.get() === value));
          return option;
        }));
        body.append(...heading, choices);
        if (control.when) updates.push(() => [...heading, choices].forEach((part) => { part.style.display = control.when() ? '' : 'none'; }));
        return;
      }
      const { type, label, min, max, step, unit = '' } = control;
      const input = make('input', type === 'range' ? { type, min, max, step } : { type });
      const output = make('output', {});
      input.addEventListener('input', () => {
        control.set(type === 'range' ? Number(input.value) : input.value);
        show();
      });
      updates.push(() => {
        input.value = control.get();
        if (type === 'range') output.textContent = control.get() + unit;
      });
      body.append(make('label', {}, label, ...(type === 'range' ? [output] : []), ...help, input));
    });

    const extra = Object.entries(actions).map(([label, action]) => {
      const element = button(label, action);
      if (action.text) updates.push(() => { element.textContent = action.text(); });
      return element;
    });
    if (extra.length) body.append(make('div', { className: 'buttons' }, ...extra));
    body.append(make('div', { className: 'buttons' }, button('Reset', reset), button('Copy settings', (element) => {
      navigator.clipboard.writeText(copy()).then(
        () => { element.textContent = 'Copied!'; },
        () => { window.prompt('Copy these settings', copy()); }
      );
      setTimeout(() => { element.textContent = 'Copy settings'; }, 1500);
    })));

    const segment = make('details', { open: state.segment === id }, make('summary', { textContent: title }), body);
    segment.setAttribute('name', 'debug'); // the browser keeps only one of the same name open
    segment.dataset.id = id;
    panel.append(segment);
    show();
  }

  window.debugPanel = { add };
})();
