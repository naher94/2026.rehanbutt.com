  // The Comic stats, from "Stats set 6, comic, out of the box, wider gaps" in Sketch. Each one has its
  // left edge, its width, and its drawing, then its top and height if they differ from the stats. The
  // art is meant to go past those edges. The two miles cells at the end are from "with miles".
  const dots = (x0, y0, x1, y1, color, step, big, small, across) => {
    let d = '';
    for (let y = y0, row = 0; y <= y1; y += step * 0.86, row++) {
      for (let x = x0 + (row % 2) * step / 2; x <= x1; x += step) {
        const r = small + (big - small) * (across ? (x - x0) / (x1 - x0) : (y - y0) / (y1 - y0));
        if (r > 0.7) d += `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 1 0 .01Z`;
      }
    }
    return shape(d, fill(color));
  };
  // The shadow is a second copy of the text, as Safari doesn't draw shadows on text in a drawing
  const word = (text, x, y, size, turn, kind, color) => {
    const copy = (look, move, more = '') => `<text x="${x}" y="${y}" class="${look}" text-anchor="middle" transform="${move}rotate(${turn} ${x} ${y})" style="font-size:${size}px${more}">${text}</text>`;
    const far = kind === 'num sound' ? 3 : 5;
    return (kind === 'lab' ? '' : copy(`${kind} shade`, `translate(${far} ${far}) `)) + copy(kind, '', color ? `;fill:${color}` : '');
  };
  const comicArt = {
    flights: [135, 172, (first, rest, label) => `
      <path d="M141 179L324 167L289 352L141 344Z" fill="${INK}"/>
      <path d="M135 172L318 160L283 345L135 337Z" fill="#12b5ff"/>
      <g>
      <clipPath id="comic-1"><path d="M135 172L318 160L283 345L135 337Z"/></clipPath>
      <g clip-path="url(#comic-1)">
      ${dots(130, 215, 330, 350, '#0a86d6', 9, 4.6, 0.6)}</g></g>
      <path d="M135 172L318 160L283 345L135 337Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="miter" stroke-linecap="round"/>
      <g>
      <path d="M128 352C170 300 205 250 262 172L286 190C236 258 196 312 160 366Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M150 352C186 304 220 256 274 181" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
      <path class="streak" d="M147 205L205 181L204 187Z" fill="#fff"/>
      <path class="streak" d="M146 226L190 207L189 213Z" fill="#fff"/>
      <path class="streak steep" d="M262 322L292 262L286 262Z" fill="#fff"/>
      <g class="plane">
      <g transform="translate(282 154) rotate(-42) scale(0.98)">
      <path d="M0 -44H20Q28 -44 28 -37Q28 -30 20 -30H0Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M0 44H20Q28 44 28 37Q28 30 20 30H0Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 -8L-66 -33Q-68 -36 -72 -36H-79Q-83 -36 -81 -32L-70 -6Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 8L-66 33Q-68 36 -72 36H-79Q-83 36 -81 32L-70 6Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-82 -3H-52Q-42 0 -52 3H-82Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M58 -9Q70 -5 70 0Q70 5 58 9L53 6Q57 0 53 -6Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/></g>
      <g transform="translate(278 148) rotate(-42) scale(0.98)">
      <path d="M0 -44H20Q28 -44 28 -37Q28 -30 20 -30H0Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M0 44H20Q28 44 28 37Q28 30 20 30H0Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 -8L-66 -33Q-68 -36 -72 -36H-79Q-83 -36 -81 -32L-70 -6Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 8L-66 33Q-68 36 -72 36H-79Q-83 36 -81 32L-70 6Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-82 -3H-52Q-42 0 -52 3H-82Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M58 -9Q70 -5 70 0Q70 5 58 9L53 6Q57 0 53 -6Z" fill="${INK}" stroke="${INK}" stroke-width="10.204081632653061" stroke-linejoin="round" stroke-linecap="round"/></g>
      <g transform="translate(278 148) rotate(-42) scale(0.98)">
      <path d="M0 -44H20Q28 -44 28 -37Q28 -30 20 -30H0Z" fill="#bfe3f7"/>
      <path d="M0 -44H20Q28 -44 28 -37Q28 -30 20 -30H0Z" fill="none" stroke="${INK}" stroke-width="3.061224489795918" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M0 44H20Q28 44 28 37Q28 30 20 30H0Z" fill="#bfe3f7"/>
      <path d="M0 44H20Q28 44 28 37Q28 30 20 30H0Z" fill="none" stroke="${INK}" stroke-width="3.061224489795918" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z" fill="#fff"/>
      <g>
      <clipPath id="comic-201"><path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z"/></clipPath>
      <g clip-path="url(#comic-201)">
      <path d="M-50 -90H40V-58H-50Z" fill="#ff2e63"/>
      <path d="M-16 -10L-34 -74L-24 -74L-2 -10Z" fill="#bfe3f7"/></g></g>
      <path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z" fill="none" stroke="${INK}" stroke-width="3.061224489795918" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z" fill="#fff"/>
      <g>
      <clipPath id="comic-202"><path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z"/></clipPath>
      <g clip-path="url(#comic-202)">
      <path d="M-50 0H40V90H-50Z" fill="#bfe3f7"/>
      <path d="M-50 58H40V90H-50Z" fill="#ff2e63"/></g></g>
      <path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z" fill="none" stroke="${INK}" stroke-width="3.061224489795918" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 -8L-66 -33Q-68 -36 -72 -36H-79Q-83 -36 -81 -32L-70 -6Z" fill="#ff2e63"/>
      <path d="M-46 -8L-66 -33Q-68 -36 -72 -36H-79Q-83 -36 -81 -32L-70 -6Z" fill="none" stroke="${INK}" stroke-width="3.061224489795918" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 8L-66 33Q-68 36 -72 36H-79Q-83 36 -81 32L-70 6Z" fill="#c4123f"/>
      <path d="M-46 8L-66 33Q-68 36 -72 36H-79Q-83 36 -81 32L-70 6Z" fill="none" stroke="${INK}" stroke-width="3.061224489795918" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z" fill="#fff"/>
      <g>
      <clipPath id="comic-203"><path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z"/></clipPath>
      <g clip-path="url(#comic-203)">
      <path d="M-90 3H90V20H-90Z" fill="#bfe3f7"/>
      ${dots(-60, -2, 80, 14, '#8fc4e6', 6, 2.4, 0.2)}</g></g>
      <path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z" fill="none" stroke="${INK}" stroke-width="3.061224489795918" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-82 -3H-52Q-42 0 -52 3H-82Z" fill="#ff2e63"/>
      <path d="M-82 -3H-52Q-42 0 -52 3H-82Z" fill="none" stroke="${INK}" stroke-width="3.061224489795918" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M58 -9Q70 -5 70 0Q70 5 58 9L53 6Q57 0 53 -6Z" fill="${INK}"/>
      <path d="M58 -9Q70 -5 70 0Q70 5 58 9L53 6Q57 0 53 -6Z" fill="none" stroke="${INK}" stroke-width="3.061224489795918" stroke-linejoin="round" stroke-linecap="round"/></g></g></g>
      <g transform="rotate(-3 176 339)">
      <path d="M138.0 329H222.0V358H138.0Z" fill="${INK}"/>
      <path d="M134.0 324H218.0V353H134.0Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="miter" stroke-linecap="round"/></g>
      ${word(first, 212, 296.5, 68, -4, 'num')}
      ${word(label, 176, 344.8, 16, -3, 'lab')}`],
    time: [307, 219, (first, rest, label) => `
      <path d="M337 165L534 173L518 349L302 357Z" fill="${INK}"/>
      <path d="M331 158L528 166L512 342L296 350Z" fill="#ffe600"/>
      <g>
      <clipPath id="comic-3"><path d="M331 158L528 166L512 342L296 350Z"/></clipPath>
      <g clip-path="url(#comic-3)">
      ${rays(420, 236, 16, '#ffb300')}</g></g>
      <path d="M331 158L528 166L512 342L296 350Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="miter" stroke-linecap="round"/>
      <g>
      <g class="clock">
      <path d="M364 290L350 318M476 290L490 318" fill="none" stroke="${INK}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>
      <g transform="translate(420 236) rotate(-33) translate(0 -88)">
      <path d="M-25 10A25 23 0 0 1 25 10Z" fill="#ff2e63" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-4 -18H4V-11H-4Z" fill="${INK}"/></g>
      <g transform="translate(420 236) rotate(33) translate(0 -88)">
      <path d="M-25 10A25 23 0 0 1 25 10Z" fill="#ff2e63" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-4 -18H4V-11H-4Z" fill="${INK}"/></g>
      <path class="hammer" d="M420 150V136M411 134H429" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M349 242A76 76 0 1 1 501 242A76 76 0 1 1 349 242Z" fill="${INK}"/>
      <path d="M344 236A76 76 0 1 1 496 236A76 76 0 1 1 344 236Z" fill="#ff2e63" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M358 236A62 62 0 1 1 482 236A62 62 0 1 1 358 236Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <g>
      <clipPath id="comic-4"><path d="M360 236A60 60 0 1 1 480 236A60 60 0 1 1 360 236Z"/></clipPath>
      <g clip-path="url(#comic-4)">
      ${dots(420, 174, 484, 298, '#8fd6ff', 8, 4.2, 0.3, 'x')}</g></g>
      <path d="M420 182L420 192M447 189.2L444.5 193.6M466.8 209L462.4 211.5M474 236L464 236M466.8 263L462.4 260.5M447 282.8L444.5 278.4M420 290L420 280M393 282.8L395.5 278.4M373.2 263L377.6 260.5M366 236L376 236M373.2 209L377.6 211.5M393 189.2L395.5 193.6" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M420 198V236L450 220" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></g>
      <path d="M338 138Q330 148 332 160M326 128Q315 142 317 160M502 138Q510 148 508 160M514 128Q525 142 523 160" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/></g>
      <g transform="rotate(2 372 345)">
      <path d="M320.0 335H432.0V364H320.0Z" fill="${INK}"/>
      <path d="M316.0 330H428.0V359H316.0Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="miter" stroke-linecap="round"/></g>
      ${word(first, 376, 232, 50, -5, 'num')}
      ${word(rest, 438, 290, 50, 3, 'num')}
      <g class="ring">${word('RING!', 478, 118.8, 19, 9, 'num sound', '#ffe600')}</g>
      ${word(label, 372, 350.8, 16, 2, 'lab')}`],
    airports: [526, 171, (first, rest, label) => `
      <path d="M547 175L717 163L677 357L531 347Z" fill="${INK}"/>
      <path d="M541 168L711 156L671 350L525 340Z" fill="#ff6a1f"/>
      <g>
      <clipPath id="comic-5"><path d="M541 168L711 156L671 350L525 340Z"/></clipPath>
      <g clip-path="url(#comic-5)">
      ${dots(520, 150, 715, 262, '#ffb400', 9, 4.8, 0.6)}</g></g>
      <path d="M541 168L711 156L671 350L525 340Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="miter" stroke-linecap="round"/>
      <g>
      <g>
      <clipPath id="comic-6"><path d="M541 168L711 156L671 350L525 340Z"/></clipPath>
      <g clip-path="url(#comic-6)">
      <path d="M576 232A54 54 0 1 1 684 232A54 54 0 1 1 576 232Z" fill="#ffe600" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M500 236H730V360H500Z" fill="#8a2be2" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      ${dots(520, 240, 720, 352, '#5f2bd9', 9, 4.4, 0.6)}</g></g>
      <path d="M612 237H648L716 384H556Z" fill="${INK}"/>
      <path d="M614 239H646L704 374H568Z" fill="#4a4854"/>
      <clipPath id="comic-501"><path d="M600 244H660V368H600Z"/></clipPath>
      <g clip-path="url(#comic-501)">
      <path class="stripes" d="M629.87 232.02H630.13L630.19 232.48H629.81ZM629.77 232.73H630.23L630.33 233.51H629.67ZM629.61 233.94H630.39L630.56 235.27H629.44ZM629.34 236H630.66L630.95 238.25H629.05ZM628.89 239.5H631.11L631.62 243.33H628.38ZM628.1 245.45H631.9L632.75 251.96H627.25ZM626.78 255.57H633.22L634.67 266.64H625.33ZM624.52 272.76H635.48L637.95 291.59H622.05ZM620.69 302H639.31L643.51 334H616.49ZM614.17 351.7H645.83L652.96 406.1H607.04Z" fill="#fff"/></g>
      <g class="plane">
      <path d="M634 128V98Q636 92 642 92L648 128Z" fill="#ff2e63" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M640 140L548 128Q542 130 546 136L636 162ZM640 140L732 128Q738 130 734 136L644 162Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M586 152A10 10 0 1 1 606 152A10 10 0 1 1 586 152Z" fill="#bfe3f7" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M674 152A10 10 0 1 1 694 152A10 10 0 1 1 674 152Z" fill="#bfe3f7" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M592.5 152A3.5 3.5 0 1 1 599.5 152A3.5 3.5 0 1 1 592.5 152Z" fill="${INK}"/>
      <path d="M680.5 152A3.5 3.5 0 1 1 687.5 152A3.5 3.5 0 1 1 680.5 152Z" fill="${INK}"/>
      <path d="M634 176V188M646 176V188" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M613 146A27 27 0 1 1 667 146A27 27 0 1 1 613 146Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <g>
      <clipPath id="comic-7"><path d="M615.5 146A24.5 24.5 0 1 1 664.5 146A24.5 24.5 0 1 1 615.5 146Z"/></clipPath>
      <g clip-path="url(#comic-7)">
      ${dots(640, 118, 668, 176, '#8fb9d6', 7, 3.6, 0.3, 'x')}</g></g>
      <path d="M622 140Q640 128 658 140L654 148Q640 141 626 148Z" fill="${INK}"/></g></g>
      <g transform="rotate(-3 566 344)">
      <path d="M525.0 334H615.0V363H525.0Z" fill="${INK}"/>
      <path d="M521.0 329H611.0V358H521.0Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="miter" stroke-linecap="round"/></g>
      ${word(first, 594, 289, 86, -4, 'num')}
      ${word(label, 566, 349.8, 16, -3, 'lab')}`],
    airlines: [697, 176, (first, rest, label) => `
      <path d="M731 163L885 173L861 349L690 357Z" fill="${INK}"/>
      <path d="M725 156L879 166L855 342L684 350Z" fill="#ff5fae"/>
      <g>
      <clipPath id="comic-8"><path d="M725 156L879 166L855 342L684 350Z"/></clipPath>
      <g clip-path="url(#comic-8)">
      ${rays(770, 250, 14, '#ffb8dc')}</g></g>
      <path d="M725 156L879 166L855 342L684 350Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="miter" stroke-linecap="round"/>
      <g>
      <g class="tail"><g transform="translate(660 86)">
      <path d="M22 210C66 190 92 152 108 112L143 30Q148 18 161 18L184 18Q196 18 194 30L164 210Z" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" transform="translate(5 6)"/>
      <path d="M22 210C66 190 92 152 108 112L143 30Q148 18 161 18L184 18Q196 18 194 30L164 210Z" fill="#1b60ff"/>
      <g>
      <clipPath id="comic-9"><path d="M22 210C66 190 92 152 108 112L143 30Q148 18 161 18L184 18Q196 18 194 30L164 210Z"/></clipPath>
      <g clip-path="url(#comic-9)">
      <path d="M100 96L210 66V88L90 122Z" fill="#ffe600"/>
      <path d="M84 134L210 99V112L74 152Z" fill="#fff"/>
      <path class="star" d="M158 45L162.5 55.8L174.2 56.7L165.3 64.4L168 75.8L158 69.7L148 75.8L150.7 64.4L141.8 56.7L153.5 55.8Z" fill="#fff"/>
      ${dots(128, 6.24, 202, 190, '#0d3fc4', 8, 5.56, 0.2, 'x')}</g></g>
      <path d="M172 20L140 208" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M22 210C66 190 92 152 108 112L143 30Q148 18 161 18L184 18Q196 18 194 30L164 210Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></g></g>
      <g class="tail near"><g transform="translate(694 176)">
      <path d="M34 168C72 158 94 138 108 112L143 30Q148 18 161 18L184 18Q196 18 194 30L170 168Z" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" transform="translate(5 6)"/>
      <path d="M34 168C72 158 94 138 108 112L143 30Q148 18 161 18L184 18Q196 18 194 30L170 168Z" fill="#ff2e63"/>
      <g>
      <clipPath id="comic-10"><path d="M34 168C72 158 94 138 108 112L143 30Q148 18 161 18L184 18Q196 18 194 30L170 168Z"/></clipPath>
      <g clip-path="url(#comic-10)">
      <path d="M60 168L170 18H196L96 168Z" fill="#fff"/>
      <path d="M104 168L196 42V76L128 168Z" fill="#ffe600"/>
      ${dots(128, 6.24, 202, 190, '#c4123f', 8, 5.56, 0.2, 'x')}</g></g>
      <path d="M174 20L150 166" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M34 168C72 158 94 138 108 112L143 30Q148 18 161 18L184 18Q196 18 194 30L170 168Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></g></g></g>
      <g transform="rotate(3 752 345)">
      <path d="M713.0 335H799.0V364H713.0Z" fill="${INK}"/>
      <path d="M709.0 330H795.0V359H709.0Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="miter" stroke-linecap="round"/></g>
      ${word(first, 742, 293.7, 88, -4, 'num')}
      ${word(label, 752, 350.8, 16, 3, 'lab')}`],
    globe: [873, 194, (first, rest, label) => `
      <path d="M898 175L1088 167L1046 357L874 349Z" fill="${INK}"/>
      <path d="M892 168L1082 160L1040 350L868 342Z" fill="#8a5cff"/>
      <g>
      <clipPath id="comic-11"><path d="M892 168L1082 160L1040 350L868 342Z"/></clipPath>
      <g clip-path="url(#comic-11)">
      ${dots(860, 200, 1100, 355, '#5f2bd9', 9, 4.6, 0.6)}</g></g>
      <path d="M892 168L1082 160L1040 350L868 342Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="miter" stroke-linecap="round"/>
      <g>
      <path d="M859 299.4L858 296.4L857.8 293L858.3 289.4L859.5 285.6L861.5 281.5L864.1 277.2L867.4 272.7L871.3 268.1L875.9 263.3L881.1 258.5L886.9 253.6L893.2 248.7L900 243.7L907.2 238.8L914.9 233.9L922.9 229.1L931.3 224.5L939.9 220L948.7 215.6L957.7 211.5L966.8 207.6L975.9 203.9L985 200.5L994 197.4L1003 194.6L1011.7 192.1L1020.2 190L1028.4 188.3L1036.3 186.9L1043.8 185.8L1050.9 185.2L1057.5 185L1063.6 185.1L1069.1 185.6L1074 186.6L1078.4 187.9L1082.1 189.5L1085.1 191.5L1087.4 193.9L1089 196.6L1076.3 202.3L1075 200.3L1073.1 198.6L1070.6 197.2L1067.5 196.1L1063.8 195.3L1059.6 194.9L1054.8 194.7L1049.5 195L1043.8 195.5L1037.7 196.3L1031.1 197.5L1024.2 199L1017 200.8L1009.5 202.9L1001.8 205.2L994 207.8L986 210.7L977.9 213.8L969.8 217.1L961.8 220.6L953.8 224.3L945.9 228.1L938.2 232L930.8 236.1L923.6 240.2L916.7 244.3L910.1 248.5L904 252.7L898.3 256.8L893 260.9L888.3 264.9L884.1 268.8L880.4 272.6L877.3 276.3L874.8 279.7L873 283L871.7 286L871.1 288.8L871.1 291.4L871.7 293.7Z" fill="#ffe600"/>
      <path d="M859 299.4L858 296.4L857.8 293L858.3 289.4L859.5 285.6L861.5 281.5L864.1 277.2L867.4 272.7L871.3 268.1L875.9 263.3L881.1 258.5L886.9 253.6L893.2 248.7L900 243.7L907.2 238.8L914.9 233.9L922.9 229.1L931.3 224.5L939.9 220L948.7 215.6L957.7 211.5L966.8 207.6L975.9 203.9L985 200.5L994 197.4L1003 194.6L1011.7 192.1L1020.2 190L1028.4 188.3L1036.3 186.9L1043.8 185.8L1050.9 185.2L1057.5 185L1063.6 185.1L1069.1 185.6L1074 186.6L1078.4 187.9L1082.1 189.5L1085.1 191.5L1087.4 193.9L1089 196.6M1076.3 202.3L1075 200.3L1073.1 198.6L1070.6 197.2L1067.5 196.1L1063.8 195.3L1059.6 194.9L1054.8 194.7L1049.5 195L1043.8 195.5L1037.7 196.3L1031.1 197.5L1024.2 199L1017 200.8L1009.5 202.9L1001.8 205.2L994 207.8L986 210.7L977.9 213.8L969.8 217.1L961.8 220.6L953.8 224.3L945.9 228.1L938.2 232L930.8 236.1L923.6 240.2L916.7 244.3L910.1 248.5L904 252.7L898.3 256.8L893 260.9L888.3 264.9L884.1 268.8L880.4 272.6L877.3 276.3L874.8 279.7L873 283L871.7 286L871.1 288.8L871.1 291.4L871.7 293.7" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
      <g class="bead behind">
      <path d="M959.7 216.0A119 35 -24.1 0 0 988.3 280.0A119 35 -24.1 0 0 959.7 216.0" pathLength="100" fill="none" stroke-linecap="round" stroke-dasharray="0.1 300" stroke="${INK}" stroke-width="25"/>
      <path d="M959.7 216.0A119 35 -24.1 0 0 988.3 280.0A119 35 -24.1 0 0 959.7 216.0" pathLength="100" fill="none" stroke-linecap="round" stroke-dasharray="0.1 300" stroke="#fff" stroke-width="16"/></g>
      <path d="M892 255A88 88 0 1 1 1068 255A88 88 0 1 1 892 255Z" fill="${INK}"/>
      <path d="M886 248A88 88 0 1 1 1062 248A88 88 0 1 1 886 248Z" fill="#26c6ff"/>
      <g>
      <clipPath id="comic-12"><path d="M886 248A88 88 0 1 1 1062 248A88 88 0 1 1 886 248Z"/></clipPath>
      <g clip-path="url(#comic-12)">
      <path d="M930 196C946 176 972 168 990 172C1000 180 986 188 992 198C984 210 970 206 964 220C956 228 946 222 940 232C932 226 920 214 930 196ZM958 244C978 236 1000 246 1006 262C1002 284 984 300 974 326C962 318 964 296 954 280C946 266 948 252 958 244ZM1020 186C1040 190 1058 210 1064 232C1056 246 1040 238 1032 250C1020 244 1026 226 1014 216C1008 204 1012 192 1020 186ZM1034 276C1046 270 1056 276 1056 286C1048 302 1036 308 1028 304C1024 294 1026 282 1034 276Z" fill="#3dea8c" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" transform="translate(-10 -2)"/>
      ${dots(974, 158, 1066, 338, '#0b6fc0', 8.5, 4.6, 0.2, 'x')}
      <path d="M902 226A76 76 0 0 1 934 182L939 190A66 66 0 0 0 911 229Z" fill="#fff"/></g></g>
      <path d="M886 248A88 88 0 1 1 1062 248A88 88 0 1 1 886 248Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M1085.1 191.5L1087.4 193.9L1089 196.6L1089.4 197.4L1090.1 200.5L1090.1 203.9L1089.4 207.5L1088 211.4L1085.9 215.6L1083.1 219.9L1079.7 224.4L1075.6 229.1L1070.8 233.9L1065.5 238.7L1059.6 243.7L1053.1 248.6L1046.2 253.6L1038.8 258.5L1031.1 263.3L1023 268.1L1014.5 272.7L1005.9 277.2L997 281.5L988 285.5L978.9 289.4L969.8 293L960.7 296.3L951.7 299.4L942.8 302.1L934.1 304.4L925.7 306.5L917.5 308.1L909.7 309.4L902.3 310.4L895.4 310.9L888.9 311L883 310.8L877.6 310.2L872.8 309.1L868.6 307.8L865.1 306L862.3 303.9L860.1 301.4L858.6 298.6L859 299.4L858 296.4L857.8 293L871.1 288.8L871.1 291.4L871.7 293.7L871.5 293.1L872.6 295.2L874.4 297L876.7 298.5L879.7 299.6L883.2 300.5L887.3 301L891.9 301.3L897.1 301.1L902.7 300.7L908.7 299.9L915.2 298.8L922 297.4L929.1 295.7L936.5 293.7L944.2 291.4L952 288.9L960 286L968 283L976.1 279.8L984.2 276.3L992.2 272.7L1000.1 268.9L1007.8 265L1015.4 261L1022.6 256.9L1029.6 252.7L1036.2 248.6L1042.5 244.4L1048.3 240.2L1053.7 236.1L1058.5 232.1L1062.9 228.1L1066.7 224.3L1069.9 220.7L1072.6 217.2L1074.6 213.8L1076 210.7L1076.8 207.9L1077 205.2L1076.5 202.9L1076.3 202.3L1075 200.3L1073.1 198.6Z" fill="#ffe600"/>
      <path d="M1085.1 191.5L1087.4 193.9L1089 196.6L1089.4 197.4L1090.1 200.5L1090.1 203.9L1089.4 207.5L1088 211.4L1085.9 215.6L1083.1 219.9L1079.7 224.4L1075.6 229.1L1070.8 233.9L1065.5 238.7L1059.6 243.7L1053.1 248.6L1046.2 253.6L1038.8 258.5L1031.1 263.3L1023 268.1L1014.5 272.7L1005.9 277.2L997 281.5L988 285.5L978.9 289.4L969.8 293L960.7 296.3L951.7 299.4L942.8 302.1L934.1 304.4L925.7 306.5L917.5 308.1L909.7 309.4L902.3 310.4L895.4 310.9L888.9 311L883 310.8L877.6 310.2L872.8 309.1L868.6 307.8L865.1 306L862.3 303.9L860.1 301.4L858.6 298.6L859 299.4L858 296.4L857.8 293M871.1 288.8L871.1 291.4L871.7 293.7L871.5 293.1L872.6 295.2L874.4 297L876.7 298.5L879.7 299.6L883.2 300.5L887.3 301L891.9 301.3L897.1 301.1L902.7 300.7L908.7 299.9L915.2 298.8L922 297.4L929.1 295.7L936.5 293.7L944.2 291.4L952 288.9L960 286L968 283L976.1 279.8L984.2 276.3L992.2 272.7L1000.1 268.9L1007.8 265L1015.4 261L1022.6 256.9L1029.6 252.7L1036.2 248.6L1042.5 244.4L1048.3 240.2L1053.7 236.1L1058.5 232.1L1062.9 228.1L1066.7 224.3L1069.9 220.7L1072.6 217.2L1074.6 213.8L1076 210.7L1076.8 207.9L1077 205.2L1076.5 202.9L1076.3 202.3L1075 200.3L1073.1 198.6" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
      <g class="bead">
      <path d="M873.1 273.6A119 35 -24.1 1 0 1060.4 190.0" pathLength="59.8" fill="none" stroke-linecap="round" stroke-dasharray="0.1 300" stroke="${INK}" stroke-width="25"/>
      <path d="M873.1 273.6A119 35 -24.1 1 0 1060.4 190.0" pathLength="59.8" fill="none" stroke-linecap="round" stroke-dasharray="0.1 300" stroke="#fff" stroke-width="16"/></g>
      <g>
      <g transform="translate(1078 166) rotate(-52) scale(0.53)">
      <path d="M0 -44H20Q28 -44 28 -37Q28 -30 20 -30H0Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M0 44H20Q28 44 28 37Q28 30 20 30H0Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 -8L-66 -33Q-68 -36 -72 -36H-79Q-83 -36 -81 -32L-70 -6Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 8L-66 33Q-68 36 -72 36H-79Q-83 36 -81 32L-70 6Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-82 -3H-52Q-42 0 -52 3H-82Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M58 -9Q70 -5 70 0Q70 5 58 9L53 6Q57 0 53 -6Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/></g>
      <g transform="translate(1074 160) rotate(-52) scale(0.53)">
      <path d="M0 -44H20Q28 -44 28 -37Q28 -30 20 -30H0Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M0 44H20Q28 44 28 37Q28 30 20 30H0Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 -8L-66 -33Q-68 -36 -72 -36H-79Q-83 -36 -81 -32L-70 -6Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 8L-66 33Q-68 36 -72 36H-79Q-83 36 -81 32L-70 6Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-82 -3H-52Q-42 0 -52 3H-82Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M58 -9Q70 -5 70 0Q70 5 58 9L53 6Q57 0 53 -6Z" fill="${INK}" stroke="${INK}" stroke-width="16.9811320754717" stroke-linejoin="round" stroke-linecap="round"/></g>
      <g transform="translate(1074 160) rotate(-52) scale(0.53)">
      <path d="M0 -44H20Q28 -44 28 -37Q28 -30 20 -30H0Z" fill="#bfe3f7"/>
      <path d="M0 -44H20Q28 -44 28 -37Q28 -30 20 -30H0Z" fill="none" stroke="${INK}" stroke-width="3.773584905660377" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M0 44H20Q28 44 28 37Q28 30 20 30H0Z" fill="#bfe3f7"/>
      <path d="M0 44H20Q28 44 28 37Q28 30 20 30H0Z" fill="none" stroke="${INK}" stroke-width="3.773584905660377" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z" fill="#fff"/>
      <g>
      <clipPath id="comic-301"><path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z"/></clipPath>
      <g clip-path="url(#comic-301)">
      <path d="M-50 -90H40V-58H-50Z" fill="#ff2e63"/>
      <path d="M-16 -10L-34 -74L-24 -74L-2 -10Z" fill="#bfe3f7"/></g></g>
      <path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z" fill="none" stroke="${INK}" stroke-width="3.773584905660377" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z" fill="#fff"/>
      <g>
      <clipPath id="comic-302"><path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z"/></clipPath>
      <g clip-path="url(#comic-302)">
      <path d="M-50 0H40V90H-50Z" fill="#bfe3f7"/>
      <path d="M-50 58H40V90H-50Z" fill="#ff2e63"/></g></g>
      <path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z" fill="none" stroke="${INK}" stroke-width="3.773584905660377" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 -8L-66 -33Q-68 -36 -72 -36H-79Q-83 -36 -81 -32L-70 -6Z" fill="#ff2e63"/>
      <path d="M-46 -8L-66 -33Q-68 -36 -72 -36H-79Q-83 -36 -81 -32L-70 -6Z" fill="none" stroke="${INK}" stroke-width="3.773584905660377" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 8L-66 33Q-68 36 -72 36H-79Q-83 36 -81 32L-70 6Z" fill="#c4123f"/>
      <path d="M-46 8L-66 33Q-68 36 -72 36H-79Q-83 36 -81 32L-70 6Z" fill="none" stroke="${INK}" stroke-width="3.773584905660377" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z" fill="#fff"/>
      <g>
      <clipPath id="comic-303"><path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z"/></clipPath>
      <g clip-path="url(#comic-303)">
      <path d="M-90 3H90V20H-90Z" fill="#bfe3f7"/>
      ${dots(-60, -2, 80, 14, '#8fc4e6', 6, 2.4, 0.2)}</g></g>
      <path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z" fill="none" stroke="${INK}" stroke-width="3.773584905660377" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-82 -3H-52Q-42 0 -52 3H-82Z" fill="#ff2e63"/>
      <path d="M-82 -3H-52Q-42 0 -52 3H-82Z" fill="none" stroke="${INK}" stroke-width="3.773584905660377" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M58 -9Q70 -5 70 0Q70 5 58 9L53 6Q57 0 53 -6Z" fill="${INK}"/>
      <path d="M58 -9Q70 -5 70 0Q70 5 58 9L53 6Q57 0 53 -6Z" fill="none" stroke="${INK}" stroke-width="3.773584905660377" stroke-linejoin="round" stroke-linecap="round"/></g></g></g>
      <g transform="rotate(-2 946 347)">
      <path d="M873.0 337H1027.0V366H873.0Z" fill="${INK}"/>
      <path d="M869.0 332H1023.0V361H869.0Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="miter" stroke-linecap="round"/></g>
      ${word(first, 968, 281.4, 54, -4, 'num')}
      ${word(label, 946, 352.8, 16, -2, 'lab')}`],
    charged: [1067, 238, (first, rest, label) => `
      <path d="M1101 167L1311 177L1311 347L1059 357Z" fill="${INK}"/>
      <path d="M1095 160L1305 170L1305 340L1053 350Z" fill="#1fdc74"/>
      <g>
      <clipPath id="comic-14"><path d="M1095 160L1305 170L1305 340L1053 350Z"/></clipPath>
      <g clip-path="url(#comic-14)">
      ${rays(1190, 255, 16, '#b9ff5c')}</g></g>
      <path d="M1095 160L1305 170L1305 340L1053 350Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="miter" stroke-linecap="round"/>
      <g>
      <g class="burst">
      <path d="M1313.4 267.2L1276.8 281.2L1286.5 306L1257.6 311.2L1267 351.7L1226.3 331.6L1213.2 358.9L1188.4 338.9L1162.4 365.7L1150.5 331.9L1121.8 337.8L1119 311.7L1072.7 315.8L1099.5 282L1070.3 267.5L1095.2 247.7L1068 221.9L1107 214.9L1103.4 188.9L1132.8 189.2L1133.1 147.8L1168.2 175L1187.4 150.7L1207 174.9L1238.7 153.5L1242.4 188.7L1271.9 188.2L1268.5 214.2L1314.8 218.8L1280.7 246.9Z" fill="${INK}" transform="translate(6 7)"/>
      <path d="M1313.4 267.2L1276.8 281.2L1286.5 306L1257.6 311.2L1267 351.7L1226.3 331.6L1213.2 358.9L1188.4 338.9L1162.4 365.7L1150.5 331.9L1121.8 337.8L1119 311.7L1072.7 315.8L1099.5 282L1070.3 267.5L1095.2 247.7L1068 221.9L1107 214.9L1103.4 188.9L1132.8 189.2L1133.1 147.8L1168.2 175L1187.4 150.7L1207 174.9L1238.7 153.5L1242.4 188.7L1271.9 188.2L1268.5 214.2L1314.8 218.8L1280.7 246.9Z" fill="#ff6a1f" stroke="${INK}" stroke-width="5" stroke-linejoin="miter" stroke-linecap="round"/>
      <path d="M1289.5 264.8L1261.8 276.4L1267.7 295.3L1245.9 300.5L1252 331.2L1219.9 317L1208.4 336.8L1188.4 322.9L1167.3 342.2L1156.8 317.2L1134.4 320.3L1130.6 301L1094.6 303L1114.4 277L1092.7 265L1110.9 249.3L1090.8 229.2L1120.7 222.8L1119.5 203.3L1142.1 202.1L1143.6 171L1171.5 190.6L1187.5 173.3L1203.8 190.5L1229 175.4L1233.3 201.7L1255.9 202.7L1255 222.3L1290.7 226.8L1265.1 248.7Z" fill="#ffe600" stroke="${INK}" stroke-width="4" stroke-linejoin="miter" stroke-linecap="round"/>
      <g>
      <clipPath id="comic-15"><path d="M1287.5 264.6L1260.4 275.9L1266.2 294.4L1244.7 299.5L1250.7 329.5L1219.2 315.6L1208 335L1188.4 321.4L1167.7 340.2L1157.4 315.8L1135.4 318.8L1131.8 300L1096.5 302L1115.8 276.5L1094.6 264.8L1112.4 249.5L1092.7 229.8L1122 223.6L1120.8 204.5L1143 203.3L1144.4 172.9L1171.8 192.1L1187.6 175.2L1203.5 192L1228.2 177.3L1232.4 202.9L1254.6 203.9L1253.6 223.1L1288.7 227.4L1263.5 248.9Z"/></clipPath>
      <g clip-path="url(#comic-15)">
      ${dots(1080, 262, 1310, 350, '#ffb300', 9, 4.8, 0.3)}</g></g></g>
      <g class="bolt">
      <path d="M1334 62L1252 176H1292L1242 262H1278L1230 372L1354 222H1312L1368 138H1326L1368 62Z" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" transform="translate(6 6)"/>
      <path d="M1334 62L1252 176H1292L1242 262H1278L1230 372L1354 222H1312L1368 138H1326L1368 62Z" fill="#fff"/>
      <g>
      <clipPath id="comic-16"><path d="M1334 62L1252 176H1292L1242 262H1278L1230 372L1354 222H1312L1368 138H1326L1368 62Z"/></clipPath>
      <g clip-path="url(#comic-16)">
      <path class="shine" d="M1354 62L1284 176H1316L1270 262H1300L1230 372H1376V62Z" fill="#8ff3ff"/></g></g>
      <path d="M1334 62L1252 176H1292L1242 262H1278L1230 372L1354 222H1312L1368 138H1326L1368 62Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></g></g>
      <g transform="rotate(2 1106 348)">
      <path d="M1064.0 338H1156.0V367H1064.0Z" fill="${INK}"/>
      <path d="M1060.0 333H1152.0V362H1060.0Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="miter" stroke-linecap="round"/></g>
      ${word(first, 1166, 254.9, 58, -4, 'num')}
      ${word(rest, 1168, 296.2, 34, -4, 'num')}
      <g class="zap">${word('ZAP!', 1214, 139.5, 32, -12, 'num sound', '#ff5fae')}</g>
      ${word(label, 1106, 353.8, 16, 2, 'lab')}`],
    driven: [0, 637, (first, rest, label) => `
      <path d="M6 15L658 3L624 159L6 153Z" fill="${INK}"/>
      <path d="M0 8L652 -4L618 152L0 146Z" fill="#ffe600"/>
      <g>
      <clipPath id="comic-101"><path d="M0 8L652 -4L618 152L0 146Z"/></clipPath>
      <g clip-path="url(#comic-101)">
      ${rays(520, 96, 22, '#ffb300', 720)}
      <path d="M0 104Q70 62 150 92Q230 52 320 90Q400 58 480 88Q560 60 660 92V160H0Z" fill="#1fdc74" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      ${dots(0, 70, 660, 125, '#0fa955', 9, 4.4, 0.3)}
      <path d="M-4 116H660V160H-4Z" fill="#4a4854" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <path class="lines" d="M20 131H60L56 138H16ZM98 131H138L134 138H94ZM176 131H216L212 138H172ZM254 131H294L290 138H250ZM332 131H372L368 138H328ZM410 131H450L446 138H406ZM488 131H528L524 138H484ZM566 131H606L602 138H562ZM644 131H684L680 138H640ZM722 131H762L758 138H718ZM800 131H840L836 138H796ZM878 131H918L914 138H874ZM956 131H996L992 138H952ZM1034 131H1074L1070 138H1030ZM1112 131H1152L1148 138H1108ZM1190 131H1230L1226 138H1186Z" fill="#fff"/></g></g>
      <path d="M0 8L652 -4L618 152L0 146Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="miter" stroke-linecap="round"/>
      <g>
      <path class="puff" d="M393 135.2A8.4 8.4 0 0 1 382.3 145.6A9.4 9.4 0 0 1 365.5 146.8A8.7 8.7 0 0 1 352.5 138.2A7.6 7.6 0 0 1 351 124.8A8.4 8.4 0 0 1 361.7 114.4A9.4 9.4 0 0 1 378.5 113.2A8.7 8.7 0 0 1 391.5 121.8A7.6 7.6 0 0 1 393 135.2Z" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
      <path class="puff" d="M356.3 144.5A5.7 5.7 0 0 1 349 151.6A6.4 6.4 0 0 1 337.6 152.5A5.9 5.9 0 0 1 328.7 146.6A5.2 5.2 0 0 1 327.7 137.5A5.7 5.7 0 0 1 335 130.4A6.4 6.4 0 0 1 346.4 129.5A5.9 5.9 0 0 1 355.3 135.4A5.2 5.2 0 0 1 356.3 144.5Z" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
      <path class="puff" d="M412.3 146.5A5.7 5.7 0 0 1 405 153.6A6.4 6.4 0 0 1 393.6 154.5A5.9 5.9 0 0 1 384.7 148.6A5.2 5.2 0 0 1 383.7 139.5A5.7 5.7 0 0 1 391 132.4A6.4 6.4 0 0 1 402.4 131.5A5.9 5.9 0 0 1 411.3 137.4A5.2 5.2 0 0 1 412.3 146.5Z" fill="#fff" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
      <g transform="translate(516 76) rotate(-7) scale(1.06)">
      <g class="body"><g class="luggage">
      <path d="M-34 -88H8V-64H-34Z" fill="#8a5cff" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-22 -88V-95H-4V-88" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M10 -82H40V-64H10Z" fill="#5ff0dc" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-24 -88V-64M-2 -88V-64M25 -82V-64" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></g>
      <path d="M-128 20Q-130 -6 -106 -13L-78 -20L-42 -56Q-35 -63 -24 -63H22Q36 -63 46 -55L84 -20L114 -13Q132 -8 132 12V26Q132 38 120 38H-116Q-128 38 -128 28Z" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" transform="translate(6 7)"/>
      <path d="M-128 20Q-130 -6 -106 -13L-78 -20L-42 -56Q-35 -63 -24 -63H22Q36 -63 46 -55L84 -20L114 -13Q132 -8 132 12V26Q132 38 120 38H-116Q-128 38 -128 28Z" fill="#ff2e63"/>
      <g>
      <clipPath id="comic-103"><path d="M-128 20Q-130 -6 -106 -13L-78 -20L-42 -56Q-35 -63 -24 -63H22Q36 -63 46 -55L84 -20L114 -13Q132 -8 132 12V26Q132 38 120 38H-116Q-128 38 -128 28Z"/></clipPath>
      <g clip-path="url(#comic-103)">
      <path d="M-140 14H140V44H-140Z" fill="#c4123f"/>
      ${dots(-130, -20, 134, 16, '#c4123f', 8, 3.6, 0.2)}
      <path d="M-100 -8H60L54 -3H-106Z" fill="#fff"/></g></g>
      <path d="M-62 -20L-34 -49Q-30 -53 -24 -53H-6V-20ZM4 -20V-53H21Q31 -53 38 -47L66 -20Z" fill="#bfe3f7" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-44 -24L-22 -49H-14L-36 -24ZM12 -24L34 -46L40 -41L24 -24Z" fill="#fff"/>
      <path d="M-1 -18V34M-22 -4H-10" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-128 20Q-130 -6 -106 -13L-78 -20L-42 -56Q-35 -63 -24 -63H22Q36 -63 46 -55L84 -20L114 -13Q132 -8 132 12V26Q132 38 120 38H-116Q-128 38 -128 28Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M116 -8Q130 -4 130 8H112Z" fill="#ffe600" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-127 -2H-114V10H-128Z" fill="#ff6a1f" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></g>
      <path d="M-102 36A26 26 0 1 1 -50 36A26 26 0 1 1 -102 36Z" fill="${INK}"/>
      <path d="M-91 36A15 15 0 1 1 -61 36A15 15 0 1 1 -91 36Z" fill="#fff"/>
      <path class="spokes" d="M-91 36H-61M-76 21V51M-86.6 25.4L-65.4 46.6M-65.4 25.4L-86.6 46.6" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-80 36A4 4 0 1 1 -72 36A4 4 0 1 1 -80 36Z" fill="${INK}"/>
      <path d="M54 36A26 26 0 1 1 106 36A26 26 0 1 1 54 36Z" fill="${INK}"/>
      <path d="M65 36A15 15 0 1 1 95 36A15 15 0 1 1 65 36Z" fill="#fff"/>
      <path class="spokes front" d="M65 36H95M80 21V51M69.4 25.4L90.6 46.6M90.6 25.4L69.4 46.6" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M76 36A4 4 0 1 1 84 36A4 4 0 1 1 76 36Z" fill="${INK}"/></g></g>
      ${word(first, 188, 103.4, 76, -4, 'num')}
      ${word('VROOM!', 356, 11.7, 27, -9, 'num sound', '#ff2e63')}
      <g class="caption" style="transform-origin:0px 150px">
      <g transform="rotate(-3 62 150)">
      <path d="M5.0 140H127.0V169H5.0Z" fill="${INK}"/>
      <path d="M1.0 135H123.0V164H1.0Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="miter" stroke-linecap="round"/></g>
      ${word(label, 62, 155.8, 16, -3, 'lab')}</g>`, 0, 155],
    flown: [665, 645, (first, rest, label) => `
      <path d="M688 4L1316 15L1316 151L654 161Z" fill="${INK}"/>
      <path d="M682 -3L1310 8L1310 144L648 154Z" fill="#12b5ff"/>
      <g>
      <clipPath id="comic-102"><path d="M682 -3L1310 8L1310 144L648 154Z"/></clipPath>
      <g clip-path="url(#comic-102)">
      ${dots(650, 40, 1315, 156, '#0a86d6', 9, 4.6, 0.6)}
      <path class="cloud" d="M1100.2 156.8A16.5 16.5 0 0 1 1076 173.7A25.8 25.8 0 0 1 1030.8 183.1A29 29 0 0 1 979.1 182A24.3 24.3 0 0 1 937.1 170.8A14.5 14.5 0 0 1 918.3 152.9A12 12 0 0 1 928.6 134.1A21.6 21.6 0 0 1 964.8 120.4A28.4 28.4 0 0 1 1015.3 116.1A27.6 27.6 0 0 1 1064.1 122.5A19.7 19.7 0 0 1 1095.7 137.7A11 11 0 0 1 1100.2 156.8Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <path class="cloud" d="M1328.9 140.9A16.3 16.3 0 0 1 1303.9 156A23.2 23.2 0 0 1 1263 162A23.3 23.3 0 0 1 1221.7 156.5A16.7 16.7 0 0 1 1195.7 141.7A10.4 10.4 0 0 1 1195.1 123.1A16.3 16.3 0 0 1 1220.1 108A23.2 23.2 0 0 1 1261 102A23.3 23.3 0 0 1 1302.3 107.5A16.7 16.7 0 0 1 1328.3 122.3A10.4 10.4 0 0 1 1328.9 140.9Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <path class="cloud" d="M958.7 17.8A10.9 10.9 0 0 1 942.7 28.9A19.1 19.1 0 0 1 909 34A20 20 0 0 1 873.5 30.6A13 13 0 0 1 852.7 20.4A7.2 7.2 0 0 1 856.4 8.2A15.6 15.6 0 0 1 882.8 -0.4A20.6 20.6 0 0 1 919.6 -1.3A17.3 17.3 0 0 1 949.6 5.9A8.4 8.4 0 0 1 958.7 17.8Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></g></g>
      <path d="M682 -3L1310 8L1310 144L648 154Z" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="miter" stroke-linecap="round"/>
      <g>
      <path d="M896 170C984 162 1062 122 1120 62L1140 92C1076 152 1000 188 902 194Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M914 182C994 172 1068 136 1128 78" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
      <g class="plane">
      <g transform="translate(1192 42) rotate(-28) scale(1.34)">
      <path d="M0 -44H20Q28 -44 28 -37Q28 -30 20 -30H0Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M0 44H20Q28 44 28 37Q28 30 20 30H0Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 -8L-66 -33Q-68 -36 -72 -36H-79Q-83 -36 -81 -32L-70 -6Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 8L-66 33Q-68 36 -72 36H-79Q-83 36 -81 32L-70 6Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-82 -3H-52Q-42 0 -52 3H-82Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M58 -9Q70 -5 70 0Q70 5 58 9L53 6Q57 0 53 -6Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/></g>
      <g transform="translate(1188 36) rotate(-28) scale(1.34)">
      <path d="M0 -44H20Q28 -44 28 -37Q28 -30 20 -30H0Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M0 44H20Q28 44 28 37Q28 30 20 30H0Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 -8L-66 -33Q-68 -36 -72 -36H-79Q-83 -36 -81 -32L-70 -6Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 8L-66 33Q-68 36 -72 36H-79Q-83 36 -81 32L-70 6Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-82 -3H-52Q-42 0 -52 3H-82Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M58 -9Q70 -5 70 0Q70 5 58 9L53 6Q57 0 53 -6Z" fill="${INK}" stroke="${INK}" stroke-width="7.462686567164178" stroke-linejoin="round" stroke-linecap="round"/></g>
      <g transform="translate(1188 36) rotate(-28) scale(1.34)">
      <path d="M0 -44H20Q28 -44 28 -37Q28 -30 20 -30H0Z" fill="#bfe3f7"/>
      <path d="M0 -44H20Q28 -44 28 -37Q28 -30 20 -30H0Z" fill="none" stroke="${INK}" stroke-width="2.388059701492537" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M0 44H20Q28 44 28 37Q28 30 20 30H0Z" fill="#bfe3f7"/>
      <path d="M0 44H20Q28 44 28 37Q28 30 20 30H0Z" fill="none" stroke="${INK}" stroke-width="2.388059701492537" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z" fill="#fff"/>
      <g>
      <clipPath id="comic-401"><path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z"/></clipPath>
      <g clip-path="url(#comic-401)">
      <path d="M-50 -90H40V-58H-50Z" fill="#ff2e63"/>
      <path d="M-16 -10L-34 -74L-24 -74L-2 -10Z" fill="#bfe3f7"/></g></g>
      <path d="M28 -10L-12 -74Q-15 -79 -21 -79H-31Q-36 -79 -34 -74L-16 -10Z" fill="none" stroke="${INK}" stroke-width="2.388059701492537" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z" fill="#fff"/>
      <g>
      <clipPath id="comic-402"><path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z"/></clipPath>
      <g clip-path="url(#comic-402)">
      <path d="M-50 0H40V90H-50Z" fill="#bfe3f7"/>
      <path d="M-50 58H40V90H-50Z" fill="#ff2e63"/></g></g>
      <path d="M28 10L-12 74Q-15 79 -21 79H-31Q-36 79 -34 74L-16 10Z" fill="none" stroke="${INK}" stroke-width="2.388059701492537" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 -8L-66 -33Q-68 -36 -72 -36H-79Q-83 -36 -81 -32L-70 -6Z" fill="#ff2e63"/>
      <path d="M-46 -8L-66 -33Q-68 -36 -72 -36H-79Q-83 -36 -81 -32L-70 -6Z" fill="none" stroke="${INK}" stroke-width="2.388059701492537" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-46 8L-66 33Q-68 36 -72 36H-79Q-83 36 -81 32L-70 6Z" fill="#c4123f"/>
      <path d="M-46 8L-66 33Q-68 36 -72 36H-79Q-83 36 -81 32L-70 6Z" fill="none" stroke="${INK}" stroke-width="2.388059701492537" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z" fill="#fff"/>
      <g>
      <clipPath id="comic-403"><path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z"/></clipPath>
      <g clip-path="url(#comic-403)">
      <path d="M-90 3H90V20H-90Z" fill="#bfe3f7"/>
      ${dots(-60, -2, 80, 14, '#8fc4e6', 6, 2.4, 0.2)}</g></g>
      <path d="M80 0C80 -8 68 -14 50 -14H-42C-58 -13 -72 -7 -80 -2V2C-72 7 -58 13 -42 14H50C68 14 80 8 80 0Z" fill="none" stroke="${INK}" stroke-width="2.388059701492537" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M-82 -3H-52Q-42 0 -52 3H-82Z" fill="#ff2e63"/>
      <path d="M-82 -3H-52Q-42 0 -52 3H-82Z" fill="none" stroke="${INK}" stroke-width="2.388059701492537" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M58 -9Q70 -5 70 0Q70 5 58 9L53 6Q57 0 53 -6Z" fill="${INK}"/>
      <path d="M58 -9Q70 -5 70 0Q70 5 58 9L53 6Q57 0 53 -6Z" fill="none" stroke="${INK}" stroke-width="2.388059701492537" stroke-linejoin="round" stroke-linecap="round"/></g></g></g>
      ${word(first, 872, 102.6, 74, -4, 'num')}
      ${word('NYOOM!', 996, 5.4, 26, -9, 'num sound', '#ffe600')}
      <g class="caption" style="transform-origin:665px 157px">
      <g transform="rotate(-2 722 157)">
      <path d="M669.0 147H783.0V176H669.0Z" fill="${INK}"/>
      <path d="M665.0 142H779.0V171H665.0Z" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="miter" stroke-linecap="round"/></g>
      ${word(label, 722, 162.8, 16, -2, 'lab')}</g>`, 0, 155]
  };
