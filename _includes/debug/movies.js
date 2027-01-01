// Debug controls for the Movies section in js/movies.js and _sass/movies.scss.
// The other colors, tickets, banners and folds we tried live only here, so they never ship.
(function () {
  const movies = window.movieTickets;
  if (!movies) return;
  const { section, settings } = movies;
  const original = Object.assign({}, settings);
  const defaults = { look: 'neon', ticket: 'nofooter', banner: 'outline', folds: 'none', tint: 'stub', art: 'round', hail: 'h2' };
  const picked = Object.assign({}, defaults);

  const style = document.createElement('style');
  style.textContent = `
    /* Colors, the versions of B3 from Sketch plus two calmer test patterns */
    :is(.movies, .swatch)[data-look="original"]{ --bg: #1f1412; --head: #ffc531; --card: #f8ecd0; --rank: #ffc531; --rank-ink: #2b1d14; --strip: #c93a26; --strip-ink: #f8ecd0; --tag: #f8ecd0; --tag-ink: #2b1d14; --dash: #1f1412; }
    :is(.movies, .swatch)[data-look="matinee"]{ --bg: #fbf3df; --head: #d93a28; --card: #1f1412; --rank: #ffc531; --rank-ink: #2b1d14; --strip: #1f1412; --strip-ink: #f8ecd0; --tag: #ffc531; --tag-ink: #2b1d14; --dash: #fbf3df; }
    :is(.movies, .swatch)[data-look="curtain"]{ --bg: #c42a1e; --head: #ffc531; --card: #f8ecd0; --rank: #1f1412; --rank-ink: #f8ecd0; --strip: #1f1412; --strip-ink: #f8ecd0; --tag: #1f1412; --tag-ink: #f8ecd0; --dash: #c42a1e; }
    :is(.movies, .swatch)[data-look="popcorn"]{ --bg: #ffc531; --head: #c22a1a; --card: #fffaf0; --rank: #c22a1a; --rank-ink: #fffaf0; --strip: #1f1412; --strip-ink: #ffc531; --tag: #1f1412; --tag-ink: #ffc531; --dash: #ffc531; }
    :is(.movies, .swatch)[data-look="technicolor"]{ --bg: #2c0f52; --head: #ff3d7f; --card: #fff4df; --rank: #ff3d7f; --rank-ink: #2c0f52; --strip: #ffc531; --strip-ink: #2c0f52; --tag: #21c7b7; --tag-ink: #2c0f52; --dash: #2c0f52; }
    .movies[data-look="technicolor"] .pick:nth-child(2){ --rank: #ff7a2f; }
    .movies[data-look="technicolor"] .pick:nth-child(3){ --rank: #ffc531; }
    .movies[data-look="technicolor"] .pick:nth-child(4){ --rank: #21c7b7; }
    .movies[data-look="technicolor"] .pick:nth-child(5){ --rank: #9b7bff; }
    :is(.movies, .swatch)[data-look="acid"]{ --bg: #c8ff1a; --head: #5a12ff; --card: #0e0a1f; --rank: #ff5a1f; --rank-ink: #0e0a1f; --strip: #5a12ff; --strip-ink: #c8ff1a; --tag: #ff5a1f; --tag-ink: #0e0a1f; --dash: #c8ff1a; }
    :is(.movies, .swatch)[data-look="glasses"]{ --bg: #f5f2ea; --head: #ff2438; --card: #141414; --rank: #ff4a58; --rank-ink: #141414; --strip: #141414; --strip-ink: #f5f2ea; --tag: #141414; --tag-ink: #f5f2ea; --dash: #f5f2ea; }
    .movies[data-look="glasses"] .pick:nth-child(2){ --rank: #1fcfe8; }
    .movies[data-look="glasses"] .pick:nth-child(3){ --rank: #ff4a58; }
    .movies[data-look="glasses"] .pick:nth-child(4){ --rank: #1fcfe8; }
    .movies[data-look="glasses"] .pick:nth-child(5){ --rank: #ff4a58; }
    :is(.movies, .swatch)[data-look="golden"]{ --bg: linear-gradient(#2b1055, #c9326f 40%, #ff8a3c 74%, #ffd166); --head: #ffe9c2; --card: #2b1055; --rank: #fff3d6; --rank-ink: #2b1055; --strip: #2b1055; --strip-ink: #ffd166; --tag: #ff8a3c; --tag-ink: #2b1055; --dash: #ff8a3c; }
    :is(.movies, .swatch)[data-look="bubblegum"]{ --bg: #ff9ad5; --head: #e0001f; --card: #1d2bff; --rank: #ffe21a; --rank-ink: #1a1466; --strip: #1d2bff; --strip-ink: #ffe21a; --tag: #ffe21a; --tag-ink: #1a1466; --dash: #ff9ad5; }
    :is(.movies, .swatch)[data-look="bars"]{ --bg: linear-gradient(90deg, #c4c4c4 0 14.286%, #ffe11a 14.286% 28.571%, #22dbe6 28.571% 42.857%, #35d455 42.857% 57.143%, #ff5fd2 57.143% 71.429%, #ff4b3e 71.429% 85.714%, #5b86ff 85.714% 100%); --head: #111; --card: #fff; --rank: #111; --rank-ink: #fff; --strip: #111; --strip-ink: #fff; --tag: #111; --tag-ink: #fff; --dash: #f2f2f2; }

    .movies[data-look="technicolor"] .headline{ text-shadow: 0 -.041em #ff7a2f, 0 -.082em #ffc531, 0 -.123em #21c7b7; }
    .movies[data-look="glasses"] .headline{
      position: relative;
      left: -.032em;
      &::after{ content: attr(data-text) / ''; position: absolute; inset: 0 auto auto .064em; width: 100%; color: #00c8e6; mix-blend-mode: multiply; }
    }
    .movies[data-look="bars"] .stats{
      .stat:nth-child(1) b{ color: #ffe11a; }
      .stat:nth-child(2) b{ color: #22dbe6; }
      .stat:nth-child(3) b{ color: #ff5fd2; }
      .stat:nth-child(4) b{ color: #ff6a5e; }
    }

    /* Two calmer takes on the test pattern: faded bars, and bars only in the details */
    :is(.movies, .swatch)[data-look="faded"]{ --bg: linear-gradient(90deg, #d8d0bf 0 14.286%, #f5cf5a 14.286% 28.571%, #6fcfca 28.571% 42.857%, #86cc7c 42.857% 57.143%, #ee8fbd 57.143% 71.429%, #ee7a63 71.429% 85.714%, #7d9fe6 85.714% 100%); --head: #2c2723; --card: #fffaf0; --rank: #2c2723; --rank-ink: #fffaf0; --strip: #2c2723; --strip-ink: #fffaf0; --tag: #2c2723; --tag-ink: #fffaf0; --dash: #8d857a; }
    .movies[data-look="faded"] .stat:nth-child(1) b{ color: #f5cf5a; }
    .movies[data-look="faded"] .stat:nth-child(2) b{ color: #6fcfca; }
    .movies[data-look="faded"] .stat:nth-child(3) b{ color: #ee8fbd; }
    .movies[data-look="faded"] .stat:nth-child(4) b{ color: #f28a74; }
    :is(.movies, .swatch)[data-look="signoff"]{ --bg: #1a1a20; --head: #ead193; --card: #f6f0e2; --rank: #ead193; --rank-ink: #1a1a20; --strip: #2d2d37; --strip-ink: #f6f0e2; --tag: #f6f0e2; --tag-ink: #1a1a20; --dash: #77778a; }
    .movies[data-look="signoff"] .pick:nth-child(1){ --rank: #ead193; }
    .movies[data-look="signoff"] .pick:nth-child(2){ --rank: #a5cdc7; }
    .movies[data-look="signoff"] .pick:nth-child(3){ --rank: #adc8a2; }
    .movies[data-look="signoff"] .pick:nth-child(4){ --rank: #dfb0c3; }
    .movies[data-look="signoff"] .pick:nth-child(5){ --rank: #dd9a89; }
    .movies[data-look="signoff"] .stat:nth-child(1) b{ color: #ead193; }
    .movies[data-look="signoff"] .stat:nth-child(2) b{ color: #a5cdc7; }
    .movies[data-look="signoff"] .stat:nth-child(3) b{ color: #dfb0c3; }
    .movies[data-look="signoff"] .stat:nth-child(4) b{ color: #e5a594; }
    .movies[data-look="signoff"] .headline{ color: #0000; background: linear-gradient(90deg, #ddd6c6 0 14.286%, #ead193 14.286% 28.571%, #a5cdc7 28.571% 42.857%, #adc8a2 42.857% 57.143%, #dfb0c3 57.143% 71.429%, #dd9a89 71.429% 85.714%, #9badcf 85.714% 100%); background-clip: text; -webkit-background-clip: text; }

    /* The small previews: the headline over a stub and the stats, on the background */
    .swatch { box-sizing: border-box; flex: none; width: 30px; height: 22px; border: 1px solid #0003; border-radius: 5px; background: var(--bg); }
    .swatch::before { content: ''; display: block; height: 100%; background: linear-gradient(var(--head), var(--head)) 4px 4px / 20px 5px no-repeat, linear-gradient(var(--rank), var(--rank)) 4px 11px / 9px 5px no-repeat, linear-gradient(var(--strip), var(--strip)) 15px 11px / 9px 5px no-repeat; }
    .swatch[data-look="signoff"]::before { background: linear-gradient(90deg, #ddd6c6 0 14.286%, #ead193 14.286% 28.571%, #a5cdc7 28.571% 42.857%, #adc8a2 42.857% 57.143%, #dfb0c3 57.143% 71.429%, #dd9a89 71.429% 85.714%, #9badcf 85.714% 100%) 4px 4px / 20px 5px no-repeat, linear-gradient(#a5cdc7, #a5cdc7) 4px 11px / 9px 5px no-repeat, linear-gradient(#dfb0c3, #dfb0c3) 15px 11px / 9px 5px no-repeat; }
    #debug button[aria-pressed=true] .swatch { border-color: #fff5; }

    /* FILM LOG tickets. They have an outline, and a year down the side. */
    .movies .tag-year, .movies .tag-back, .movies .tag-name small { display: none; }
    @media (min-width: 640px) { .movies[data-ticket] .tag-name small { display: block; font: 700 1em/1 Montserrat, sans-serif; text-align: center; } }
    .movies[data-ticket] .tag-frame { padding: 0; border: .055em solid; border-radius: .17em; background: none; }
    .movies[data-ticket] .tag-title { padding: 0; background: none; }
    .movies[data-ticket] .tag-name { padding: .13em .24em .15em; }
    .movies[data-ticket] .tag-name small { margin-top: .55em; padding: 0; color: inherit; font-size: .2em; letter-spacing: .2em; }
    .movies[data-ticket] .tag-year { display: block; writing-mode: vertical-rl; rotate: 180deg; padding: .1em .16em; background: var(--tag-ink); color: var(--tag);
      font: 900 .44em/1 'Big Shoulders Display', sans-serif; letter-spacing: .07em; text-align: center; }
    .movies[data-ticket="noyear"] .tag-year { display: none; }
    .movies[data-ticket="noyear"] .tag-name { padding-inline: .3em; }
    /* Filled footer: like the one that ships, with Admit one on a solid band under the name */
    .movies[data-ticket="footer"] .tag-frame { padding: .06em .06em 0; border: 0; border-radius: .18em; background: var(--tag-ink); }
    .movies[data-ticket="footer"] .tag-name { padding: 0; }
    .movies[data-ticket="footer"] .tag-title { padding: .15em .28em .1em; border-radius: .12em .12em 0 0; background: var(--tag); }
    .movies[data-ticket="footer"] .tag-name small { margin: 0; padding: .5em 0 .55em .24em; color: var(--tag); font-size: max(.24em, 10px); letter-spacing: .24em; }
    .movies[data-ticket="footer"] .tag-year { display: none; }
    /* Tear-off: no frame, and a row of punched holes between the year and the name */
    .movies[data-ticket="tearoff"] .tag-paper { padding-block: .14em; --bite: #0000 92%, #000;
      mask:
        radial-gradient(circle .055em at 1.08em 50%, var(--bite)) 0 0 / 100% .2em no-repeat round,
        radial-gradient(circle var(--hole) at 0 50%, var(--bite)) 0 var(--corner) / 100% var(--step) repeat-y,
        radial-gradient(circle var(--hole) at 100% 50%, var(--bite)) 0 var(--corner) / 100% var(--step) repeat-y,
        radial-gradient(circle var(--corner) at 0 0, var(--bite)) 0 0 / 51% 51% no-repeat,
        radial-gradient(circle var(--corner) at 100% 0, var(--bite)) 100% 0 / 51% 51% no-repeat,
        radial-gradient(circle var(--corner) at 0 100%, var(--bite)) 0 100% / 51% 51% no-repeat,
        radial-gradient(circle var(--corner) at 100% 100%, var(--bite)) 100% 100% / 51% 51% no-repeat;
      mask-composite: intersect, intersect, intersect, add, add, add, add; }
    .movies[data-ticket="tearoff"] .tag-frame { border-color: #0000; }
    .movies[data-ticket="tearoff"] .tag-year { background: none; color: inherit; font-size: .5em; padding-inline: .12em .34em; }
    .movies[data-ticket="tearoff"] .tag-name { padding-left: .32em; }
    /* Stack: the same ticket with two more fanned out behind it */
    .movies[data-ticket="stack"] .tag-back { display: block; position: absolute; inset: 0; z-index: -1; background: color-mix(in srgb, var(--tag) 72%, var(--tag-ink)); rotate: 5deg; translate: .06em .1em; }
    .movies[data-ticket="stack"] .tag-back + .tag-back { background: color-mix(in srgb, var(--tag) 50%, var(--tag-ink)); rotate: 10deg; translate: .12em .2em; }

    /* Bottom banners: the labels on a solid band, or a line above them */
    .movies[data-banner="band"] .stats { --band-dash: var(--band); }
    .movies[data-banner="band"] .stat-frame { grid-template-rows: 1fr var(--band) var(--tail, 0px); padding: var(--ft, 3px) var(--fr, 0px) 0 var(--fl, 0px); border: 0; background: var(--strip-ink);
      b { padding-bottom: .2em; background: var(--strip); border-radius: max(0px, var(--rtl, 0px) - 3px) max(0px, var(--rtr, 0px) - 3px) 0 0; }
      span { color: var(--strip); }
      &::after { content: ''; background: var(--strip); } }
    .movies[data-banner="line"] .stats { --rule: 3px; }
    .movies[data-banner="line"] .stat-frame { b { padding-bottom: .2em; } span { border-top: 3px solid var(--strip-ink); } }
    .movies:is([data-banner="band"], [data-banner="line"]) .stat b { align-content: center; }`;
  style.textContent += `
    /* Ticket colors. Each poster's own color ships, and here it also wins over the looks above. */
    .movies:not([data-tint]) .pick.tinted, .movies[data-tint="whole"] .pick.tinted { --rank: var(--poster-color); --rank-ink: var(--poster-ink); }
    .movies[data-tint="look"] .pick:where(.tinted) { --rank: inherit; --rank-ink: inherit; }
    .movies[data-tint="whole"] .pick.tinted { --card: var(--poster-color); }

    /* The first poster style, a plain pale frame. The rounded line, Ic in Sketch, is the one that ships. */
    .movies[data-art="frame"] {
      .poster { --ix: clamp(10px, 2.8cqi - 17.6px, 16px); --iy: 30px; background: var(--card, #eef0ff); }
      .poster img { outline: 0; border-radius: 4px; }
      .mirror, .poster::after, .paper::after { display: none; }
    }
    /* I2c: an even offset of the ticket's outline, without the small holes. The corners curve
       around the same points as the ticket's own. The top and bottom get a little extra, because the
       holes there make the gap look smaller than it is. */
    .poster-line { display: none; }
    .movies[data-art="notch"] {
      .poster { --ix: calc(clamp(10px, 2.8cqi - 17.6px, 16px) + 3px); --iy: calc(var(--ix) + var(--hole) / 2 + .5px); --curve: calc(var(--corner) + var(--ix)); }
      .poster > img { outline: 0; --left: calc(-1 * var(--ix)); --right: calc(100% + var(--ix)); --top: calc(-1 * var(--iy)); --bottom: calc(100% + var(--iy)); --cut: #0000 calc(var(--curve) - .5px), #000 var(--curve); border-radius: 0;
        mask:
          radial-gradient(circle at var(--left) var(--top), var(--cut)) 0 0 / 51% 51% no-repeat,
          radial-gradient(circle at var(--right) var(--top), var(--cut)) 100% 0 / 51% 51% no-repeat,
          radial-gradient(circle at var(--left) var(--bottom), var(--cut)) 0 100% / 51% 51% no-repeat,
          radial-gradient(circle at var(--right) var(--bottom), var(--cut)) 100% 100% / 51% 51% no-repeat; }
      /* The straight parts are a border, and the corners are discs with their middles cut out */
      .poster-line { display: block; position: absolute; box-sizing: border-box; pointer-events: none; --gx: calc(var(--ix) - 1.5px); --gy: calc(var(--iy) - 1.5px); inset: var(--gy) var(--gx); border: 3px solid var(--rank);
        --left: calc(-1 * var(--gx)); --right: calc(100% + var(--gx)); --top: calc(-1 * var(--gy)); --bottom: calc(100% + var(--gy));
        --disc: var(--rank) calc(var(--curve) + 1.25px), #0000 calc(var(--curve) + 1.75px);
        --cut: #0000 calc(var(--curve) - 1.75px), #000 calc(var(--curve) - 1.25px);
        background:
          radial-gradient(circle at var(--left) var(--top), var(--disc)) 0 0 / 50% 50% no-repeat border-box,
          radial-gradient(circle at var(--right) var(--top), var(--disc)) 100% 0 / 50% 50% no-repeat border-box,
          radial-gradient(circle at var(--left) var(--bottom), var(--disc)) 0 100% / 50% 50% no-repeat border-box,
          radial-gradient(circle at var(--right) var(--bottom), var(--disc)) 100% 100% / 50% 50% no-repeat border-box;
        mask:
          radial-gradient(circle at var(--left) var(--top), var(--cut)) 0 0 / 51% 51% no-repeat,
          radial-gradient(circle at var(--right) var(--top), var(--cut)) 100% 0 / 51% 51% no-repeat,
          radial-gradient(circle at var(--left) var(--bottom), var(--cut)) 0 100% / 51% 51% no-repeat,
          radial-gradient(circle at var(--right) var(--bottom), var(--cut)) 100% 100% / 51% 51% no-repeat; }
    }
  `;
  document.head.append(style);

  const span = (className, text = '') => Object.assign(document.createElement('span'), { className, textContent: text });
  const picks = section.querySelectorAll('.pick');
  picks.forEach((pick) => pick.querySelector('.poster').append(span('poster-line'))); // for I2c

  // The two Project Hail Mary posters to choose from
  const HAIL = { h2: ['#d08bf1', '#1d0b33'], h1: ['#ce8e4f', '#1a0f08'] };
  function setHail(name) {
    const src = `/img/movies/posters/project-hail-mary-${name}.jpg`;
    const [color, ink] = HAIL[name];
    picks[0].querySelector('img').src = src;
    Object.entries({ '--poster': `url('${src}')`, '--poster-color': color, '--poster-ink': ink }).forEach(([key, value]) => picks[0].style.setProperty(key, value));
  }

  // The pieces that only some tickets need
  section.querySelector('.tag-frame').prepend(span('tag-year', '2026'));
  section.querySelector('.tag-name').append(Object.assign(document.createElement('small'), { textContent: 'Admit one' }));
  section.querySelector('.tag').prepend(span('tag-back wide-ticket'), span('tag-back wide-ticket'));
  const headline = section.querySelector('.headline');
  headline.dataset.text = headline.textContent;

  // The fold options from Sketch: a shape, and how thick to draw it. Without a thickness it is filled, softly.
  const FOLDS = {
    three: ['M52 62q18 -14 30 4M88 84q20 -6 24 14M48 104q16 10 28 -4', 5],
    none: ['', 0],
    one: ['M48 80q22 20 46 -6', 6],
    creases: ['M95 12q0 18 -11 28M140 71q-16 3 -27 -5M93 134q0 -18 -11 -27M22 113q16 -3 24 -15M24 38q16 2 23 13', 5],
    soft: ['M42 66q20 -28 46 -2q-22 -9 -46 2zM84 82q30 -10 33 22q-11 -18 -33 -22zM38 98q20 22 44 2q-10 26 -30 20q-12 -5 -14 -22z', 0],
    bold: ['M42 66q20 -24 42 0M68 98q24 12 38 -14', 8],
  };
  let popped = '';
  fetch('/img/movies/cursors/kernel-popped.svg').then((file) => file.text()).then((text) => { popped = text.trim(); });
  // The popped cursor gets the same folds, a little thicker because it is so small
  function setFolds(name) {
    const [folds, thick] = FOLDS[name];
    movies.drawKernels(folds, thick);
    if (!folds || !popped) { section.style.removeProperty('--popped'); return; }
    const paint = thick ? `fill='none' stroke='#e9b44a' stroke-width='${thick * 1.6}' stroke-linecap='round'` : "fill='#e9b44a' fill-opacity='.6'";
    const svg = popped.replace(/<\/g>\s*<\/svg>$/, (end) => `<path d='${folds}' ${paint}/>${end}`);
    section.style.setProperty('--popped', `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);
  }
  function choose(key, value) {
    picked[key] = value;
    if (key === 'folds') setFolds(value);
    else if (key === 'hail') setHail(value);
    else if (value === defaults[key]) delete section.dataset[key];
    else section.dataset[key] = value;
    movies.redraw();
  }

  // The default colors come from _sass/movies.scss, so its preview copies them from the page
  const shipped = getComputedStyle(section);
  const shippedColors = Object.fromEntries(['--bg', '--head', '--rank', '--strip'].map((name) => [name, shipped.getPropertyValue(name)]));
  function swatch(look) {
    const preview = span('swatch');
    preview.dataset.look = look;
    if (look === defaults.look) Object.entries(shippedColors).forEach(([name, color]) => preview.style.setProperty(name, color));
    return preview;
  }

  const choice = (key, label, help, options) => ({
    type: 'choice', label, help, options,
    get: () => picked[key],
    set: (value) => choose(key, value)
  });
  const range = (key, label, help, min, max, unit = '', step = 1) => ({
    type: 'range', label, help, min, max, step, unit,
    get: () => settings[key],
    set: (value) => { settings[key] = value; if (key === 'drift') movies.redraw(); }
  });
  const withSound = (action) => () => { movies.wake(); action(); };

  window.debugPanel.add({
    id: 'movies',
    title: 'Movies',
    controls: [
      Object.assign(choice('look', 'Colors', 'The versions of B3 from Sketch, plus two calmer test patterns.', {
        original: 'Original', matinee: 'Matinee', curtain: 'Red curtain', popcorn: 'Popcorn', neon: 'Neon night', technicolor: 'Technicolor', acid: 'Acid',
        glasses: '3D glasses', golden: 'Golden hour', bubblegum: 'Bubblegum clash', bars: 'Test pattern', faded: 'Faded pattern', signoff: 'Sign-off'
      }), { preview: swatch }),
      choice('art', 'Poster style', 'From Sketch.', { round: 'Ic. Rounded line', notch: 'I2c. Notched line', frame: 'Pale frame' }),
      choice('tint', 'Poster ticket color', 'Colors picked from each poster. Picks without a poster yet keep the color above. Whole ticket is for the pale frame.', { stub: 'Stub from the poster', whole: 'Whole ticket from the poster', look: 'From the colors above' }),
      choice('hail', 'Project Hail Mary poster', '', { h1: 'H1. Ryan Gosling', h2: 'H2. Red spacesuit' }),
      choice('ticket', 'Film log ticket', '', { nofooter: 'No footer', footer: 'Filled footer', noyear: 'Admit one, no year', admit: 'Admit one, 2026', tearoff: 'Tear-off', stack: 'Stack' }),
      choice('banner', 'Bottom banner', '', { band: 'Filled footers', outline: 'Outlines only', line: 'Outlines with a line' }),
      choice('folds', 'Popcorn folds', '', { three: 'Three folds', none: 'A. No folds', one: 'B. One fold', creases: 'C. Creases', soft: 'D. Soft folds', bold: 'E. Two bold' }),
      range('pull', 'Pull distance', 'How far you pull before a stub snaps off. Lower is easier.', 30, 260, ' px'),
      range('handful', 'Popcorn per rip', 'Pieces that burst out of each rip. 0 is none.', 0, 60),
      range('finale', 'Finale popcorn', 'Pieces that fly when all five stubs are off. 0 is none.', 0, 300),
      range('trail', 'Drag spacing', 'How far you drag before the next piece pops. Lower makes more popcorn.', 8, 80, ' px'),
      range('size', 'Popcorn size', 'How big each piece is. They vary a little.', 12, 70, ' px'),
      range('drift', 'Cut gap', 'How far the stats drift apart once cut. Small screens keep it tight.', 6, 40, ' px'),
      range('gravity', 'Gravity', 'How fast popcorn falls. Lower is floatier.', 300, 3500),
      range('volume', 'Volume', 'How loud the rips and pops are. 0 is silent.', 0, 1, '', 0.05)
    ],
    actions: {
      'Play the finale': withSound(movies.finale),
      'Stick every stub back on': withSound(movies.mendStubs),
      'Tape the stats back together': withSound(movies.mendStats)
    },
    reset() {
      Object.assign(settings, original);
      Object.entries(defaults).forEach(([key, value]) => choose(key, value));
    },
    copy() {
      const looks = `colors ${picked.look}, ticket ${picked.ticket}, banner ${picked.banner}, folds ${picked.folds}, poster ${picked.art}, ticket color ${picked.tint}, Hail Mary poster ${picked.hail}`;
      const lines = Object.entries(settings).map(([key, value]) => `    ${key}: ${value}`);
      return `  // Look: ${looks}\n  const SETTINGS = {\n${lines.join(',\n')}\n  };`;
    }
  });
})();
