// Live controls for js/water-title.js. Only loaded when the address has ?debug.
// To remove it for good, delete this file and the last block of water-title.js.
(function () {
  const water = window.waterTitle;
  const header = document.querySelector('.site-header');
  const original = Object.assign({}, water.settings);

  const RANGES = [
    ['density', 'Density', 1, 18, 0.1],
    ['speed', 'Speed', 0, 1, 0.01],
    ['turbulence', 'Turbulence', 0, 1, 0.01],
    ['lineWidth', 'Line width', 0.02, 0.8, 0.01],
    ['maxLine', 'Max line px', 1, 60, 1],
    ['zoom', 'Wave size', 0.25, 3, 0.05],
    ['swell', 'Pointer swell', 0, 3, 0.1],
    ['ripple', 'Click ripple', 0, 4, 0.1]
  ];
  const COLORS = [['fill', 'Letters'], ['line', 'Lines'], ['background', 'Background']];

  const style = document.createElement('style');
  style.textContent = `
    #water-debug { position: fixed; right: 1rem; bottom: 1rem; z-index: 1000; width: 17rem; max-width: calc(100vw - 2rem);
      max-height: calc(100vh - 2rem); overflow: auto; padding: 0.75rem 1rem 1rem; border-radius: 0.75rem;
      background: #111; color: #fff; font: 12px/1.4 ui-monospace, Menlo, monospace; box-shadow: 0 0.5rem 2rem rgba(0,0,0,.35); }
    #water-debug summary { cursor: pointer; font-weight: 700; }
    #water-debug label { display: grid; grid-template-columns: 1fr auto; gap: 0 0.5rem; margin: 0.6rem 0 0; color: #fff; font: inherit; }
    #water-debug input[type=range] { grid-column: 1 / -1; width: 100%; margin: 0.2rem 0 0; accent-color: #fff; }
    #water-debug input[type=color] { width: 2.5rem; height: 1.5rem; padding: 0; border: 1px solid #555; background: none; }
    #water-debug .buttons { display: flex; gap: 0.4rem; margin-top: 0.9rem; }
    #water-debug button { flex: 1; padding: 0.45rem 0.3rem; border: 1px solid #555; border-radius: 0.4rem; background: #222; color: #fff; font: inherit; cursor: pointer; }
    #water-debug button:hover { background: #333; }`;
  document.head.appendChild(style);

  const panel = document.createElement('details');
  panel.id = 'water-debug';
  panel.open = true;
  panel.innerHTML = '<summary>Water title</summary>'
    + RANGES.map(([key, name, min, max, step]) => `<label>${name}<output data-for="${key}"></output><input type="range" data-key="${key}" min="${min}" max="${max}" step="${step}"></label>`).join('')
    + COLORS.map(([key, name]) => `<label>${name}<input type="color" data-key="${key}"></label>`).join('')
    + '<div class="buttons"><button data-do="pause">Pause</button><button data-do="reset">Reset</button><button data-do="copy">Copy settings</button></div>';
  document.body.appendChild(panel);

  // The browser gives colours as rgb(), the pickers need #rrggbb
  function toHex(css) {
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.fillStyle = css.trim();
    return ctx.fillStyle.startsWith('#') ? ctx.fillStyle : '#ffffff';
  }

  function current(key) {
    if (key === 'background') {
      return water.settings.background || toHex(getComputedStyle(header).getPropertyValue('--water-line'));
    }
    return water.settings[key] || toHex(getComputedStyle(header).getPropertyValue(`--water-${key}`));
  }

  function show() {
    RANGES.forEach(([key]) => {
      panel.querySelector(`[data-key=${key}]`).value = water.settings[key];
      panel.querySelector(`[data-for=${key}]`).textContent = water.settings[key];
    });
    COLORS.forEach(([key]) => { panel.querySelector(`[data-key=${key}]`).value = current(key); });
    panel.querySelector('[data-do=pause]').textContent = water.isPaused() ? 'Play' : 'Pause';
  }

  panel.addEventListener('input', (event) => {
    const { key } = event.target.dataset;
    water.settings[key] = event.target.type === 'range' ? Number(event.target.value) : event.target.value;
    water.update();
    show();
  });

  panel.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.do === 'pause') water.setPaused(!water.isPaused());
    if (button.dataset.do === 'reset') {
      Object.assign(water.settings, original);
      water.update();
    }
    if (button.dataset.do === 'copy') {
      const values = water.settings;
      const lines = Object.keys(values).map((key) => `    ${key}: ${typeof values[key] === 'string' ? `'${values[key]}'` : values[key]}`);
      const text = `  const SETTINGS = {\n${lines.join(',\n')}\n  };`;
      navigator.clipboard.writeText(text).then(
        () => { button.textContent = 'Copied!'; },
        () => { window.prompt('Copy these settings', text); }
      );
      setTimeout(() => { button.textContent = 'Copy settings'; }, 1500);
    }
    show();
  });

  show();
})();
