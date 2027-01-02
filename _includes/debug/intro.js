// Debug controls for the intro paragraph: the rebus (js/intro.js and _sass/rebus.scss), the plainer
// first version, and Collect, an idea that is only in here
(function () {
  const rebus = document.querySelector('.rebus-intro');
  const pills = document.querySelector('.site-header .intro');
  const tool = window.rebusIntro; // missing with reduced motion
  if (!rebus || !pills) return;
  const settings = tool ? tool.settings : {};
  const original = Object.assign({}, settings);
  const firstLook = pills.hidden ? 'rebus' : 'pills';
  const sliders = {
    '--size': ['Text size', 26, 72, 1, ' px', 'On a wide screen. Smaller screens scale it down.'],
    '--lead': ['Line spacing', 1, 2.4, 0.02, '', 'Bigger stickers need more.'],
    '--sticker': ['Sticker size', 0.5, 3, 0.05, '×'],
    '--lettering': ['Lettering size', 0.6, 2, 0.05, '×'],
    '--lap': ['Overlap', 0, 1.2, 0.05, '', 'How far a sticker covers its label.'],
    '--tilt': ['Tilt', -15, 15, 0.5, '°']
  };
  const read = (name) => parseFloat(getComputedStyle(rebus).getPropertyValue(name));

  // Collect: press a section's button and its stickers fly up into their empty spots
  const style = document.createElement('style');
  style.textContent = `
    .collect-buttons { position: fixed; left: 12px; bottom: 12px; z-index: 999; display: flex; flex-wrap: wrap; gap: 6px; max-width: calc(100vw - 340px); font: 600 13px system-ui; }
    .collect-buttons button { padding: 9px 14px; border-radius: 99px; background: #222; color: #fff; box-shadow: 0 2px 8px #0004; cursor: pointer; }
    .collect-buttons button:disabled { opacity: 0.4; cursor: default; }
    .rebus-intro.collecting .sticker.is-waiting { width: calc(var(--h) * var(--shape, 1)); margin-right: 0.1em; }
    .rebus-intro.collecting .sticker::before { content: ''; position: absolute; inset: 0.06em 0; border: 2px dashed; border-radius: 99px; opacity: 0; }
    .rebus-intro.collecting .sticker.is-waiting::before { opacity: 0.4; }
    @media (max-width: 639px) { .collect-buttons { bottom: 60px; max-width: calc(100vw - 24px); } }`;
  document.head.append(style);
  const buttons = document.createElement('div');
  buttons.className = 'collect-buttons';

  function collect(link, from) {
    link.querySelectorAll('.is-waiting').forEach((piece, i) => {
      tool.show(piece);
      const start = from.getBoundingClientRect();
      const end = piece.getBoundingClientRect();
      const x = start.left + start.width / 2 - end.left - end.width / 2;
      const y = start.top - end.top;
      if (piece.matches('.sticker')) piece.firstElementChild.animate([
        { transform: `translate(${x}px, ${y}px) scale(0.4)` },
        { transform: `translate(${x * 0.45}px, ${y * 0.5 - 60}px) scale(1.9) rotate(-14deg)`, offset: 0.5 },
        { transform: 'none' }
      ], { duration: 750 / settings.speed, delay: i * 110, easing: 'ease-in-out', fill: 'backwards' });
    });
    if (buttons.querySelector('button:enabled')) return;
    setTimeout(() => { tool.pieces.forEach((piece) => piece.classList.remove('is-waiting')); tool.playAll(); }, 1100);
  }
  function startCollecting() {
    tool.hide();
    rebus.classList.add('collecting');
    buttons.replaceChildren(...[...rebus.querySelectorAll('.rebus-link')].map((link) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = link.getAttribute('aria-label') || link.textContent.trim();
      button.addEventListener('click', () => { button.disabled = true; collect(link, button); });
      return button;
    }));
    document.body.append(buttons);
  }

  let motion = 'both';
  function start() {
    buttons.remove();
    rebus.classList.remove('collecting');
    if (!tool || rebus.hidden) return;
    tool.hide();
    settings.tricks = motion !== 'still';
    if (motion === 'collect') startCollecting();
    else if (motion === 'both') tool.popIn();
    else tool.pieces.forEach((piece) => piece.classList.remove('is-waiting'));
  }
  const look = (value) => {
    rebus.hidden = value !== 'rebus';
    pills.hidden = value !== 'pills';
    start();
  };
  const range = (key, label, min, max, step, unit, help) => ({
    type: 'range', label, min, max, step, unit, help,
    get: () => settings[key], set: (value) => { settings[key] = Number(value); }
  });

  window.debugPanel.add({
    id: 'intro',
    title: 'Intro paragraph',
    controls: [
      { type: 'choice', label: 'Version', options: { rebus: 'Rebus', pills: 'Original pills' }, get: () => (rebus.hidden ? 'pills' : 'rebus'), set: look },
      ...(tool ? [{
        type: 'choice', label: 'Rebus motion', help: 'Collect adds a button for each section at the bottom left.',
        options: { both: 'Pop in + tricks', tricks: 'Just tricks', still: 'Still', collect: 'Collect' },
        get: () => motion, set: (value) => { motion = value; start(); }
      }] : []),
      ...Object.entries(sliders).map(([name, [label, min, max, step, unit, help]]) => ({
        type: 'range', label, min, max, step, unit, help,
        get: () => read(name), set: (value) => rebus.style.setProperty(name, value)
      })),
      ...(tool ? [range('speed', 'Trick speed', 0.3, 2.5, 0.1, '×', 'Lower is slower.'), range('beat', 'Time between pops', 40, 600, 10, ' ms')] : [])
    ],
    actions: tool ? { 'Play again': start, 'Play every trick': tool.playAll } : {},
    reset() {
      Object.assign(settings, original);
      Object.keys(sliders).forEach((name) => rebus.style.removeProperty(name));
      motion = 'both';
      look(firstLook);
    },
    copy() {
      const js = { ...settings, popIn: motion === 'both' };
      return `// _includes/header.html: intro = "${rebus.hidden ? 'pills' : 'rebus'}"${motion === 'collect' ? '\n// Motion: Collect, which still needs building for the site' : ''}\n\n// js/intro.js\n  const SETTINGS = {\n${Object.entries(js).map(([key, value]) => `    ${key}: ${value}`).join(',\n')}\n  };\n\n// _sass/rebus.scss\n${Object.keys(sliders).map((name) => `  ${name}: ${read(name)};`).join('\n')}`;
    }
  });
})();
