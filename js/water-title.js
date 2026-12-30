/*
 * Fills the header title with moving contour lines. The water swells around the
 * pointer and ripples when the title is clicked.
 *
 * Based on "Three.js Animated Water Inside Text" by Margarita (MIT), without Three.js
 * https://codepen.io/Margarita-the-solid/pen/LERyLvw
 *
 * Add ?debug to the address for live controls (js/water-title-debug.js).
 */
(function () {
  // TODO: scale maxLine down on small screens. It's the same number of pixels at every
  // size, so on phones the thickest lines cut into the smaller "Twenty" letters.

  // "Copy settings" in the debug panel gives you a replacement for this block
  const SETTINGS = {
    density: 16.1,     // how many lines
    speed: 0.05,
    turbulence: 1,
    lineWidth: 0.17,
    maxLine: 21,       // thickest a line can get, in pixels, so calm water doesn't blot out letters
    zoom: 1.05,        // size of the waves
    swell: 1.7,        // strength around the pointer
    ripple: 1.2,       // strength of a click
    fill: null,        // null follows --water-fill and --water-line in _sass/header.scss
    line: null,
    background: null   // behind the whole header
  };
  const RIPPLES = 4;   // most ripples at once

  const title = document.querySelector('.water-title');
  if (!title) return;
  const canvas = title.querySelector('canvas');
  const words = [...title.querySelectorAll('.word')];
  const gl = canvas.getContext('webgl2', { antialias: false, premultipliedAlpha: true });
  if (!gl) return; // the plain text stays

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const darkMode = window.matchMedia('(prefers-color-scheme: dark)');

  const VERTEX = `#version 300 es
    void main() {
      vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
      gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
    }`;

  const FRAGMENT = `#version 300 es
    precision highp float;
    uniform vec2 uSize;        // canvas size in pixels
    uniform float uScale;      // pixels to wave units
    uniform float uTime;
    uniform float uDensity, uTurbulence, uLineWidth, uMaxLine, uSwell, uRipple;
    uniform vec2 uPointer;     // in pixels
    uniform vec4 uRipples[${RIPPLES}]; // x, y, age (negative when unused), ring travel
    uniform vec3 uFill, uLine;
    uniform sampler2D uMask;
    out vec4 color;

    void main() {
      float mask = texture(uMask, gl_FragCoord.xy / uSize).a;
      vec2 p = gl_FragCoord.xy * uScale;
      float t = uTime;

      float h = 0.0;
      h += 1.00 * sin( 2.4 * p.x + 0.9 * p.y + t * 1.15);
      h += 0.82 * sin(-1.3 * p.x + 2.6 * p.y - t * 0.87 + 1.5708);
      h += 0.65 * sin( 1.7 * p.x - 2.0 * p.y + t * 1.41 + 3.1416);
      h += 0.70 * sin(-2.8 * p.x - 1.2 * p.y - t * 0.66 + 0.8);
      h += 0.50 * sin( 0.9 * p.x + 3.1 * p.y + t * 1.05 + 2.3);
      h += 0.38 * sin( 3.2 * p.x + 0.7 * p.y - t * 1.23 + 4.7);
      h += 0.30 * sin(-1.0 * p.x - 2.4 * p.y + t * 1.56 + 5.5);
      h += 0.28 * sin( 2.1 * p.x + 1.7 * p.y + t * 0.54 + 1.1);

      // Folds the water back into itself
      h += uTurbulence * 0.35 * sin( 5.6 * p.x + 4.4 * p.y + t * 1.1 + h * 0.8);
      h += uTurbulence * 0.18 * sin( 8.3 * p.x - 7.0 * p.y - t * 0.9 + h * 1.3);
      h += uTurbulence * 0.10 * sin(12.0 * p.x + 9.5 * p.y + t * 1.6 + h * 1.8);

      float away = length(p - uPointer * uScale);
      h += uSwell * exp(-away * 2.5) * sin(away * 9.0 - t * 5.0);

      for (int i = 0; i < ${RIPPLES}; i++) {
        vec4 r = uRipples[i];
        if (r.z < 0.0) continue;
        float d = length(p - r.xy * uScale);
        h += uRipple * exp(-r.z * 1.1 - d * 2.2) * sin(d * 7.0 - r.w * 9.0);
      }

      float phase = h * uDensity * 0.5;
      float band = abs(fract(phase + 0.5) - 0.5) * 2.0;
      float slope = length(vec2(dFdx(phase), dFdy(phase))) * 2.0; // change in band per pixel
      float soft = max(slope * 0.75, 0.0001);
      float width = min(uLineWidth, slope * uMaxLine * 0.5);
      float onLine = 1.0 - smoothstep(width - soft, width + soft, band);
      color = vec4(mix(uFill, uLine, onLine) * mask, mask);
    }`;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    return shader;
  }

  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindVertexArray(gl.createVertexArray());

  const uniforms = {};
  ['uSize', 'uScale', 'uTime', 'uDensity', 'uTurbulence', 'uLineWidth', 'uMaxLine', 'uSwell', 'uRipple', 'uPointer', 'uRipples', 'uFill', 'uLine']
    .forEach((name) => { uniforms[name] = gl.getUniformLocation(program, name); });

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const mask = document.createElement('canvas');
  const ink = mask.getContext('2d');
  const swatch = document.createElement('canvas').getContext('2d');

  let ratio = 1, cssWidth = 0;
  let time = 8;              // a good looking frame to start on, or to stay on
  let clock = 0, lastFrame = 0, frame = 0;
  let paused = false, visible = false, ready = false;
  let pointer = null, target = null; // from the canvas' bottom left, in css pixels
  let ripples = [];
  let fill, line;

  function toRGB(css) {
    swatch.fillStyle = '#000';
    swatch.fillStyle = css.trim();
    const value = parseInt(swatch.fillStyle.slice(1), 16);
    return [(value >> 16 & 255) / 255, (value >> 8 & 255) / 255, (value & 255) / 255];
  }

  function readColors() {
    title.parentElement.style.backgroundColor = SETTINGS.background || '';
    const style = getComputedStyle(title);
    fill = toRGB(SETTINGS.fill || style.getPropertyValue('--water-fill'));
    line = toRGB(SETTINGS.line || style.getPropertyValue('--water-line'));
  }

  // Draws the words exactly where the page puts them
  function buildMask() {
    const box = canvas.getBoundingClientRect();
    if (!box.width) return;
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    cssWidth = box.width;
    canvas.width = mask.width = Math.round(box.width * ratio);
    canvas.height = mask.height = Math.round(box.height * ratio);
    ink.setTransform(ratio, 0, 0, ratio, 0, 0);
    words.forEach((word) => {
      const style = getComputedStyle(word);
      const place = word.getBoundingClientRect();
      ink.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const text = word.textContent.toUpperCase();
      const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = ink.measureText(text);
      const middle = place.top + place.height / 2 - box.top;
      ink.fillText(text, place.left - box.left, middle + (ascent - descent) / 2);
    });
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask);
    draw();
  }

  function draw() {
    const scale = 2.2 / (Math.max(cssWidth, 700) * ratio * SETTINGS.zoom);
    gl.uniform2f(uniforms.uSize, canvas.width, canvas.height);
    gl.uniform1f(uniforms.uScale, scale);
    gl.uniform1f(uniforms.uTime, time);
    gl.uniform1f(uniforms.uDensity, SETTINGS.density);
    gl.uniform1f(uniforms.uTurbulence, SETTINGS.turbulence);
    gl.uniform1f(uniforms.uLineWidth, SETTINGS.lineWidth);
    gl.uniform1f(uniforms.uMaxLine, SETTINGS.maxLine * ratio);
    gl.uniform1f(uniforms.uSwell, pointer ? SETTINGS.swell : 0);
    gl.uniform1f(uniforms.uRipple, SETTINGS.ripple);
    gl.uniform2f(uniforms.uPointer, pointer ? pointer.x * ratio : 0, pointer ? pointer.y * ratio : 0);
    const slots = new Float32Array(RIPPLES * 4).fill(-1);
    ripples.forEach((r, i) => slots.set([r.x * ratio, r.y * ratio, clock - r.born, time - r.start], i * 4));
    gl.uniform4fv(uniforms.uRipples, slots);
    gl.uniform3fv(uniforms.uFill, fill);
    gl.uniform3fv(uniforms.uLine, line);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function tick(now) {
    frame = 0;
    const delta = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    clock += delta;
    time += delta * SETTINGS.speed;
    ripples = ripples.filter((r) => clock - r.born < 6);
    if (target) {
      if (!pointer) pointer = Object.assign({}, target);
      const follow = 1 - Math.exp(-delta * 10);
      pointer.x += (target.x - pointer.x) * follow;
      pointer.y += (target.y - pointer.y) * follow;
    }
    draw();
    start();
  }

  function start() {
    if (frame || !ready || !visible || paused || reducedMotion.matches) return;
    if (performance.now() - lastFrame > 100) lastFrame = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function update() {
    readColors();
    if (ready) draw();
    start();
  }

  function locate(event) {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: box.bottom - event.clientY };
  }

  title.addEventListener('pointermove', (event) => { target = locate(event); });
  title.addEventListener('click', (event) => {
    if (ripples.length === RIPPLES) ripples.shift();
    ripples.push(Object.assign(locate(event), { born: clock, start: time }));
  });
  darkMode.addEventListener('change', update);
  reducedMotion.addEventListener('change', start);
  canvas.addEventListener('webglcontextlost', () => { ready = false; title.classList.remove('is-live'); });

  // Syne has to be loaded before the letters can be drawn
  document.fonts.load('800 100px Syne', 'TWENTYSIX').catch(() => {}).then(() => {
    readColors();
    ready = true;
    new ResizeObserver(buildMask).observe(title);
    new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      start();
    }).observe(title);
    buildMask();
    title.classList.add('is-live');
  });

  if (new URLSearchParams(window.location.search).has('debug')) {
    window.waterTitle = {
      settings: SETTINGS,
      update,
      isPaused: () => paused,
      setPaused: (value) => { paused = value; start(); }
    };
    const script = document.createElement('script');
    script.src = '/js/water-title-debug.js';
    document.body.appendChild(script);
  }
})();
