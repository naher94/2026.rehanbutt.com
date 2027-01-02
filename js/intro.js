// The rebus intro: the stickers and lettering pop in one by one, and each link does a trick when
// you point at it. The motion is all in _sass/rebus.scss, this only says when.
// Without this file, or with reduced motion, everything is simply there.
// Locally, add ?debug to the address for live controls (_includes/debug/intro.js).
(function () {
  // "Copy settings" in the debug panel gives you a replacement for this block
  const SETTINGS = {
    popIn: true,
    tricks: true,
    wait: 600,  // ms before the first one pops in
    beat: 170,  // ms between pops
    speed: 1    // of the tricks. Lower is slower
  };

  const intro = document.querySelector('.rebus-intro');
  if (!intro || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const pieces = [...intro.querySelectorAll('.sticker, .lettering')];
  const acts = [...intro.querySelectorAll('.rebus-link, .keep')];
  const touch = window.matchMedia('(hover: none)');
  let timers = [];
  const later = (action, ms) => timers.push(setTimeout(action, ms));

  function play(act) {
    if (act.classList.contains('is-playing')) return;
    act.classList.add('is-playing');
    const moves = act.getAnimations({ subtree: true }).filter((move) => move.animationName);
    moves.forEach((move) => { move.playbackRate = SETTINGS.speed; });
    Promise.allSettled(moves.map((move) => move.finished)).then(() => act.classList.remove('is-playing'));
  }
  const playAll = () => acts.forEach((act, i) => later(() => play(act), i * 220));

  function hide() {
    timers.forEach(clearTimeout);
    timers = [];
    pieces.forEach((piece) => {
      piece.style.transition = 'none'; // gone at once, not shrinking away
      piece.classList.add('is-waiting');
    });
    intro.getBoundingClientRect(); // draws that first, so popping in still moves
    pieces.forEach((piece) => { piece.style.transition = ''; });
  }
  function show(piece) {
    piece.classList.remove('is-waiting');
    if (!piece.matches('.lettering')) return;
    piece.classList.add('is-popping');
    piece.addEventListener('animationend', () => piece.classList.remove('is-popping'), { once: true });
  }
  function popIn() {
    hide();
    pieces.forEach((piece, i) => later(() => show(piece), SETTINGS.wait + i * SETTINGS.beat));
    // Nothing to point with, so they each do their trick once
    if (touch.matches && SETTINGS.tricks) later(playAll, SETTINGS.wait + pieces.length * SETTINGS.beat + 600);
  }

  ['pointerover', 'focusin'].forEach((type) => intro.addEventListener(type, ({ target }) => {
    const act = target.closest('.rebus-link, .keep');
    if (act && SETTINGS.tricks && !act.querySelector('.is-waiting')) play(act);
  }));

  // A link straight to a section skips it, as the text above would move while you read
  if (SETTINGS.popIn && !intro.hidden && !location.hash) popIn();

  // For the debug controls
  window.rebusIntro = { settings: SETTINGS, pieces, hide, show, popIn, playAll };
})();
