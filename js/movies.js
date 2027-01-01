// Movies: rip the stubs off the tickets, cut the stats apart, and make popcorn.
// Click or drag any of them, or use the keyboard. The look and the smaller animations
// are in _sass/movies.scss.
(function () {
  const section = document.querySelector('.movies');
  if (!section) return;

  // Try these live with ?debug in the address, where "Copy settings" gives you a replacement for this block
  const SETTINGS = {
    pull: 110,     // how far you pull before a stub comes off, in px
    handful: 16,   // kernels per rip
    finale: 130,   // kernels when the last stub comes off
    trail: 22,     // px of dragging per kernel, lower is more popcorn
    size: 30,      // kernel size in px
    drift: 18,     // how far the cut stats move apart, in px
    gravity: 1500, // higher falls faster
    volume: 0.35   // 0 to 1
  };
  const TEARS = 8;      // perforations across a stub
  const SWING = 17;     // how far it hinges open before it snaps, in degrees
  const MOST = 420;     // kernels on screen at once
  const REST = 5;       // seconds a kernel lies there before it fades

  const canvas = section.querySelector('canvas');
  const draw = canvas.getContext('2d');
  const strip = section.querySelector('.stats');
  const stats = [...strip.querySelectorAll('.stat')];
  const strip2 = () => stats[2].offsetTop > stats[0].offsetTop + 9; // two rows, on small screens
  const posters = [...section.querySelectorAll('.poster')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const random = (a, b) => a + Math.random() * (b - a);
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const rad = Math.PI / 180;

  /* Sound: all made here, no files */
  let audio, hiss, lastPop = 0;
  function wake() {
    if (!audio) {
      audio = new (window.AudioContext || window.webkitAudioContext)();
      hiss = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
      const data = hiss.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    if (audio.state !== 'running') audio.resume();
  }
  function envelope(time, level, length) {
    const gain = audio.createGain();
    gain.gain.setValueAtTime(Math.max(.0001, level * SETTINGS.volume), time);
    gain.gain.exponentialRampToValueAtTime(.0001, time + length);
    gain.connect(audio.destination);
    return gain;
  }
  function noise(wait, length, from, to, level) {
    if (!audio || !SETTINGS.volume) return;
    const time = audio.currentTime + wait;
    const source = audio.createBufferSource();
    const band = audio.createBiquadFilter();
    source.buffer = hiss;
    band.type = 'bandpass';
    band.Q.value = .8;
    band.frequency.setValueAtTime(from, time);
    band.frequency.exponentialRampToValueAtTime(to, time + length);
    source.connect(band).connect(envelope(time, level, length));
    source.start(time, Math.random() * .5, length);
  }
  function note(wait, from, to, length, level) {
    if (!audio || !SETTINGS.volume) return;
    const time = audio.currentTime + wait;
    const tone = audio.createOscillator();
    tone.frequency.setValueAtTime(from, time);
    tone.frequency.exponentialRampToValueAtTime(to, time + length);
    tone.connect(envelope(time, level, length));
    tone.start(time);
    tone.stop(time + length);
  }
  const tick = () => noise(0, .045, random(2200, 3800), 1600, .9);
  const snap = () => { noise(0, .2, 4200, 900, 1.4); noise(.03, .1, 1400, 500, .8); };
  const stick = () => { note(0, 210, 90, .1, .8); noise(0, .05, 900, 400, .6); };
  const snip = () => { noise(0, .03, 6200, 3600, 1.1); noise(.045, .035, 3400, 2200, 1); };
  const tape = () => { noise(0, .2, 1100, 3600, .9); setTimeout(stick, 190); };
  function pop() {
    const now = performance.now();
    if (now - lastPop < 28) return;
    lastPop = now;
    const pitch = random(.75, 1.5);
    note(0, 240 * pitch, 720 * pitch, .05, .45);
    noise(0, .025, 1800 * pitch, 900, .5);
  }

  /* Popcorn, drawn with the kernel shape from img/movies/popcorn.svg */
  const SHAPE = new Path2D('m16.262018 51.8932952c-9.6166315 4.2916121-15.92779704 13.6956314-16.24908772 24.2115348-.32227717 10.5143275 5.40155723 20.2943602 14.73659652 25.176924 1.9179954 1.003654 3.8359908 2.007308 5.7539862 3.010961 8.1398426 4.257449 13.614449 12.292001 14.5940498 21.413557.2301993 2.14959.4603987 4.299181.6908935 6.447491 1.122427 10.46228 8.132492 19.36768 18.0479069 22.929531 9.9166969 3.562147 20.9942958 1.154206 28.5250766-6.198062 1.5466938-1.511517 3.093092-3.021754 4.6410678-4.532975 6.5642563-6.411914 15.9052784-9.123705 24.8941414-7.227773 2.118327.445912 4.236359.893104 6.354686 1.339017 10.308811 2.173702 20.952946-1.72565 27.402635-10.039354 6.45097-8.313409 7.573762-19.581268 2.892015-29.0088154-.961232-1.9368231-1.923745-3.873942-2.884976-5.810765-4.082495-8.2214281-3.78526-17.9312712.791446-25.8819526 1.079198-1.872908 2.157113-3.746112 3.236606-5.6203001 5.248629-9.1181359 4.817334-20.4333503-1.112519-29.1338543-5.929853-8.7005041-16.313909-13.256314-26.736967-11.729979-2.141013.3132774-4.282323.6278348-6.424618.9408162-9.086958 1.3305728-18.2444963-1.9578901-24.4043234-8.7673893-1.4513321-1.6037188-2.9036506-3.2090135-4.3549826-4.81273231-7.0660955-7.80877053-17.9752709-10.9030318-28.0905128-7.96687322-10.1142553 2.93773454-17.6557059 11.38901493-19.4154391 21.76022693-.362444 2.1314092-.7233105 4.2618343-1.0857545 6.3932435-1.5340554 9.0427612-7.4909587 16.7192893-15.8750196 20.4622777-1.9751098.8814204-3.9517971 1.7638247-5.926907 2.6452451');
  // The same shape, filled out at the lower left so no shading shows on that side
  const BODY = new Path2D('m16.26 51.89c-9.62 4.29 -15.93 13.7 -16.25 24.21 -0.32 10.51 1.15 27 10.49 31.89 1.92 1 3.84 2.01 5.75 3.01 8.14 4.26 17.86 5.58 18.84 14.7 0.23 2.15 0.46 4.3 0.69 6.45 1.12 10.46 8.13 19.37 18.05 22.93 9.92 3.56 20.99 1.15 28.53 -6.2 1.55 -1.51 3.09 -3.02 4.64 -4.53 6.56 -6.41 15.91 -9.12 24.89 -7.23 2.12 0.45 4.24 0.89 6.35 1.34 10.31 2.17 20.95 -1.73 27.4 -10.04 6.45 -8.31 7.57 -19.58 2.89 -29.01 -0.96 -1.94 -1.92 -3.87 -2.88 -5.81 -4.08 -8.22 -3.79 -17.93 0.79 -25.88 1.08 -1.87 2.16 -3.75 3.24 -5.62 5.25 -9.12 4.82 -20.43 -1.11 -29.13 -5.93 -8.7 -16.31 -13.26 -26.74 -11.73 -2.14 0.31 -4.28 0.63 -6.42 0.94 -9.09 1.33 -18.24 -1.96 -24.4 -8.77 -1.45 -1.6 -2.9 -3.21 -4.35 -4.81 -7.07 -7.81 -17.98 -10.9 -28.09 -7.97 -10.11 2.94 -17.66 11.39 -19.42 21.76 -0.36 2.13 -0.72 4.26 -1.09 6.39 -1.53 9.04 -7.49 16.72 -15.88 20.46 -1.98 0.88 -3.95 1.76 -5.93 2.65z');
  const SPRITES = [1, 2, 3].map(() => document.createElement('canvas'));
  // Draws onto the same three canvases, so popcorn already on screen changes too
  const drawKernels = (folds = '', thick = 0) => [['#fff6dc', '#e9b44a'], ['#f8ecd0', '#dba23a'], ['#fffbee', '#efc060']].forEach(([body, shade], i) => {
    const art = SPRITES[i];
    art.width = art.height = 170;
    const c = art.getContext('2d');
    c.translate(8, 6);
    c.fillStyle = shade;
    c.fill(SHAPE);
    c.strokeStyle = '#b87a1e'; // a thin edge, so it shows up on light colors
    c.lineWidth = 7;
    c.lineJoin = c.lineCap = 'round';
    c.stroke(SHAPE);
    c.clip(SHAPE);
    c.translate(-9, -11);
    c.fillStyle = body;
    c.fill(BODY);
    c.translate(9, 11);
    c.strokeStyle = c.fillStyle = shade;
    c.lineWidth = thick;
    c.globalAlpha = thick ? 1 : .45;
    thick ? c.stroke(new Path2D(folds)) : c.fill(new Path2D(folds));
  });
  drawKernels();

  let kernels = [], flecks = [], box, ledge, ledges = [];
  function measure() {
    box = section.getBoundingClientRect();
    // Popcorn lands on the top of each of these, inside the bitten corners
    const tops = strip2() ? stats.slice(0, 2) : stats;
    ledges = [...tops, ...posters].map((el) => {
      const r = el.getBoundingClientRect(), stat = el.classList.contains('stat');
      const tilt = stat ? parseFloat(el.style.getPropertyValue('--sr')) || 0 : 0;
      return {
        stat,
        left: r.left - box.left + (stat && el !== tops[0] ? 0 : 16),
        right: r.right - box.left - (stat && el !== tops[tops.length - 1] ? 0 : 16),
        middle: r.left + r.width / 2 - box.left,
        top: r.top + r.height / 2 - el.offsetHeight / 2 - box.top,
        slope: Math.tan(tilt * rad)
      };
    });
    const s = strip.getBoundingClientRect();
    ledge = { left: s.left - box.left + 16, right: s.right - box.left - 16, top: s.top - box.top };
    const sharp = Math.min(2, devicePixelRatio || 1);
    const w = Math.round(box.width * sharp), h = Math.round(box.height * sharp);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    draw.setTransform(sharp, 0, 0, sharp, 0, 0);
  }
  function burst(x, y, count, { up = 620, side = 260, spread = 0, over = .12 } = {}) {
    if (still.matches) return;
    for (let i = 0; i < count; i++) {
      kernels.push({
        x: x + random(-spread, spread), y, vx: random(-side, side), vy: -random(up * .35, up),
        r: random(0, 360), spin: random(-420, 420), size: random(.7, 1.3), art: SPRITES[i % 3],
        wait: random(0, over), age: 0, rest: 0, sink: random(-2, 9), popped: false
      });
    }
    if (kernels.length > MOST) kernels.splice(0, kernels.length - MOST);
    run();
  }
  function fleck(x, y, paper) {
    if (still.matches) return;
    const look = getComputedStyle(section);
    const colors = paper ? [look.getPropertyValue(paper), look.getPropertyValue(paper)] : [look.getPropertyValue('--rank'), look.getPropertyValue('--card')];
    for (let i = 0; i < 3; i++) flecks.push({ x, y, vx: random(-70, 70), vy: random(-90, 30), age: 0, color: colors[i % 2], size: random(2, 4.5), r: random(0, 7) });
  }
  function moveKernel(k, dt) {
    if ((k.wait -= dt) > 0) return true;
    if (!k.popped) { k.popped = true; pop(); }
    k.age += dt;
    if (k.rest) return (k.rest += dt) < REST + 1;
    const half = SETTINGS.size * k.size * .42;
    const before = k.y;
    k.vy += SETTINGS.gravity * dt;
    k.x += k.vx * dt;
    k.y += k.vy * dt;
    k.r += k.spin * dt;
    if (k.x < half || k.x > box.width - half) { k.x = clamp(k.x, half, box.width - half); k.vx *= -.6; }
    let floor = box.height - half + k.sink * .4;
    for (const l of ledges) {
      if (l.stat && k.through) continue;
      const top = l.top + l.slope * (k.x - l.middle) - half + k.sink * .6;
      if (k.x > l.left && k.x < l.right && before <= top + (l.stat ? 12 : 1)) floor = Math.min(floor, top);
    }
    if (k.y >= floor && k.vy > 0) {
      k.y = floor;
      if (k.vy < 130) { k.rest = .001; return true; }
      k.vy *= -random(.28, .48);
      k.vx *= .7;
      k.spin *= .55;
    }
    return true;
  }
  function paint() {
    draw.clearRect(0, 0, box.width, box.height);
    for (const k of kernels) {
      if (k.wait > 0) continue;
      const grow = clamp(k.age / .13, 0, 1);
      const puff = grow < 1 ? .25 + .95 * grow : 1 + .2 * Math.max(0, 1 - (k.age - .13) / .1);
      const size = SETTINGS.size * k.size * puff;
      draw.save();
      draw.globalAlpha = clamp(REST + 1 - k.rest, 0, 1);
      draw.translate(k.x, k.y);
      draw.rotate(k.r * rad);
      if (grow < .35) {
        draw.fillStyle = '#e39a22';
        draw.beginPath();
        draw.ellipse(0, 0, size * .5, size * .38, 0, 0, 7);
        draw.fill();
      } else draw.drawImage(k.art, -size / 2, -size / 2, size, size);
      draw.restore();
    }
    for (const f of flecks) {
      draw.save();
      draw.globalAlpha = 1 - f.age / .7;
      draw.translate(f.x, f.y);
      draw.rotate(f.r);
      draw.fillStyle = f.color;
      draw.fillRect(-f.size / 2, -f.size / 2, f.size, f.size * .6);
      draw.restore();
    }
  }

  /* Stubs. Each is joined, held by the perforation while it tears, or loose. */
  const stubs = [...section.querySelectorAll('.stub')].map((el) => ({ el, x: 0, y: 0, r: 0, vx: 0, vy: 0, tear: 0, count: 0, side: 1, loose: false, held: false, dragged: false, move: null }));
  function place(s) {
    s.el.style.setProperty('--x', s.x.toFixed(2) + 'px');
    s.el.style.setProperty('--y', s.y.toFixed(2) + 'px');
    s.el.style.setProperty('--r', s.r.toFixed(2) + 'deg');
  }
  // Swings on the last perforation: side 1 opens from the left and hinges on the right
  function hinge(s, tear) {
    const w = (s.el.offsetWidth / 2 - 27) * s.side, h = s.el.offsetHeight / 2;
    s.tear = tear;
    s.r = -s.side * SWING * tear;
    const cos = Math.cos(s.r * rad), sin = Math.sin(s.r * rad);
    s.x = (-w * cos - h * sin) + w;
    s.y = (-w * sin + h * cos) - h;
    const count = Math.floor(tear * TEARS);
    if (count > s.count) {
      const at = seam(s);
      tick();
      fleck(at.x - s.side * (at.w / 2 - at.w * count / TEARS), at.y);
      run();
    }
    s.count = count;
  }
  function seam(s) {
    const r = s.el.parentNode.getBoundingClientRect();
    box = section.getBoundingClientRect();
    return { x: r.left + r.width / 2 - box.left, y: r.top - box.top + s.el.offsetTop, w: r.width };
  }
  function label(s) {
    s.el.classList.toggle('torn', s.loose);
    s.el.querySelector('.stub-action').textContent = s.loose ? '. Stick this stub back on' : '. Rip this stub off';
  }
  function free(s) {
    s.loose = true;
    s.tear = 1;
    label(s);
    snap();
    const at = seam(s);
    burst(at.x, at.y, SETTINGS.handful, { spread: at.w * .42 });
    if (navigator.vibrate) navigator.vibrate(12);
    if (stubs.every((o) => o.loose)) setTimeout(finale, 380);
  }
  function finale() {
    measure();
    const spots = 9;
    for (let i = 0; i < spots; i++) burst(ledge.left + (ledge.right - ledge.left) * (i + .5) / spots, ledge.top - 4, Math.round(SETTINGS.finale / spots), { up: Math.sqrt(2 * SETTINGS.gravity * ledge.top) * .95, side: 190, spread: 40, over: 1.3 });
  }
  function glide(s, to, time, ease, done) {
    const from = { x: s.x, y: s.y, r: s.r };
    if (still.matches) { Object.assign(s, to); place(s); done && done(); return; }
    let t = 0;
    s.vx = s.vy = 0;
    s.move = (dt) => {
      t = Math.min(1, t + dt / time);
      const e = ease(t);
      for (const key of ['x', 'y', 'r']) s[key] = from[key] + (to[key] - from[key]) * e;
      if (t === 1) { s.move = null; done && done(); }
    };
    run();
  }
  const soft = (t) => 1 - Math.pow(1 - t, 3);
  const bouncy = (t) => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2);
  function rip(s) {
    s.side = s.el.closest('li').matches(':nth-child(even)') ? -1 : 1;
    const land = () => glide(s, { x: s.side * -8, y: 30, r: -s.side * random(4, 9) }, .4, bouncy);
    if (still.matches) { free(s); land(); return; }
    let t = 0;
    s.move = (dt) => {
      t = Math.min(1, t + dt / .3);
      hinge(s, t * t);
      if (t === 1) { s.move = null; free(s); land(); }
    };
    run();
  }
  function mend(s) {
    s.loose = false;
    s.tear = s.count = 0;
    label(s);
    glide(s, { x: 0, y: 0, r: 0 }, .32, soft, stick);
  }
  function moveStub(s, dt) {
    if (s.move) { s.move(dt); place(s); return true; }
    if (s.held) {
      if (s.loose) { s.r += (clamp(s.vx * .018, -22, 22) - s.r) * Math.min(1, dt * 9); s.vx *= Math.exp(-dt * 7); place(s); }
      return s.loose;
    }
    if (!s.loose || Math.hypot(s.vx, s.vy) < 8) return false;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.r += s.vx * .07 * dt;
    s.vx *= Math.exp(-dt * 4);
    s.vy *= Math.exp(-dt * 4);
    const home = seam(s), w = home.w / 2, h = s.el.offsetHeight;
    if (home.x + s.x < w || home.x + s.x > box.width - w) { s.x = clamp(home.x + s.x, w, box.width - w) - home.x; s.vx *= -.55; }
    if (home.y + s.y < 0 || home.y + s.y > box.height - h) { s.y = clamp(home.y + s.y, 0, box.height - h) - home.y; s.vy *= -.55; }
    place(s);
    return true;
  }

  stubs.forEach((s) => {
    let start, last;
    s.el.addEventListener('pointerdown', (e) => {
      s.dragged = false;
      if (e.button || s.move) return;
      wake();
      s.el.setPointerCapture(e.pointerId);
      const r = s.el.getBoundingClientRect();
      start = { px: e.clientX, py: e.clientY, x: s.x, y: s.y };
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      s.vx = s.vy = 0;
      if (!s.loose) s.side = e.clientX < r.left + r.width / 2 ? 1 : -1;
      s.held = true;
    });
    s.el.addEventListener('pointermove', (e) => {
      if (!s.held) return;
      const dx = e.clientX - start.px, dy = e.clientY - start.py;
      if (!s.dragged && Math.hypot(dx, dy) < 6) return;
      s.dragged = true;
      s.el.classList.add('held');
      const dt = Math.max(1, e.timeStamp - last.t) / 1000;
      s.vx = s.vx * .6 + (e.clientX - last.x) / dt * .4;
      s.vy = s.vy * .6 + (e.clientY - last.y) / dt * .4;
      last = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      if (s.loose) {
        s.x = start.x + dx;
        s.y = start.y + dy;
      } else {
        const pull = Math.max(0, dy) + Math.abs(dx) * .7;
        hinge(s, clamp(pull / SETTINGS.pull, 0, 1));
        if (s.tear === 1) { free(s); start = { px: e.clientX, py: e.clientY, x: s.x, y: s.y }; }
      }
      place(s);
      run();
    });
    const drop = (e) => {
      if (!s.held) return;
      s.held = false;
      s.el.classList.remove('held');
      if (s.loose) {
        if (e.timeStamp - last.t > 80 || still.matches) s.vx = s.vy = 0;
        s.vx = clamp(s.vx, -1100, 1100);
        s.vy = clamp(s.vy, -1100, 1100);
      } else if (s.tear) {
        s.count = s.tear = 0;
        glide(s, { x: 0, y: 0, r: 0 }, .25, soft);
      }
      run();
    };
    s.el.addEventListener('pointerup', drop);
    s.el.addEventListener('pointercancel', drop);
    s.el.addEventListener('click', (e) => {
      if (e.detail && s.dragged) return;
      if (s.move) return;
      wake();
      s.loose ? mend(s) : rip(s);
    });
  });

  /* The dashed lines in the stats. Drag along one to cut it, or click to have it cut for you.
     Click a gap to tape it back together. */
  const SNIPS = 8;
  let settled = 0; // the popcorn follows the pieces until then
  const lines = [...strip.querySelectorAll('.cut')].map((el, i) => ({ el, i, cut: 0, snips: 0, done: false, held: false, dragged: false, move: null }));
  const flat = (l) => strip2() && l.i === 1;
  function name(l) {
    const two = strip2();
    const text = (n) => stats[n].querySelector('b').textContent;
    const where = flat(l) ? 'between the two rows of stats' : `between ${text(l.i)} and ${text(l.i + 1)}`;
    l.el.setAttribute('aria-label', (l.done ? 'Tape back together ' : 'Cut the line ') + where);
  }
  // Pieces that are still joined move as one, so this works out the groups and tilts each as a whole
  function arrange() {
    const two = strip2();
    const joins = two ? [[0, 1, 0], [0, 2, 1], [1, 3, 1], [2, 3, 2]] : [[0, 1, 0], [1, 2, 1], [2, 3, 2]];
    const group = [0, 1, 2, 3];
    for (const [a, b, n] of joins) if (!lines[n].done) { const from = group[b], to = group[a]; group.forEach((g, i) => { if (g === from) group[i] = to; }); }
    const ids = [...new Set(group)];
    const room = strip.getBoundingClientRect().left - section.getBoundingClientRect().left - 5;
    const gap = Math.min(SETTINGS.drift, two ? room * 1.4 : room / 1.5);
    const middle = { x: strip.offsetWidth / 2, y: strip.offsetHeight / 2 };
    const groups = ids.map((id, i) => {
      const members = stats.filter((_, n) => group[n] === id);
      const left = Math.min(...members.map((m) => m.offsetLeft)), right = Math.max(...members.map((m) => m.offsetLeft + m.offsetWidth));
      const top = Math.min(...members.map((m) => m.offsetTop)), bottom = Math.max(...members.map((m) => m.offsetTop + m.offsetHeight));
      const x = (left + right) / 2, y = (top + bottom) / 2;
      const loose = ids.length > 1;
      const side = (n) => Math.abs(n) < 4 ? 0 : Math.sign(n);
      return {
        x, y,
        r: loose ? (i % 2 ? 1 : -1) * Math.min(3.2, (two ? 4 : 8) / ((right - left) / 2) / rad) : 0,
        sx: two ? side(x - middle.x) * gap / 2 : (i - (ids.length - 1) / 2) * gap,
        sy: two ? side(y - middle.y) * gap / 2 : loose ? (i % 2 ? 5 : 1) : 0
      };
    });
    const put = (el, g, x, y) => {
      const a = g.r * rad, dx = x - g.x, dy = y - g.y;
      el.style.setProperty('--sx', (g.sx + dx * Math.cos(a) - dy * Math.sin(a) - dx).toFixed(2) + 'px');
      el.style.setProperty('--sy', (g.sy + dx * Math.sin(a) + dy * Math.cos(a) - dy).toFixed(2) + 'px');
      el.style.setProperty('--sr', g.r.toFixed(3) + 'deg');
    };
    const of = (n) => groups[ids.indexOf(group[n])];
    stats.forEach((el, n) => put(el, of(n), el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2));
    lines.forEach((l) => {
      if (!l.cut) l.el.classList.toggle('upward', !flat(l));
      const x = l.el.offsetLeft + l.el.offsetWidth / 2, y = l.el.offsetTop + l.el.offsetHeight / 2;
      const a = of(two && l.i === 2 ? 2 : l.i), b = of(two && l.i === 1 ? 3 : l.i + 1);
      const apart = l.done && a !== b;
      l.el.classList.toggle('apart', apart);
      put(l.el, apart ? { x, y, r: 0, sx: (a.sx + b.sx) / 2, sy: (a.sy + b.sy) / 2 } : a, x, y);
      name(l);
    });
    settled = performance.now() + 700;
  }
  // Everything lying on the strip jumps, and what was over the cut falls through
  function shake(at) {
    for (const k of kernels) {
      if (!k.rest || Math.abs(k.y - ledge.top) > 40) continue;
      k.rest = 0;
      k.vy = -random(60, 230);
      k.vx = random(-50, 50);
      k.spin = random(-200, 200);
      if (at !== null && Math.abs(k.x - at) < 42) { k.through = true; k.vx = (at - k.x) * 2.5; }
    }
  }
  function spot(l, cut) {
    const r = l.el.getBoundingClientRect();
    box = section.getBoundingClientRect();
    const along = l.el.classList.contains('upward') ? 1 - cut : cut;
    return flat(l)
      ? { x: r.left + 12 + (r.width - 24) * along - box.left, y: r.top + r.height / 2 - box.top }
      : { x: r.left + r.width / 2 - box.left, y: r.top + 18 + (r.height - 36) * along - box.top };
  }
  function cutTo(l, cut) {
    if (cut <= l.cut) return;
    l.cut = cut;
    l.el.style.setProperty('--cut', cut.toFixed(3));
    const snips = Math.ceil(cut * SNIPS);
    if (snips > l.snips) {
      snip();
      l.el.classList.toggle('shut', snips % 2 === 1);
      const at = spot(l, cut);
      fleck(at.x, at.y, '--strip');
      run();
    }
    l.snips = snips;
    if (cut < 1) return;
    l.done = true;
    l.el.classList.remove('taped', 'shut', 'cutting');
    measure();
    shake(flat(l) ? null : spot(l, 0).x);
    arrange();
    if (lines.every((o) => o.done)) setTimeout(encore, 450);
    run();
  }
  // All three cut: the pieces hop, and popcorn shoots out of the gaps
  function encore() {
    if (!lines.every((o) => o.done)) return;
    measure();
    shake(null);
    strip.classList.remove('hop');
    void strip.offsetWidth;
    strip.classList.add('hop');
    lines.filter((l) => !flat(l)).forEach((l) => burst(spot(l, 0).x, ledge.top + (l.i === 2 && strip2() ? strip.offsetHeight / 2 : 10), Math.round(SETTINGS.finale / 5), { up: 900, side: 150, over: .5 }));
  }
  function autoCut(l) {
    if (still.matches) { cutTo(l, 1); return; }
    l.el.classList.add('cutting');
    let t = l.cut;
    l.move = (dt) => { t = Math.min(1, t + dt / .55); if (t === 1) l.move = null; cutTo(l, t); };
    run();
  }
  function mendLine(l) {
    l.done = false;
    l.cut = l.snips = 0;
    l.el.style.setProperty('--cut', 0);
    l.el.classList.add('taped');
    measure();
    shake(null);
    tape();
    arrange();
    run();
  }
  lines.forEach((l) => {
    let start;
    const along = (e) => {
      const r = l.el.getBoundingClientRect();
      return flat(l) ? (e.clientX - r.left - 12) / (r.width - 24) : (e.clientY - r.top - 18) / (r.height - 36);
    };
    l.el.addEventListener('pointerdown', (e) => {
      l.dragged = false;
      if (e.button || l.move || l.done) return;
      wake();
      l.el.setPointerCapture(e.pointerId);
      start = { x: e.clientX, y: e.clientY, at: along(e) };
      l.held = true;
    });
    l.el.addEventListener('pointermove', (e) => {
      if (!l.held || l.done) return;
      if (!l.dragged && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 6) return;
      const at = along(e);
      // A fresh cut can start from either end
      if (!l.dragged && !l.cut) l.el.classList.toggle('upward', flat(l) ? start.at > .5 && at < start.at : !(start.at < .5 && at > start.at));
      l.dragged = true;
      const cut = l.el.classList.contains('upward') ? 1 - at : at;
      cutTo(l, cut > .95 ? 1 : clamp(cut, 0, 1));
    });
    const drop = () => { l.held = false; l.el.classList.remove('shut'); };
    l.el.addEventListener('pointerup', drop);
    l.el.addEventListener('pointercancel', drop);
    l.el.addEventListener('click', (e) => {
      if ((e.detail && l.dragged) || l.move) return;
      wake();
      l.done ? mendLine(l) : autoCut(l);
    });
  });

  /* Press or drag on the background to pop corn. Touch only pops on a tap, so the page still scrolls. */
  let trail = null;
  section.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    section.classList.add('busy');
    if (e.target.closest('.stub, .cut') || e.pointerType === 'touch') return;
    wake();
    measure();
    trail = { x: e.clientX, y: e.clientY };
    burst(e.clientX - box.left, e.clientY - box.top, 5, { up: 480, side: 170 });
  });
  addEventListener('pointermove', (e) => {
    if (!trail) return;
    box = section.getBoundingClientRect();
    const far = Math.hypot(e.clientX - trail.x, e.clientY - trail.y);
    const count = Math.min(12, Math.floor(far / SETTINGS.trail));
    for (let i = 1; i <= count; i++) burst(trail.x + (e.clientX - trail.x) * i / count - box.left, trail.y + (e.clientY - trail.y) * i / count - box.top, 1, { up: 420, side: 130, over: .08 });
    if (count) trail = { x: e.clientX, y: e.clientY };
  });
  const lift = () => { trail = null; section.classList.remove('busy'); };
  addEventListener('pointerup', lift);
  addEventListener('pointercancel', lift);
  section.addEventListener('click', (e) => {
    if (e.pointerType !== 'touch' || e.target.closest('.stub, .cut')) return;
    wake();
    measure();
    burst(e.clientX - box.left, e.clientY - box.top, 7, { up: 480, side: 170 });
  });

  /* One loop, which stops when nothing is moving */
  let frame = 0, then = 0;
  function run() {
    if (frame) return;
    measure();
    then = performance.now();
    frame = requestAnimationFrame(step);
  }
  function step(now) {
    const dt = clamp((now - then) / 1000, 0, .033);
    then = now;
    let busy = false;
    for (const s of stubs) busy = moveStub(s, dt) || busy;
    for (const l of lines) if (l.move) { l.move(dt); busy = true; }
    if (now < settled) { measure(); busy = true; }
    kernels = kernels.filter((k) => moveKernel(k, dt));
    flecks = flecks.filter((f) => { f.age += dt; f.vy += 500 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.r += 6 * dt; return f.age < .7; });
    paint();
    frame = busy || kernels.length || flecks.length ? requestAnimationFrame(step) : 0;
  }
  let wide = 0;
  new ResizeObserver(() => { measure(); if (box.width !== wide) { kernels = []; arrange(); } wide = box.width; paint(); }).observe(section);

  stubs.forEach(label);

  // For the debug controls
  window.movieTickets = {
    section, settings: SETTINGS, drawKernels, finale,
    wake, // turns the sound on, which needs a click
    redraw() { measure(); arrange(); run(); },
    mendStubs: () => stubs.forEach((s) => s.loose && !s.move && mend(s)),
    mendStats: () => lines.forEach((l) => l.done && mendLine(l))
  };
})();
