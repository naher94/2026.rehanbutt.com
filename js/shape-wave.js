/*
 * Field of small shapes behind the footer. They swell around the pointer, and a
 * ring ripples out when the footer scrolls into view, its background is clicked, or
 * ⌘N or Ctrl+N is pressed.
 *
 * Based on "Shape Wave" by Stijn Van Minnebruggen (MIT)
 * https://codepen.io/donotfold/pen/yyapzOP
 */
(function () {
  const canvas = document.querySelector('.shape-field');
  if (!canvas) return;
  const footer = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const GAP = 30;
  const GAP_SMALL = 24;        // below 640px wide
  const MIN_SCALE = 0.09;      // how small a shape gets
  const REST_CENTER = 0.12;    // how much shapes swell on their own behind the text
  const REST_EDGE = 0.9;       // and at the edges
  const POINTER_RADIUS = 0.3;  // of the smaller window side
  const WAVE_SPEED = 1200;     // px per second
  const WAVE_WIDTH = 180;      // px
  const SOLIDS = ['#22c55e', '#06b6d4', '#f97316', '#ef4444', '#facc15', '#ec4899', '#9ca3af', '#a78bfa', '#60a5fa', '#34d399'];
  const GRADIENTS = [['#6366f1', '#3b82f6'], ['#06b6d4', '#6366f1'], ['#22c55e', '#06b6d4'], ['#f97316', '#ef4444'], ['#8b5cf6', '#06b6d4'], ['#3b82f6', '#8b5cf6'], ['#34d399', '#3b82f6']];

  let width = 0, height = 0, ratio = 1;
  let shapes = [];
  let waves = [];
  let pointer = { x: 0, y: 0, activity: 0 };
  let revealed = false;  // the edges only fill in once the first ripple has passed them
  let visible = false;
  let inView = false;    // enough of the footer to react to the keyboard
  let frame = 0, lastTime = 0;

  const smoothstep = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

  // Repeatable random numbers, so a shape keeps its look when the window is resized
  function randomFor(col, row) {
    let seed = (col * 73856093) ^ (row * 19349663);
    return () => {
      seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Paths have a radius of 1 and are scaled when drawn
  function makePath(random) {
    const path = new Path2D();
    const kind = Math.floor(random() * 4); // half of them are stars
    if (kind === 0) {
      path.arc(0, 0, 1, 0, Math.PI * 2);
    } else if (kind === 1) {
      path.arc(-0.55, 0, 0.45, Math.PI / 2, Math.PI * 1.5);
      path.arc(0.55, 0, 0.45, -Math.PI / 2, Math.PI / 2);
      path.closePath();
    } else {
      const points = 4 + Math.floor(random() * 7);
      const inner = 0.1 + random() * 0.4;
      for (let i = 0; i < points * 2; i++) {
        const r = i % 2 ? inner : 1;
        const angle = (i * Math.PI) / points;
        path.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
      }
      path.closePath();
    }
    return path;
  }

  function makeFill(random) {
    if (random() < 0.5) return SOLIDS[Math.floor(random() * SOLIDS.length)];
    const colors = GRADIENTS[Math.floor(random() * GRADIENTS.length)];
    const gradient = ctx.createLinearGradient(-1, -1, 1, 1);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(1, colors[1]);
    return gradient;
  }

  // Quiet behind the text, full towards the edges of the longer side
  function restingSwell(x, y) {
    const nx = Math.abs(x / width - 0.5) * 2;
    const ny = Math.abs(y / height - 0.5) * 2;
    const distance = width >= height ? Math.hypot(nx, ny * 0.35) : Math.hypot(nx * 0.35, ny);
    return REST_CENTER + (REST_EDGE - REST_CENTER) * smoothstep((distance - 0.35) / 0.6);
  }

  function build() {
    width = footer.clientWidth;
    height = footer.clientHeight;
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);

    const gap = width < 640 ? GAP_SMALL : GAP;
    const cols = Math.ceil(width / gap);
    const rows = Math.ceil(height / gap);
    const left = (width - (cols - 1) * gap) / 2;
    const top = (height - (rows - 1) * gap) / 2;
    shapes = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const random = randomFor(col + 1, row + 1);
        const x = left + col * gap;
        const y = top + row * gap;
        const rest = restingSwell(x, y);
        shapes.push({
          x, y, rest,
          swell: revealed ? rest : 0,
          radius: gap * 0.19,
          maxScale: 1 + random() * 2,
          angle: random() * Math.PI * 2,
          path: makePath(random),
          fill: makeFill(random)
        });
      }
    }
    draw();
  }

  function draw() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const shape of shapes) {
      const size = shape.radius * (MIN_SCALE + (shape.maxScale - MIN_SCALE) * shape.swell) * ratio;
      const cos = Math.cos(shape.angle) * size;
      const sin = Math.sin(shape.angle) * size;
      ctx.setTransform(cos, sin, -sin, cos, shape.x * ratio, shape.y * ratio);
      ctx.fillStyle = shape.fill;
      ctx.fill(shape.path);
    }
  }

  function tick(time) {
    const delta = Math.min(0.05, (time - lastTime) / 1000);
    lastTime = time;

    const pointerRadius = Math.min(window.innerWidth, window.innerHeight) * POINTER_RADIUS;
    const reach = Math.hypot(width, height) + WAVE_WIDTH;
    pointer.activity *= Math.pow(0.93, delta * 60);
    if (pointer.activity < 0.005) pointer.activity = 0;
    waves.forEach((wave) => { wave.radius += WAVE_SPEED * delta; });
    waves = waves.filter((wave) => {
      if (wave.radius < reach) return true;
      if (wave.reveals) revealed = true;
      return false;
    });

    const easeIn = 1 - Math.exp(-delta * 16);
    const easeOut = 1 - Math.exp(-delta * 5);
    let moving = waves.length > 0 || pointer.activity > 0;
    for (const shape of shapes) {
      let push = 0;
      let rest = revealed ? shape.rest : 0;
      if (pointer.activity) {
        const distance = Math.hypot(shape.x - pointer.x, shape.y - pointer.y);
        push = smoothstep(1 - distance / pointerRadius) * pointer.activity;
      }
      for (const wave of waves) {
        const distance = Math.hypot(shape.x - wave.x, shape.y - wave.y);
        push = Math.max(push, smoothstep(1 - Math.abs(distance - wave.radius) / WAVE_WIDTH));
        if (wave.reveals && distance < wave.radius) rest = shape.rest;
      }
      const change = Math.max(rest, push) - shape.swell;
      if (Math.abs(change) > 0.002) moving = true;
      shape.swell += change * (change > 0 ? easeIn : easeOut);
    }
    draw();
    frame = moving && visible ? requestAnimationFrame(tick) : 0;
  }

  function start() {
    if (frame || !visible) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function ripple(x, y, reveals) {
    waves.push({ x, y, radius: 0, reveals });
    start();
  }

  // A ripple someone asked for, which also gets a sound
  function firework(x, y) {
    ripple(x, y, false);
    window.fireworks.play((x / width) * 2 - 1);
  }

  function showStill() {
    revealed = true;
    waves = [];
    pointer.activity = 0;
    shapes.forEach((shape) => { shape.swell = shape.rest; });
    draw();
  }

  function position(event) {
    const box = footer.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  }

  footer.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches) return;
    pointer = Object.assign(position(event), { activity: 1 });
    start();
  });

  footer.addEventListener('click', (event) => {
    if (reducedMotion.matches || event.target.closest('.key, .footer-bar')) return;
    const { x, y } = position(event);
    firework(x, y);
  });

  // The keys in "Happy ⌘N Year". Most browsers keep ⌘N, and Ctrl+N on Windows, for opening
  // a new window and never tell the page, so Ctrl+N on a Mac is the dependable one.
  document.addEventListener('keydown', (event) => {
    if (!inView || reducedMotion.matches || event.key.toLowerCase() !== 'n') return;
    if (event.metaKey === event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.target.closest('input, textarea, select, [contenteditable]')) return;
    event.preventDefault();
    if (event.repeat) return;
    const keys = footer.querySelector('.keys').getBoundingClientRect();
    const { x, y } = position({ clientX: keys.left + keys.width / 2, clientY: keys.top + keys.height / 2 });
    firework(x, y);
  });

  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) showStill(); });

  if (reducedMotion.matches) revealed = true;
  new ResizeObserver(build).observe(footer);

  // Only animates while the footer is on screen
  new IntersectionObserver((entries) => {
    const entry = entries[entries.length - 1];
    visible = entry.isIntersecting;
    inView = entry.intersectionRatio >= 0.25;
    if (!visible || reducedMotion.matches) return;
    if (!revealed && !waves.length && inView) {
      ripple(width / 2, height / 2, true);
    } else {
      start();
    }
  }, { threshold: [0, 0.25] }).observe(footer);
})();
