// Live controls for the Tools carousel. Only loaded when the address has ?debug.
// To remove it for good, delete this file and the last block of tools.js.
(function () {
  const card = document.querySelector('.tools');
  const original = card.dataset.animation;
  const RANGES = [
    ['--swipe', 'Swipe length', 200, 4000, 100, 'ms'],
    ['--tool-time', 'Time per slide', 1, 15, 0.5, 's']
  ];

  const style = document.createElement('style');
  style.textContent = `
    #tools-debug { position: fixed; left: 1rem; bottom: 1rem; z-index: 1000; width: 17rem; max-width: calc(100vw - 2rem);
      padding: 0.75rem 1rem 1rem; border-radius: 0.75rem; background: #111; color: #fff;
      font: 12px/1.4 ui-monospace, Menlo, monospace; box-shadow: 0 0.5rem 2rem rgba(0,0,0,.35); }
    #tools-debug:not([open]) { width: auto; padding-bottom: 0.75rem; }
    #tools-debug summary { cursor: pointer; font-weight: 700; }
    #tools-debug label { display: grid; grid-template-columns: 1fr auto; gap: 0 0.5rem; margin: 0.6rem 0 0; color: #fff; font: inherit; }
    #tools-debug input { grid-column: 1 / -1; width: 100%; margin: 0.2rem 0 0; accent-color: #fff; }
    #tools-debug .buttons { display: flex; gap: 0.4rem; margin-top: 0.9rem; }
    #tools-debug button { flex: 1; padding: 0.45rem 0.3rem; border: 1px solid #555; border-radius: 0.4rem; background: #222; color: #fff; font: inherit; cursor: pointer; }
    #tools-debug button:hover { background: #333; }
    #tools-debug button[aria-pressed=true] { background: #fff; color: #111; }`;
  document.head.append(style);

  const panel = document.createElement('details');
  panel.id = 'tools-debug';
  panel.open = true;
  panel.innerHTML = '<summary>Tools carousel</summary>'
    + '<div class="buttons"><button data-animation="slide">Slide</button><button data-animation="wipe">Wipe</button></div>'
    + RANGES.map(([key, name, min, max, step]) => `<label>${name}<output data-for="${key}"></output><input type="range" data-key="${key}" min="${min}" max="${max}" step="${step}"></label>`).join('')
    + '<div class="buttons"><button data-do="next">Next slide</button><button data-do="reset">Reset</button><button data-do="copy">Copy settings</button></div>';
  document.body.append(panel);

  const value = (key) => getComputedStyle(card).getPropertyValue(key).trim();

  function show() {
    RANGES.forEach(([key]) => {
      panel.querySelector(`[data-key="${key}"]`).value = parseFloat(value(key));
      panel.querySelector(`[data-for="${key}"]`).textContent = value(key);
    });
    panel.querySelectorAll('[data-animation]').forEach((button) => {
      button.setAttribute('aria-pressed', button.dataset.animation === card.dataset.animation);
    });
  }

  panel.addEventListener('input', (event) => {
    const [key, , , , , unit] = RANGES.find(([name]) => name === event.target.dataset.key);
    card.style.setProperty(key, event.target.value + unit);
    show();
  });

  panel.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.animation) card.dataset.animation = button.dataset.animation;
    // The same signal as the timer running out
    if (button.dataset.do === 'next') card.querySelector('.tools-controls').dispatchEvent(new Event('animationend'));
    if (button.dataset.do === 'reset') {
      RANGES.forEach(([key]) => card.style.removeProperty(key));
      card.dataset.animation = original;
    }
    if (button.dataset.do === 'copy') {
      const text = `_includes/tools.html: data-animation="${card.dataset.animation}"\n_sass/tools.scss: $tool-time: ${value('--tool-time')}; $swipe: ${value('--swipe')};`;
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
