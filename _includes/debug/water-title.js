// Debug controls for js/water-title.js
(function () {
  const water = window.waterTitle;
  if (!water) return;
  const { settings } = water;
  const header = document.querySelector('.site-header');
  const original = Object.assign({}, settings);

  const set = (key) => (value) => { settings[key] = value; water.update(); };
  const range = (key, label, min, max, step) => ({ type: 'range', label, min, max, step, get: () => settings[key], set: set(key) });
  // Without a color of its own, each one shows what it follows in _sass/header.scss
  const color = (key, label, follows) => ({
    type: 'color', label, set: set(key),
    get: () => settings[key] || toHex(getComputedStyle(header).getPropertyValue(follows))
  });

  // The browser gives colors as rgb(), the pickers need #rrggbb
  function toHex(css) {
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.fillStyle = css.trim();
    return ctx.fillStyle.startsWith('#') ? ctx.fillStyle : '#ffffff';
  }

  const pause = () => water.setPaused(!water.isPaused());
  pause.text = () => water.isPaused() ? 'Play' : 'Pause';

  window.debugPanel.add({
    id: 'water-title',
    title: 'Water title',
    controls: [
      range('density', 'Density', 1, 18, 0.1),
      range('speed', 'Speed', 0, 1, 0.01),
      range('turbulence', 'Turbulence', 0, 1, 0.01),
      range('lineWidth', 'Line width', 0.02, 0.8, 0.01),
      range('maxLine', 'Max line px', 1, 60, 1),
      range('zoom', 'Wave size', 0.25, 3, 0.05),
      range('swell', 'Pointer swell', 0, 3, 0.1),
      range('ripple', 'Click ripple', 0, 4, 0.1),
      color('fill', 'Letters', '--water-fill'),
      color('line', 'Lines', '--water-line'),
      color('background', 'Background', '--water-line')
    ],
    actions: { Pause: pause },
    reset() {
      Object.assign(settings, original);
      water.update();
    },
    copy() {
      const lines = Object.entries(settings).map(([key, value]) => `    ${key}: ${typeof value === 'string' ? `'${value}'` : value}`);
      return `  const SETTINGS = {\n${lines.join(',\n')}\n  };`;
    }
  });
})();
