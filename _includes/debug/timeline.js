// A timeline of the layers inside a footer sound (js/fireworks.js): one row each, with its
// shape, and buttons to mute it or hear it alone. Drag a shape to play it earlier or later,
// or use the arrow keys, and double-click to put it back. Opened from "Footer sounds" in the panel.
(function () {
  const { fireworks } = window;
  if (!fireworks) return;
  const STORE = 'debug-timeline';
  const LONGEST = 6; // seconds
  const RATE = 44100;
  const COLORS = { Launch: '#ffb454', Whistle: '#7fd4ff', Crack: '#ff7b72', Thud: '#c297ff', Rumble: '#8c9bff', Crackle: '#ffe066', Echo: '#7ee2a8' };

  const style = document.createElement('style');
  style.textContent = `
    #timeline { position: fixed; left: 1rem; bottom: 1rem; z-index: 1000; box-sizing: border-box; width: min(44rem, calc(100vw - 21rem));
      max-height: calc(100vh - 2rem); overflow: auto; padding: 0.8rem 1rem 1rem; border-radius: 0.75rem; background: #111; color: #fff;
      font: 12px/1.4 ui-monospace, Menlo, monospace; box-shadow: 0 0.5rem 2rem rgba(0,0,0,.35); }
    #timeline[hidden] { display: none; }
    #timeline header { display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: center; margin-bottom: 0.6rem; }
    #timeline strong { flex: 1; }
    #timeline button { margin: 0; padding: 0.35rem 0.6rem; border: 1px solid #555; border-radius: 0.4rem; background: #222; color: #fff; font: inherit; cursor: pointer; }
    #timeline button:hover { background: #333; }
    #timeline button[aria-pressed=true] { background: #fff; color: #111; }
    #timeline button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
    #timeline .rows { --name: 4.5rem; --switches: 6.6rem; position: relative; }
    #timeline .row { display: grid; grid-template-columns: var(--name) 1fr var(--switches); align-items: center; border-top: 1px solid #333; }
    #timeline .switches { display: flex; gap: 0.3rem; justify-content: flex-end; }
    #timeline .row button { padding: 0.15rem 0.4rem; }
    #timeline canvas { display: block; width: 100%; height: 2.25rem; cursor: pointer; }
    #timeline .lane { overflow: hidden; }
    #timeline .lane[tabindex] { touch-action: pan-y; }
    #timeline .lane[tabindex] canvas { cursor: grab; }
    #timeline .lane.dragging canvas { cursor: grabbing; }
    #timeline .lane:focus-visible { outline: 2px solid #fff; outline-offset: -2px; }
    #timeline small { display: block; color: #ffe066; font-size: 10px; line-height: 1; }
    #timeline .row.off canvas { opacity: 0.2; }
    #timeline .ruler { position: relative; height: 1.3rem; margin: 0 var(--switches) 0 var(--name); color: #aaa; }
    #timeline .ruler span { position: absolute; padding-left: 0.2rem; border-left: 1px solid #555; }
    #timeline .track { position: absolute; inset: 0 var(--switches) 0 var(--name); pointer-events: none; }
    #timeline .head { position: absolute; inset-block: 0; width: 2px; background: #fff; }
    @media (max-width: 767px) { #timeline { left: 0.5rem; right: 0.5rem; top: 0.5rem; bottom: auto; width: auto; max-height: 50vh; } }`;
  document.head.append(style);

  const tool = document.createElement('section');
  tool.id = 'timeline';
  tool.hidden = true;
  tool.setAttribute('aria-label', 'Sound layers');
  tool.innerHTML = `
    <header><strong></strong>
      <button type="button" data-do="play">Play</button>
      <button type="button" data-do="take">New take</button>
      <button type="button" data-do="close">Close</button>
    </header>
    <div class="rows"><div class="ruler"></div><div class="list"></div><div class="track"><div class="head"></div></div></div>`;
  document.body.append(tool);
  const find = (selector) => tool.querySelector(selector);
  const playButton = find('[data-do=play]');
  const head = find('.head');

  const muted = new Set();
  let solo = '';
  let seed = 1;
  let job = 0;       // the latest drawing, so a slower older one is dropped
  let length = 1;    // seconds shown
  let names = [];
  let mix, speaker, source, startedAt;
  let position = 0;

  // The same numbers every time for the same seed, so every layer comes from one take
  function seeded(action) {
    const original = Math.random;
    let n = seed * 7919;
    Math.random = () => {
      n = (n + 0x6D2B79F5) | 0;
      let t = Math.imul(n ^ (n >>> 15), 1 | n);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    try { action(); } finally { Math.random = original; }
  }

  // Only the layers that on() says yes to. Echo by itself still needs the others to bounce
  // off something, so they're sent to the echo but not straight out
  function render(on, echoOnly = false) {
    const context = new OfflineAudioContext(2, RATE * LONGEST, RATE);
    const found = new Set();
    seeded(() => fireworks.build(context, (name, output) => {
      if (name !== 'Dry') found.add(name);
      const gate = context.createGain();
      const open = name === 'Dry' ? !echoOnly : echoOnly || on(name);
      gate.gain.value = open ? 1 : 0;
      gate.connect(output);
      return gate;
    }));
    return { found, done: context.startRendering() };
  }

  const isOn = (name) => (solo ? solo === name : !muted.has(name));
  const renderMix = () => render(isOn, solo === 'Echo').done;

  // The loudest moment in each slice
  function peaks(buffer, count, seconds) {
    const sides = [buffer.getChannelData(0), buffer.getChannelData(1)];
    const size = (seconds * RATE) / count;
    return Array.from({ length: count }, (_, i) => {
      let loudest = 0;
      for (let j = Math.floor(i * size); j < (i + 1) * size; j++) {
        loudest = Math.max(loudest, Math.abs(sides[0][j] || 0), Math.abs(sides[1][j] || 0));
      }
      return loudest;
    });
  }

  function showSwitches() {
    find('.list').querySelectorAll('.row').forEach((row) => {
      const { name } = row.dataset;
      row.classList.toggle('off', name !== 'Mix' && !isOn(name));
      row.querySelectorAll('button').forEach((button) => {
        button.setAttribute('aria-pressed', button.dataset.switch === 'solo' ? solo === name : muted.has(name));
      });
    });
  }

  // The echo follows whatever is making it
  const canMove = (name) => name !== 'Mix' && name !== 'Echo';
  const shiftsNow = () => fireworks.settings.shifts[fireworks.settings.sound] || {};
  const starts = {}; // when each layer is first heard

  function sayShift(row, shift) {
    row.querySelector('small').textContent = shift ? `${shift > 0 ? '+' : ''}${shift.toFixed(2)}s` : '';
    const lane = row.querySelector('.lane');
    if (!lane.hasAttribute('role')) return;
    lane.setAttribute('aria-valuenow', shift);
    lane.setAttribute('aria-valuetext', shift ? `${Math.abs(shift)} seconds ${shift > 0 ? 'later' : 'earlier'}` : 'Not moved');
  }

  // Nothing can play before the click, or run off the end
  function limit(name, shift) {
    const from = shiftsNow()[name] || 0;
    const lowest = from - starts[name];
    const highest = from + LONGEST - 2.5 - starts[name];
    return Math.round(Math.max(lowest, Math.min(highest, shift)) * 100) / 100;
  }

  async function setShift(name, shift) {
    const { settings } = fireworks;
    const shifts = { ...shiftsNow(), [name]: shift };
    if (!shift) delete shifts[name];
    settings.shifts = { ...settings.shifts, [settings.sound]: shifts };
    if (!Object.keys(shifts).length) delete settings.shifts[settings.sound];
    await refresh();
    if (source) start(position);
  }

  function makeRow(name) {
    const row = document.createElement('div');
    row.className = 'row';
    row.dataset.name = name;
    const moves = canMove(name) ? ` tabindex="0" role="slider" aria-label="${name} timing"` : '';
    row.innerHTML = `<span>${name}<small></small></span><div class="lane"${moves}><canvas></canvas></div><div class="switches">${name === 'Mix' ? '' : `
      <button type="button" data-switch="mute" aria-label="Mute ${name}">Mute</button>
      <button type="button" data-switch="solo" aria-label="Solo ${name}">Solo</button>`}</div>`;
    return row;
  }

  // Quiet layers are drawn a little taller than they are, or they'd be a flat line
  function draw(name, buffer, loudest) {
    const canvas = find(`[data-name="${name}"] canvas`);
    const ratio = window.devicePixelRatio || 1;
    const width = canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    const height = canvas.height = Math.round(canvas.clientHeight * ratio);
    const pen = canvas.getContext('2d');
    pen.fillStyle = COLORS[name] || '#fff';
    peaks(buffer, width, length).forEach((peak, x) => {
      const tall = Math.max(1, Math.pow(peak / loudest, 0.6) * height * 0.94);
      pen.fillRect(x, (height - tall) / 2, 1, tall);
    });
  }

  const loudestIn = (buffer) => Math.max(0.001, ...peaks(buffer, 600, LONGEST));

  async function refresh() {
    if (tool.hidden) return;
    const mine = ++job;
    const sound = fireworks.settings.sound;
    const full = render(() => true);
    const found = [...full.found].sort((a, b) => (a === 'Echo') - (b === 'Echo'));
    if (!found.includes(solo)) solo = '';
    const [whole, heard, ...parts] = await Promise.all([full.done, renderMix(),
      ...found.map((name) => render((other) => other === name, name === 'Echo').done)]);
    if (mine !== job) return;

    mix = heard;
    names = found;
    const loudest = Math.max(loudestIn(whole), ...parts.map(loudestIn));
    const slices = peaks(whole, LONGEST * 20, LONGEST);
    length = Math.min(LONGEST, (slices.findLastIndex((peak) => peak > 0.002) + 3) / 20);
    find('strong').textContent = `${sound[0].toUpperCase()}${sound.slice(1)}: ${found.length} layer${found.length === 1 ? '' : 's'}`;
    find('.ruler').innerHTML = Array.from({ length: Math.ceil(length * 2) }, (_, i) => `<span style="left: ${(i / 2 / length) * 100}%">${i / 2}s</span>`).join('');
    const focused = document.activeElement.closest('#timeline .row');
    const focusOn = focused && document.activeElement.matches('.lane') && focused.dataset.name;
    find('.list').replaceChildren(...['Mix', ...names].map(makeRow));
    if (focusOn) find(`[data-name="${focusOn}"] .lane`)?.focus();
    showSwitches();
    draw('Mix', mix, loudest);
    names.forEach((name, i) => {
      draw(name, parts[i], loudest);
      const first = peaks(parts[i], LONGEST * 100, LONGEST).findIndex((peak) => peak > 0.0005);
      starts[name] = Math.max(0, first) / 100;
      sayShift(find(`[data-name="${name}"]`), shiftsNow()[name] || 0);
    });
    tool.dataset.loudest = loudest;
  }

  // After a mute or solo only the mix changes, and it carries on from where it was
  async function remix() {
    showSwitches();
    const mine = ++job;
    const heard = await renderMix();
    if (mine !== job) return;
    mix = heard;
    draw('Mix', mix, Number(tool.dataset.loudest));
    if (source) start(position);
  }

  function stop() {
    if (source) {
      source.onended = null;
      source.stop();
    }
    source = null;
    playButton.textContent = 'Play';
  }

  function move() {
    if (source) {
      position = Math.max(0, speaker.currentTime - startedAt);
      requestAnimationFrame(move);
    }
    head.style.left = `${Math.min(1, position / length) * 100}%`;
  }

  async function start(from = 0) {
    speaker = speaker || new AudioContext();
    if (speaker.state !== 'running') await speaker.resume();
    stop();
    source = speaker.createBufferSource();
    source.buffer = mix;
    source.connect(speaker.destination);
    source.onended = () => { stop(); position = 0; move(); };
    startedAt = speaker.currentTime - from;
    source.start(0, from, Math.max(0.01, length - from));
    playButton.textContent = 'Stop';
    move();
  }

  tool.addEventListener('click', async (event) => {
    const { target } = event;
    const row = target.closest('.row');
    if (target.dataset.do === 'play') {
      if (source) { stop(); position = 0; move(); } else start();
    } else if (target.dataset.do === 'take') {
      seed++;
      await refresh();
      start();
    } else if (target.dataset.do === 'close') {
      [...document.querySelectorAll('#debug button')].find((button) => button.textContent === 'Hide layers').click();
    } else if (target.dataset.switch === 'mute') {
      const { name } = row.dataset;
      if (!muted.delete(name)) muted.add(name);
      solo = '';
      remix();
    } else if (target.dataset.switch === 'solo') {
      solo = solo === row.dataset.name ? '' : row.dataset.name;
      remix();
    } else if (target.closest('.lane') && !dragged) {
      const lane = target.closest('.lane').getBoundingClientRect();
      start(((event.clientX - lane.left) / lane.width) * length);
    }
  });

  let dragged = false; // the last press moved a layer, so it isn't a click
  tool.addEventListener('pointerdown', (event) => {
    dragged = false;
    const lane = event.target.closest('.lane[tabindex]');
    if (!lane || event.button) return;
    const row = lane.closest('.row');
    const { name } = row.dataset;
    const from = shiftsNow()[name] || 0;
    const perPixel = length / lane.clientWidth;
    let to = from;
    lane.setPointerCapture(event.pointerId);

    const drag = ({ clientX }) => {
      if (!dragged && Math.abs(clientX - event.clientX) < 4) return;
      dragged = true;
      lane.classList.add('dragging');
      to = limit(name, from + (clientX - event.clientX) * perPixel);
      lane.firstChild.style.translate = `${(to - from) / perPixel}px`;
      sayShift(row, to);
    };
    const drop = () => {
      lane.removeEventListener('pointermove', drag);
      lane.classList.remove('dragging');
      if (to !== from) setShift(name, to);
    };
    lane.addEventListener('pointermove', drag);
    lane.addEventListener('pointerup', drop, { once: true });
    lane.addEventListener('pointercancel', drop, { once: true });
  });

  tool.addEventListener('dblclick', (event) => {
    const lane = event.target.closest('.lane[tabindex]');
    if (lane) setShift(lane.closest('.row').dataset.name, 0);
  });

  tool.addEventListener('keydown', (event) => {
    const step = { ArrowLeft: -0.05, ArrowRight: 0.05 }[event.key];
    if (!step || !event.target.matches('.lane')) return;
    event.preventDefault();
    const { name } = event.target.closest('.row').dataset;
    setShift(name, limit(name, (shiftsNow()[name] || 0) + step));
  });

  let waiting;
  const later = () => { clearTimeout(waiting); waiting = setTimeout(refresh, 150); };
  window.addEventListener('resize', later);

  function toggle(open = tool.hidden) {
    tool.hidden = !open;
    sessionStorage.setItem(STORE, open ? 'open' : '');
    if (open) return refresh();
    stop();
  }

  // While it's open, clicks on the footer play what the timeline shows, so the playhead
  // moves for those too
  const playLive = fireworks.play;
  fireworks.play = (side) => (tool.hidden || !mix ? playLive(side) : start());

  window.soundTimeline = {
    toggle,
    later,
    isOpen: () => !tool.hidden,
    // Picking another sound starts with every layer on
    async play(fresh) {
      if (fresh) { muted.clear(); solo = ''; }
      await refresh();
      start();
    }
  };
  if (sessionStorage.getItem(STORE)) toggle(true);
})();
