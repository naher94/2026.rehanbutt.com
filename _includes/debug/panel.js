// The debug panel, with ?debug in the address. Local builds only (see _includes/foot.html).
// Each tool adds its own segment with debugPanel.add():
//   id, title
//   controls: a list of
//     { type: 'range', label, min, max, step, get, set, unit }
//     { type: 'color', label, get, set }
//     { type: 'choice', options: { value: label }, get, set }
//   actions: { label: function }. Give the function a text() if its label changes
//   reset: puts the original values back
//   copy: returns the text for "Copy settings"
(function () {
  const STORE = 'debug-panel';
  const state = Object.assign({ open: true, segment: '' }, JSON.parse(sessionStorage.getItem(STORE)));

  const style = document.createElement('style');
  style.textContent = `
    #debug { position: fixed; right: 1rem; bottom: 1rem; z-index: 1000; box-sizing: border-box; width: 18rem; max-width: calc(100vw - 2rem);
      max-height: calc(100vh - 2rem); overflow: auto; border-radius: 0.75rem; background: #111; color: #fff;
      font: 12px/1.4 ui-monospace, Menlo, monospace; box-shadow: 0 0.5rem 2rem rgba(0,0,0,.35); }
    #debug:not([open]) { width: auto; border-radius: 2rem; }
    #debug summary { padding: 0.7rem 1rem; font-weight: 700; cursor: pointer; }
    #debug summary:hover { background: #222; }
    #debug summary:focus-visible { outline: 2px solid #fff; outline-offset: -4px; border-radius: 0.75rem; }
    #debug details { border-top: 1px solid #333; }
    #debug .controls { padding: 0 1rem 1rem; }
    #debug label { display: grid; grid-template-columns: 1fr auto; gap: 0 0.5rem; margin: 0 0 0.6rem; color: #fff; font: inherit; }
    #debug input[type=range] { grid-column: 1 / -1; width: 100%; margin: 0.2rem 0 0; accent-color: #fff; }
    #debug input[type=color] { width: 2.5rem; height: 1.5rem; padding: 0; border: 1px solid #555; background: none; }
    #debug .buttons { display: flex; flex-wrap: wrap; gap: 0.4rem; margin: 0.2rem 0 0.8rem; }
    #debug .buttons:last-child { margin-bottom: 0; }
    #debug button { flex: 1; margin: 0; padding: 0.45rem 0.3rem; border: 1px solid #555; border-radius: 0.4rem; background: #222; color: #fff; font: inherit; cursor: pointer; }
    #debug button:hover { background: #333; }
    #debug button[aria-pressed=true] { background: #fff; color: #111; }`;
  document.head.append(style);

  function make(tag, props, ...children) {
    const element = Object.assign(document.createElement(tag), props);
    element.append(...children);
    return element;
  }

  const panel = make('details', { id: 'debug', open: state.open }, make('summary', { textContent: 'Debug' }));
  document.body.append(panel);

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
      if (control.type === 'choice') {
        body.append(make('div', { className: 'buttons' }, ...Object.entries(control.options).map(([value, label]) => {
          const option = button(label, () => control.set(value));
          updates.push(() => option.setAttribute('aria-pressed', control.get() === value));
          return option;
        })));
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
      body.append(make('label', {}, label, ...(type === 'range' ? [output] : []), input));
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
