// The Travel styles from Sketch, for the switch in the debug panel (_includes/debug/travel.js).
// The looks are in travel-styles.css. This puts them on the page, and draws what CSS can't: the
// stats, the wavy rings and the flowing lines. The numbers still come from _data/travel.yml.
(function () {
  const section = document.querySelector('.travel');
  if (!section) return;
  const STORE = 'debug-travel-look';
  const names = {
    current: 'Current', candy: '1. Candy', stickers: '2. Stickers', night: '3. Night', line: '4. Line',
    psychedelic: '5. Psychedelic', comic: '6. Comic', liquid: '7. Liquid', posters: '8. Posters'
  };
  const style = document.createElement('style');
  style.textContent = `{% include debug/travel-styles.css %}`;
  document.head.append(style);

  const codes = [...section.querySelectorAll('.place > .code')];
  codes.forEach((code) => { code.dataset.code = code.textContent; });

  // The numbers, in the order of the row
  const stats = Object.fromEntries([...section.querySelectorAll('.stats > div')].map((row) => [row.querySelector('dt').textContent, row.querySelector('dd').textContent]));
  const battery = section.querySelector('.battery');
  const data = [
    ['flights', stats.Flights, 'Flights'],
    ['time', stats['Flight time'], 'Flight time'],
    ['airports', stats.Airports, 'Airports'],
    ['airlines', stats.Airlines, 'Airlines'],
    ['globe', stats['Around the globe'], 'Around the globe'],
    ['charged', battery.querySelector('strong').textContent, 'charged']
  ];

  const miles = [...section.querySelectorAll('.miles li:not(.battery)')].map((item, i) => {
    const number = item.querySelector('strong').textContent;
    return [['driven', 'flown'][i], number, item.textContent.replace(number, '').trim()];
  });

  // ---- Drawing ----
  const INK = '#1d1c21';
  const NAVY = '#12172e';
  const list = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
  const box = (x, y, w, h, r, look) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${look}/>`;
  const oval = (x, y, rx, ry, look) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${look}/>`;
  const shape = (d, look) => `<path d="${d}" ${look}/>`;
  const poly = (points, look) => shape(`M${points.map((point) => point.map((n) => n.toFixed(1)).join(' ')).join('L')}Z`, look);
  const fill = (color) => `fill="${color}"`;
  const line = (color, width, inside = 'none') => `fill="${inside}" stroke="${color}" stroke-width="${width}"`;
  const words = (text, x, y, kind, more = '') => `<text x="${x}" y="${y}" class="${kind}" ${more}>${text}</text>`;
  const middle = (text, x, y, size, color) => words(text, x, y, 'num', `text-anchor="middle" style="font-size:${size}px${color ? `;fill:${color}` : ''}"`);
  const icon = (d, x, y, across, up, w, h, turn, look, edge = 0) => `<path d="${d}" transform="translate(${x} ${y}) rotate(${turn}) scale(${(w / across[1]).toFixed(3)} ${(h / up[1]).toFixed(3)}) translate(${-across[0]} ${-up[0]})" ${look} ${edge ? `stroke-width="${(edge * 2 * across[1] / w).toFixed(1)}" paint-order="stroke"` : ''}/>`;
  const PLANE = 'm52.6 20.94c3.73 0 10.22 3.16 10.22 6.98 0 3.93-6.49 6.98-10.22 6.98h-12.72l-10.96 19.18c-.62 1.08-1.78 1.76-3.03 1.76h-6.13c-1.16 0-2-1.11-1.68-2.22l5.35-18.72h-11.22l-4.71 6.28c-.33.44-.85.7-1.4.7h-4.58c-.84 0-1.53-.69-1.53-1.62l.06-.33 3.43-12.01-3.43-12.01-.06-.42c0-.84.69-1.53 1.53-1.53h4.58c.55 0 1.07.26 1.4.7l4.71 6.28h11.22l-5.35-18.72c-.32-1.11.52-2.22 1.68-2.22h6.13c1.25 0 2.41.67 3.03 1.76l10.96 19.18z';
  const plane = (x, y, size, turn, look, edge) => icon(PLANE, x, y, [31.4, 62.8], [27.9, 57.8], size, size * 0.93, turn, look, edge);
  const bolt = (x, y, w, h, turn, look, edge) => icon('M37 2L10 37H29L25 62L54 25H34Z', x, y, [32, 44], [32, 60], w, h, turn, look, edge);
  const rays = (x, y, count, color, reach = 240) => list(count, (i) => {
    const at = (angle) => [x + reach * Math.cos(angle), y + reach * Math.sin(angle)];
    return poly([[x, y], at(i * 2 * Math.PI / count), at((i * 2 + 1) * Math.PI / count)], fill(color));
  });
  // Cuts a drawing to a shape
  let cuts = 0;
  const cut = (by, inside) => {
    const id = `travel-cut-${cuts++}`;
    return `<clipPath id="${id}">${by}</clipPath><g clip-path="url(#${id})">${inside}</g>`;
  };
  const gradient = (colors, diagonal) => {
    const id = `travel-fade-${cuts++}`;
    return [`<linearGradient id="${id}" x2="${diagonal ? 1 : 0}" y2="1">${colors.map((color, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${color}"/>`).join('')}</linearGradient>`, fill(`url(#${id})`)];
  };

  // 1 to 4: one drawing each, colored in by the CSS
  function classic(kind, number, label) {
    const text = (x, top = 38, low = 62) => words(number, x, top, 'num') + words(label, x, low, 'lab');
    const outer = (w, r) => box(1.5, 1.5, w - 3, 79, r, 'class="outer"') + box(6, 6, w - 12, 70, r - 4.5, 'class="inner"');
    if (kind === 'flights') {
      const ticket = (a, b, c, d, r, n, k) => `M${a + r} ${b}H${n - k}A${k} ${k} 0 0 0 ${n + k} ${b}H${c - r}A${r} ${r} 0 0 1 ${c} ${b + r}V${d - r}A${r} ${r} 0 0 1 ${c - r} ${d}H${n + k}A${k} ${k} 0 0 0 ${n - k} ${d}H${a + r}A${r} ${r} 0 0 1 ${a} ${d - r}V${b + r}A${r} ${r} 0 0 1 ${a + r} ${b}Z`;
      return [160, 82, shape(ticket(1.5, 1.5, 158.5, 80.5, 14, 106, 8), 'class="outer"') + shape(ticket(6, 6, 154, 76, 10, 106, 9), 'class="inner"') +
        list(5, (i) => box(105, 20 + i * 9, 2, 5, 1, 'class="edge"')) + plane(131, 41, 29, -35, 'class="mark"') + text(20)];
    }
    if (kind === 'time') {
      const [days, hours] = number.split(' ');
      return [176, 82, outer(176, 16) + box(10, 9, 60, 42, 7, 'class="flap"') + box(74, 9, 92, 42, 7, 'class="flap"') + box(10, 29.3, 60, 1.5, 0, 'class="split"') + box(74, 29.3, 92, 1.5, 0, 'class="split"') +
        words(days, 40, 39.5, 'num', 'text-anchor="middle"') + words(hours, 120, 39.5, 'num', 'text-anchor="middle"') + words(label, 16, 69, 'lab')];
    }
    if (kind === 'airports') return [150, 82, outer(150, 18) + list(5, (i) => box(14, 18 + i * 10, 14, 5, 1, 'class="paint"')) + list(3, (i) => box(98 + i * 15, 39, 9, 4, 1, 'class="paint"')) +
      list(7, (i) => oval(22 + i * 18, 11, 1.75, 1.75, 'class="light"') + oval(22 + i * 18, 71, 1.75, 1.75, 'class="light"')) + text(36, 38, 61)];
    if (kind === 'airlines') return [150, 82, outer(150, 18) + shape('M104 6H131A13 13 0 0 1 144 19V63A13 13 0 0 1 131 76H80Z', 'class="two"') + shape('M98 6H106L82 76H74Z', 'class="stripe"') + plane(117, 41, 29, -35, 'class="mark"') + text(18)];
    if (kind === 'globe') return [220, 82, outer(220, 39.5) + oval(181, 41, 20, 20, 'class="world"') + oval(181, 41, 8, 20, 'class="lines"') + shape('M161 41H201', 'class="lines"') + oval(181, 41, 28, 28, 'class="ring"') +
      shape('M181 13A28 28 0 1 1 154.4 49.6', 'class="far"') + plane(153, 50, 14, -72, 'class="mark"') + text(18)];
    return [254, 82, box(244, 30, 10, 22, 4, 'class="edge"') + outer(242, 39.5) + text(24) + bolt(91, 57, 11, 15, 0, 'class="mark"')];
  }

  // 5
  function psychedelic(kind, number, label) {
    const ring = (y, size, form, count, depth, turn) => Array.from({ length: form === 'star' ? count * 2 : 180 }, (_, i, { length } = { length: form === 'star' ? count * 2 : 180 }) => {
      const angle = i * 2 * Math.PI / length + (form === 'star' ? turn : 0);
      const reach = form === 'star' ? size * (i % 2 ? 1 - depth : 1) : size * (1 - depth + depth * Math.cos(count * (angle + turn)));
      return [105 + reach * Math.cos(angle), y + reach * Math.sin(angle)];
    });
    const [y, size, form, count, depth, colors, ink, tilt] = {
      flights: [108, 98, 'wave', 12, 0.07, ['#1b60ff', '#ffe600', '#ff4fa3', '#fff'], INK, -6],
      time: [98, 102, 'star', 18, 0.15, [INK, '#ff5a1f', '#ffe600', INK], '#ffe600', 5],
      airports: [110, 104, 'wave', 6, 0.12, ['#ff7a00', '#7b2ff7', '#b8ff3c', INK], '#b8ff3c', -4],
      airlines: [98, 100, 'wave', 9, 0.09, ['#ff4fa3', '#2f6bff', '#ffc9de', '#fff'], INK, 6],
      globe: [108, 100, 'wave', 4, 0.06, ['#5f2bff', '#00e0c6', '#ff5fd2', '#fff'], INK, -5],
      charged: [100, 104, 'star', 12, 0.17, ['#00a854', '#d4ff3a', INK, '#d4ff3a'], INK, 4]
    }[kind];
    const [first, second] = number.split(' ');
    const white = `fill="${INK}" stroke="#fff"`;
    const art = {
      flights: () => middle(number, 105, y + 14, 54, ink) + plane(163, y - 66, 56, -35, white, 4),
      time: () => middle(first, 97, y - 10, 34, ink) + middle(second, 105, y + 24, 34, ink),
      airports: () => middle(number, 105, y + 19, 70, ink) + `<g transform="translate(163 ${y - 62}) rotate(14)">${shape('M0 -23A17 17 0 0 1 17 -6C17 6 0 23 0 23C0 23 -17 6 -17 -6A17 17 0 0 1 0 -23Z', 'fill="#ff2e63" stroke="#fff" stroke-width="8" paint-order="stroke"')}${oval(0, -6, 6, 6, fill('#fff'))}</g>`,
      airlines: () => middle(number, 105, y + 19, 70, ink) + plane(43, y - 58, 44, -60, 'fill="#ff2e63" stroke="#fff"', 4) + plane(167, y - 58, 44, -20, 'fill="#1b60ff" stroke="#fff"', 4),
      globe: () => middle(number, 105, y + 8, 31, ink) + oval(105, y, 92, 48, `${line(INK, 3)} transform="rotate(-24 105 ${y})"`) + plane(181, y - 48, 40, -40, white, 4),
      charged: () => middle(first, 105, y - 2, 38, ink) + middle(second || '', 105, y + 23, 22, ink) + bolt(167, y - 58, 42, 58, 14, `fill="#ffe600" stroke="${INK}"`, 4)
    }[kind]();
    const wide = label.length * 7.7 + 26;
    return [195, 210, colors.map((color, i) => poly(ring(y, size * [1, 0.87, 0.75, 0.64][i], form, count, depth, i * 0.13), fill(color))).join('') + art +
      `<g transform="rotate(${tilt} 105 ${y + 68})">${box(105 - wide / 2, y + 54, wide, 28, 14, fill(INK))}${words(label, 105, y + 73, 'lab', 'text-anchor="middle" fill="#fff"')}</g>`, 7.5];
  }

  // 6, in two versions
  {% include debug/travel-comic.js %}
  function outOfTheBox(kind, number, label) {
    const [left, w, art, top = 150, h = 205] = comicArt[kind];
    return [w, h, art(...number.split(' ').concat('').slice(0, 2), label), left, top];
  }
  function comic(kind, number, label, index) {
    const w = [170, 205, 165, 175, 215, 240][index];
    const [color, second] = [['#12b5ff', '#0a86d6'], ['#ffe600', '#ffb300'], ['#ff6a1f', '#ffb400'], ['#ff5fae', '#ffb8dc'], ['#8a5cff', '#5f2bd9'], ['#1fdc74', '#b9ff5c']][index];
    const lean = [index ? 14 : 0, index < 5 ? 14 : 0];
    const middle = (text, at, y, size) => word(text, at, y, size, 0, 'num'); // with a shadow
    const panel = [[lean[0], 0], [w + lean[1], 0], [w - lean[1], 150], [-lean[0], 150]];
    const x = w / 2;
    const dots = index % 2 ? rays(x, 75, 12, second) : list(12, (row) => list(Math.ceil(w / 11) + 4, (i) => oval((-14 + i * 11 + (row % 2) * 5.5).toFixed(1), 148 - row * 9.5, (5.2 - row * 0.42).toFixed(2), (5.2 - row * 0.42).toFixed(2), fill(second))));
    const [first, rest] = number.split(' ');
    const ink = (inside) => `fill="${inside}" stroke="${INK}"`;
    const art = {
      flights: () => list(3, (i) => box(22 + i * 10, 26 + i * 9, 62 - i * 8, 4, 2, fill('#fff'))) + plane(126, 20, 84, -24, ink('#fff'), 4) + middle(number, 82, 100, 56),
      time: () => oval(x, 72, 58, 58, line(INK, 4, '#fff')) + shape(`M${x} 24V72H${x + 42}`, line(INK, 5)) + middle(first, x - 42, 55, 40) + middle(rest, x + 14, 95, 40),
      airports: () => poly([[x - 10, 24], [x + 34, 24], [x + 62, 148], [x - 46, 148]], fill(INK)) + [[34, 4, 14], [60, 6, 18], [94, 8, 24]].map(([y, a, b]) => box(x + 12 - a / 2, y, a, b, 0, fill('#fff'))).join('') + middle(number, x - 4, 92, 76),
      airlines: () => plane(40, 32, 58, -28, ink('#ff2e63'), 4) + plane(142, 92, 58, -28, ink('#1b60ff'), 4) + middle(number, x + 2, 92, 76),
      globe: () => oval(x, 72, 60, 60, line(INK, 4, '#5ff0dc')) + oval(x, 72, 25, 60, line(INK, 3)) + shape(`M${x - 60} 72H${x + 60}`, line(INK, 3)) + plane(x + 66, 22, 48, -30, ink('#ffe600'), 4) + middle(number, x, 82, 50),
      charged: () => poly(Array.from({ length: 28 }, (_, i) => { const r = i % 2 ? 0.72 : 1; return [x - 6 + 104 * r * Math.cos(i * Math.PI / 14), 68 + 64 * r * Math.sin(i * Math.PI / 14)]; }), line(INK, 4, '#ffe600')) + bolt(w - 34, 48, 58, 92, 12, ink('#fff'), 4) + middle(first, x - 20, 58, 48) + middle(rest || '', x - 10, 92, 28)
    }[kind]();
    const wide = label.length * 7.7 + 26;
    const at = [58, 74, 62, 62, 92, 58][index];
    return [w, 150, cut(poly(panel, ''), poly(panel, fill(color)) + dots) + poly(panel, line(INK, 4)) + art +
      `<g transform="rotate(${[-3, 2, -3, 3, -2, -3][index]} ${at} 128)">${box(at - wide / 2, 114, wide, 28, 0, line(INK, 3, '#fff'))}${words(label, at, 133, 'lab', 'text-anchor="middle"')}</g>`];
  }

  // 7. The lines repeat every 1200px and 264px, so they can run on forever
  const flows = (from, to, width) => list(to - from, (n) => {
    const row = ((n + from) % 24 + 24) % 24;
    const wave = (x) => (n + from) * 11 + 16 * Math.sin(x * 6 * Math.PI / 1200 + row * Math.PI / 6) + 8 * Math.sin(x * 14 * Math.PI / 1200 - row * Math.PI / 4);
    return `<path d="M${Array.from({ length: width / 10 + 1 }, (_, i) => `${i * 10} ${wave(i * 10).toFixed(1)}`).join('L')}" ${line(INK, (2 + 2.4 * Math.abs(Math.sin(row * Math.PI / 6))).toFixed(1))}/>`;
  });
  function liquid(kind, number, label, index) {
    const w = [150, 200, 130, 130, 220, 280][index];
    const [fade, color] = gradient([['#00d0ff', '#3a5dff'], ['#ffe600', '#ff5a1f'], ['#ff9a00', '#ff2e93'], ['#ff6fc8', '#4f8bff'], ['#a86bff', '#00e0c6'], ['#c8ff3c', '#00cf85']][index], true);
    const [a, b, c, d] = [[60, 18, 60, 60], [30, 60, 30, 60], [60, 60, 18, 60], [60, 60, 60, 18], [60, 24, 60, 24], [60, 60, 60, 60]][index];
    const pill = `M${a} 0H${w - b}A${b} ${b} 0 0 1 ${w} ${b}V${120 - c}A${c} ${c} 0 0 1 ${w - c} 120H${d}A${d} ${d} 0 0 1 0 ${120 - d}V${a}A${a} ${a} 0 0 1 ${a} 0Z`;
    const size = [50, 32, 56, 56, 44, 33][index];
    const wide = label.length * 7.7 + 26;
    return [w, 120, fade + cut(shape(pill, ''), shape(pill, color) + `<g transform="translate(0 ${-20 - index * 9})">${flows(0, 20, 300)}</g>`) + middle(number, w / 2, 45 + size * 0.35, size) +
      box(w / 2 - wide / 2, 77, wide, 28, 14, fill(INK)) + words(label, w / 2, 96, 'lab', 'text-anchor="middle" fill="#fff"')];
  }

  // 8
  function posters(kind, number, label, index) {
    const color = ['#cf8df0', '#f0ab3c', '#6fe7dd', '#ff4f93', '#9fb2ff', '#8dff8a'][index];
    const ticket = (h) => {
      const gap = 148 / 6;
      const holes = [0, 1, 2, 3, 4, 5].map((i) => 16 + gap * (i + 0.5));
      return `M16 0${holes.map((x) => `H${x - 5}A5 5 0 0 0 ${x + 5} 0`).join('')}H164A16 16 0 0 0 180 16V${h - 16}A16 16 0 0 0 164 ${h}${holes.reverse().map((x) => `H${x + 5}A5 5 0 0 0 ${x - 5} ${h}`).join('')}H16A16 16 0 0 0 0 ${h - 16}V16A16 16 0 0 0 16 0Z`;
    };
    const white = fill('#fff');
    const [sky, skyFill] = gradient([['#2b1066', '#8a2be2', '#ff7ab8'], ['#ffd84d', '#ff7a2b', '#e0321f'], ['#0b1e4f', '#5b3fa8', '#ff8a5c'], ['#ff2e63', '#ff2e63'], ['#0b0626', '#3a1fa0'], ['#04382a', '#0fa968']][index]);
    const [paper, paperFill] = gradient([['#3a1a66', '#1a0d33'], ['#5a2a10', '#2a1208'], ['#0f3f5a', '#08192e'], ['#5a1038', '#26061a'], ['#2a1f7a', '#0d0a33'], ['#0d4a2c', '#04190f']][index]);
    const scene = {
      flights: () => oval(112, 42, 24, 24, fill('#ffe9b0')) + [[20, 176, 46, 22], [80, 186, 54, 26], [136, 172, 40, 24]].map((o) => oval(...o, fill('#ffd3ea'))).join('') + poly([[-6, 168], [64, 116], [70, 124]], fill('#fff8')) + plane(84, 98, 104, -37, white),
      time: () => rays(76, 96, 14, '#ffffff2e') + oval(76, 96, 54, 54, line(NAVY, 6, '#fff3d6')) + list(12, (i) => oval((76 + 41 * Math.cos(i * Math.PI / 6)).toFixed(1), (96 + 41 * Math.sin(i * Math.PI / 6)).toFixed(1), i % 3 ? 2 : 4, i % 3 ? 2 : 4, fill(NAVY))) + shape('M76 62V96L100 110', line(NAVY, 7)) + oval(76, 96, 6, 6, fill('#e0321f')),
      airports: () => oval(76, 104, 34, 34, fill('#ffd84d')) + box(0, 104, 152, 88, 0, fill('#1a1440')) + shape('M66 104H86L146 192H6Z', fill('#0a0a1e')) + [[110, 3, 8], [124, 5, 14], [146, 8, 20], [174, 12, 18]].map(([y, a, b]) => box(76 - a / 2, y, a, b, 0, white)).join('') + [[62, 112, 2], [52, 126, 2.5], [38, 146, 3.5], [20, 172, 4.5]].map(([x, y, r]) => oval(x, y, r, r, fill('#6fe7dd')) + oval(152 - x, y, r, r, fill('#6fe7dd'))).join('') + plane(76, 52, 62, -90, white),
      airlines: () => shape('M152 30V192H0V162Z', fill('#1f4bff')) + shape('M0 154L152 22V38L0 170Z', white) + plane(52, 54, 76, -41, white) + plane(102, 138, 76, 139, white),
      globe: () => [[20, 22], [48, 40], [124, 20], [136, 60], [16, 84], [132, 150], [24, 160], [70, 14], [96, 176]].map(([x, y]) => oval(x, y, 1.7, 1.7, white)).join('') + oval(76, 98, 46, 46, fill('#35e0c8')) + oval(76, 98, 20, 46, line(NAVY, 3)) + shape('M30 98H122', line(NAVY, 3)) + oval(76, 98, 70, 22, `${line('#ff5fd2', 5)} transform="rotate(-28 76 98)"`) + plane(126, 56, 44, -50, fill('#ffe600')),
      charged: () => rays(76, 96, 12, '#d4ff3a40') + bolt(82, 102, 112, 152, 8, fill('#04190f')) + bolt(76, 96, 112, 152, 8, fill('#ffe600'))
    }[kind]();
    // The stub: the number, a line, then the words
    const [first, unit] = kind === 'charged' ? number.split(' ') : [number];
    const size = { flights: 50, time: 34, airports: 54, airlines: 54, globe: 35, charged: 46 }[kind];
    const cell = 14 + { flights: 57, time: 91, airports: 45, airlines: 46, globe: 72, charged: 75 }[kind];
    const lines = kind === 'charged' ? [unit, 'CHARGED'] : kind === 'time' ? ['FLIGHT', 'TIME'] : kind === 'globe' ? ['AROUND', 'THE GLOBE'] : [label.toUpperCase()];
    const small = lines.length > 1 ? 17 : 20;
    const stub = shape(ticket(96), fill(color)) + box(15.5, 19.5, 149, 57, 9, line(NAVY, 3)) + box(cell, 18, 3, 60, 0, fill(NAVY)) + words(first, (14 + cell) / 2 + 1, 48 + size * 0.4, 'num', `text-anchor="middle" style="font-size:${size}px"`) +
      lines.map((text, i) => words(text, cell + (lines.length > 1 ? 8 : 13), 48 + small * 0.4 + (i - (lines.length - 1) / 2) * small, 'lab', `style="font-size:${small}px"`)).join('');
    const torn = kind === 'airlines';
    return [180, 368, `<g transform="translate(0 ${index % 2 ? 36 : 0})">${paper}${sky}${shape(ticket(236), paperFill)}<g transform="translate(14 22)">${cut(box(0, 0, 152, 192, 10, ''), box(0, 0, 152, 192, 0, skyFill) + scene)}${box(1.5, 1.5, 149, 189, 9, line(color, 3))}</g>
      <g transform="${torn ? 'translate(5 246) rotate(5 90 48)' : 'translate(0 236)'}" ${torn ? 'style="filter:drop-shadow(0 6px 6px #0008)"' : ''}>${stub}</g></g>`];
  }

  const draw = { candy: classic, stickers: classic, night: classic, line: classic, psychedelic, comic, liquid, posters };
  const row = document.createElement('div');
  const milesRow = document.createElement('div');
  row.className = 'look-stats';
  milesRow.className = 'look-stats look-miles';
  const svg = ([kind, number, label, w, h, art, left = 0, top = 0], more = '') =>
    `<svg class="${kind}" viewBox="${left} ${top} ${w} ${h}" style="--wide:${w}${more}" role="img" aria-label="${number} ${label}">${art}</svg>`;
  function drawStats(look) {
    const out = look === 'comic' && comicStats.get() === 'out';
    const drawing = out ? outOfTheBox : draw[look];
    const cells = data.map(([kind, number, label], index) => [kind, number, label, ...drawing(kind, number, label, index)]);
    row.innerHTML = cells.map((cell, i) => {
      const w = cell[3];
      const pair = w + cells[i % 2 ? i - 1 : i + 1][3]; // phones have two to a row, at the same height
      const three = cells.slice(i - i % 3, i - i % 3 + 3).reduce((sum, { 3: wide }) => sum + wide, 0); // tablets have three, in Comic
      return svg(cell, `;--share:${(w / pair - 0.005).toFixed(3)};--third:${(w / three - 0.005).toFixed(3)}`);
    }).join('');
    // Out of the box draws the miles too, in place of the two pills
    milesRow.innerHTML = out ? miles.map((cell) => svg([...cell, ...outOfTheBox(...cell)], ';--share:1')).join('') : '';
    section.querySelector('.log').append(...(out ? [milesRow] : []), row);
    if (!out) milesRow.remove();
    watchCells();
  }

  // Out of the box's small motions are CSS, on a cell with .play. Pointing at a cell starts it, and it
  // finishes the lap it's on when you leave. Without a mouse, each one plays once as it scrolls into view
  const mouse = window.matchMedia('(hover: hover)');
  const pointedAt = (cell) => mouse.matches && cell.matches(':hover');
  const seen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting && !mouse.matches) target.classList.add('play');
  }), { threshold: 0.9 });
  function watchCells() {
    seen.disconnect();
    section.querySelectorAll('.look-stats svg').forEach((cell) => seen.observe(cell));
  }
  [row, milesRow].forEach((part) => {
    part.addEventListener('mouseover', ({ target }) => { if (mouse.matches) target.closest('svg')?.classList.add('play'); });
    part.addEventListener('mouseout', ({ target, relatedTarget }) => {
      const cell = target.closest('svg');
      if (cell && !cell.contains(relatedTarget) && !cell.getAnimations({ subtree: true }).length) cell.classList.remove('play');
    });
    ['animationiteration', 'animationend'].forEach((event) => part.addEventListener(event, ({ target }) => {
      const cell = target.closest('svg');
      if (!pointedAt(cell)) cell.classList.remove('play');
    }));
  });

  // 5's wavy rings follow the pill as it opens
  const pills = [...section.querySelectorAll('.pill')];
  function wave(w, h, inset, size, count, turn) {
    const r = h / 2 - inset;
    const flat = w - h;
    const around = 2 * flat + 2 * Math.PI * r;
    const steps = count * 8;
    return `M${Array.from({ length: steps }, (_, i) => {
      const at = around * i / steps;
      const end = Math.PI * r;
      let x; let y; let nx = 0; let ny = -1;
      if (at < flat) { x = h / 2 + at; y = inset; }
      else if (at < flat + end) { const a = (at - flat) / r - Math.PI / 2; nx = Math.cos(a); ny = Math.sin(a); x = w - h / 2 + r * nx; y = h / 2 + r * ny; }
      else if (at < 2 * flat + end) { ny = 1; x = w - h / 2 - (at - flat - end); y = h - inset; }
      else { const a = (at - 2 * flat - end) / r + Math.PI / 2; nx = Math.cos(a); ny = Math.sin(a); x = h / 2 + r * nx; y = h / 2 + r * ny; }
      const out = size * Math.cos(2 * Math.PI * i / 8 + turn);
      return `${(x + nx * out).toFixed(1)} ${(y + ny * out).toFixed(1)}`;
    }).join('L')}Z`;
  }
  const watcher = new ResizeObserver((entries) => entries.forEach(({ target: pill }) => {
    const { offsetWidth: w, offsetHeight: h } = pill;
    if (!h) return;
    const scale = h / 101;
    const open = parseFloat(getComputedStyle(pill).getPropertyValue('--open')) || 0;
    const count = Math.round(pill.parentElement.offsetWidth * 1.7 / (30 * scale)); // the same for the whole row, so the waves stretch and don't jump
    const edges = [0, 1, 2, 3].map((i) => wave(w, h, (3.5 + i * (8 - 3 * open)) * scale, 3.5 * scale, count, i * 1.1));
    pill.style.clipPath = `path("${edges[0]}")`;
    pill.querySelectorAll('.rings path').forEach((path, i) => path.setAttribute('d', edges[i] + edges[i + 1]));
  }));
  function rings(on) {
    watcher.disconnect();
    pills.forEach((pill) => {
      pill.querySelector('.rings')?.remove();
      pill.style.clipPath = '';
      if (!on) return;
      pill.insertAdjacentHTML('beforeend', `<svg class="rings" aria-hidden="true">${'<path fill-rule="evenodd"/>'.repeat(3)}</svg>`);
      watcher.observe(pill);
    });
  }

  // 6's dots and 7's lines, as pictures for the CSS to repeat
  const picture = (w, h, art) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${art}</svg>`)}")`;
  section.style.setProperty('--dots', picture(11, 101, list(9, (i) => [-5.5, 0, 5.5, 11, 16.5].filter((x) => (Math.round(x / 5.5) + i) % 2 === 0).map((x) => oval(x, 99 - i * 9.5, 5.2 - i * 0.52, 5.2 - i * 0.52, '')).join(''))));
  section.style.setProperty('--flow', picture(1200, 264, flows(-4, 29, 1200)));

  // The pictures on the Style buttons: some letters and a pill in each look
  function preview(value) {
    const letters = (look, x = 6) => `<text x="${x}" y="25" stroke-linejoin="round" paint-order="stroke" ${look}>LA</text>`;
    const pill = (look, x = 50, y = 9) => box(x, y, 40, 18, 9, look);
    const outlined = (inside, color, width) => `fill="${inside}" stroke="${color}" stroke-width="${width}"`;
    // Comic's two kinds of stats: a strip, or panels with gaps and the art popping out
    const inked = (inside) => `fill="${inside}" stroke="${INK}"`; // plane and bolt set their own width
    const panels = (gap) => [['#12b5ff', 6, 30, 0, 6], ['#ffe600', 30, 60, 6, 6], ['#ff5fae', 60, 84, 6, 0]].map(([color, left, right, a, b], i) => {
      const x = i * gap + (gap ? 0 : 3);
      const points = [[left + a + x, 9], [right + b + x, 9], [right - b / 2 + x, 30], [left - a / 2 + x, 30]];
      return poly(points, outlined(color, INK, 2));
    }).join('');
    const draws = {
      normal: () => panels(0) + plane(22, 19, 15, -24, inked('#fff'), 1.5) + oval(49, 19.5, 6.5, 6.5, outlined('#fff', INK, 2)) + bolt(78, 19.5, 9, 14, 10, inked('#fff'), 1.5),
      out: () => `<g transform="translate(5 3) scale(.84)">${panels(8)}${plane(27, 12, 24, -42, inked('#fff'), 1.8)}${oval(56, 17, 10, 10, outlined('#fff', INK, 2))}${shape('M56 11V17H61', outlined('none', INK, 2))}${bolt(95, 16, 17, 34, 10, inked('#8ff3ff'), 1.8)}</g>`,
      current: () => letters(fill(INK)) + pill(fill('#d6defd')),
      candy: () => letters(outlined('#ff9db5', '#c2264f', 3)) + pill(outlined('#ffc940', '#b86a00', 1.5)) + box(52, 11, 36, 14, 7, outlined('none', '#fff', 1.5)),
      stickers: () => box(0, 0, 96, 36, 0, fill('#dfe3ea')) + `<g style="filter:drop-shadow(0 1px 1px #0006)"><g transform="rotate(-4 24 18)">${letters(outlined('#8cc2ff', '#fff', 5))}</g>${pill(outlined('#ffb36b', '#fff', 2.5))}</g>`,
      night: () => box(0, 0, 96, 36, 0, fill('#111722')) + letters(outlined('#231c42', '#bbaaff', 2.5)) + pill(outlined('#10301f', '#6ee5a4', 1.5)),
      line: () => letters(fill('#ff9db5') + ' stroke="#ff9db5" stroke-width="2"', 8.5).replace('y="25"', 'y="27.5"') + letters(outlined('#fff', INK, 2.5)) + pill(fill('#8cc2ff'), 52.5, 11.5) + pill(outlined('#fff', INK, 1.5)),
      psychedelic: () => [['#1b60ff', 9], ['#ffe600', 6], ['#ff4fa3', 3]].map(([color, width]) => letters(outlined('#fff', color, width), 7)).join('') +
        `<g transform="translate(49 6)">${['#ff7a00', '#7b2ff7', '#b8ff3c', INK].map((color, i) => shape(wave(43, 24, 1.2 + i * 2.6, 1.1, 14, i * 1.1), fill(color))).join('')}</g>`,
      comic: () => letters(outlined(INK, INK, 3), 8).replace('y="25"', 'y="27"') + letters(outlined('#ff5fae', INK, 3)) + cut(poly([[56, 8], [91, 8], [91, 28], [50, 28]], ''), box(48, 6, 46, 24, 0, fill('#ffe600')) + `<g transform="translate(80 18) scale(.2)">${rays(0, 0, 10, '#ffb300')}</g>`) + poly([[56, 8], [91, 8], [91, 28], [50, 28]], outlined('none', INK, 2)),
      liquid: () => {
        const [pink, pinkFill] = gradient(['#ff6fc8', '#4f8bff'], true);
        const [warm, warmFill] = gradient(['#ffe600', '#ff5a1f'], true);
        const ripples = (x) => `<g transform="translate(${x} 4) scale(.45)">${flows(-1, 6, 110)}</g>`;
        return pink + warm + letters(outlined(INK, INK, 3)) + cut(letters(''), box(0, 0, 50, 36, 0, pinkFill) + ripples(0)) + cut(pill(''), pill(warmFill) + ripples(48));
      },
      posters: () => box(0, 0, 96, 36, 0, fill(NAVY)) + `<text x="8" y="28" fill="#cf8df0" style="font:900 27px 'Big Shoulders Display',sans-serif">LA</text>` + box(38, 8, 52, 20, 0, fill('#f0ab3c')) +
        [38, 90].map((x) => oval(x, 8, 3.5, 3.5, fill(NAVY)) + oval(x, 28, 3.5, 3.5, fill(NAVY)) + oval(x, 15.5, 1.3, 1.3, fill(NAVY)) + oval(x, 20.5, 1.3, 1.3, fill(NAVY))).join('') + box(42.5, 11, 43, 14, 2.5, outlined('none', NAVY, 1))
    };
    const icon = document.createElement('template');
    icon.innerHTML = `<svg class="look-icon" viewBox="0 0 96 36" aria-hidden="true">${draws[value]()}</svg>`;
    return icon.content.firstChild;
  }

  const START = 'comic';
  let look = '';
  const COMIC = 'debug-travel-comic-stats';
  const comicStats = {
    names: { normal: 'Normal', out: 'Out of the box' },
    get: () => section.dataset.comicStats,
    set(value) {
      section.dataset.comicStats = comicStats.names[value] ? value : 'out';
      sessionStorage.setItem(COMIC, comicStats.get());
      if (look === 'comic') drawStats(look);
    }
  };

  function set(value) {
    look = names[value] ? value : 'current';
    sessionStorage.setItem(STORE, look); // kept when live reload refreshes the page
    row.remove();
    milesRow.remove();
    rings(look === 'psychedelic');
    if (look === 'current') { delete section.dataset.look; return; }
    section.dataset.look = look;
    drawStats(look);
  }
  comicStats.set(sessionStorage.getItem(COMIC));
  set(sessionStorage.getItem(STORE) || START);

  // Comic's dots and rays on an open city
  const HALFTONE = 'debug-travel-halftone';
  const halftone = {
    get: () => section.dataset.halftone,
    set(value) {
      section.dataset.halftone = value;
      sessionStorage.setItem(HALFTONE, value);
    }
  };
  halftone.set(sessionStorage.getItem(HALFTONE) || 'on');
  // The small motions in Out of the box
  const MOTION = 'debug-travel-motion';
  const motion = {
    get: () => section.dataset.motion,
    set(value) {
      section.dataset.motion = value;
      sessionStorage.setItem(MOTION, value);
    }
  };
  motion.set(sessionStorage.getItem(MOTION) || 'on');
  window.travelLooks = { names, start: START, preview, get: () => look, set, halftone, comicStats, motion };
})();
