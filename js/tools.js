// The Tools carousel. CSS does the swiping, the motion and the timer (see _sass/tools.scss).
// This moves to the next slide when the timer ends, and keeps the dots in step.
(function () {
  const SWIPE = 1400; // milliseconds. The browser's own smooth scroll has no speed setting.

  const card = document.querySelector('.tools');
  if (!card) return;
  const track = card.querySelector('.tools-track');
  const slides = [...track.children];
  const controls = card.querySelector('.tools-controls');
  const dots = [...controls.querySelectorAll('.tools-dot')];
  const pause = controls.querySelector('.tools-pause');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let frame = 0;

  // A copy of the first slide at the end, so the last one also moves on to the left
  const copy = slides[0].cloneNode(true);
  copy.inert = true;
  copy.setAttribute('aria-hidden', 'true');
  track.append(copy);
  controls.hidden = false;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    track.style.scrollSnapType = '';
  }

  // From the copy back to the real first slide, which looks the same
  function rewind() {
    if (track.scrollLeft / track.clientWidth > slides.length - 0.005) track.scrollLeft = 0;
  }

  function goTo(i) {
    stop();
    const from = track.scrollLeft / track.clientWidth;
    const start = performance.now();
    track.style.scrollSnapType = 'none';
    (function step() {
      const t = still.matches ? 1 : Math.min((performance.now() - start) / SWIPE, 1);
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
      track.scrollLeft = (from + (i - from) * eased) * track.clientWidth;
      if (t < 1) frame = requestAnimationFrame(step);
      else {
        stop();
        rewind();
      }
    })();
  }
  // Touching or scrolling the slides takes over from a swipe in progress
  ['pointerdown', 'wheel'].forEach((type) => track.addEventListener(type, () => frame && stop(), { passive: true }));

  function playVideos() {
    const stopped = still.matches || card.matches('.is-paused, .is-offscreen');
    [...track.children].forEach((slide, i) => {
      const video = slide.querySelector('video');
      if (!video) return;
      if (!stopped && i % slides.length === active) video.play().catch(() => {});
      else video.pause();
    });
  }

  track.addEventListener('scroll', () => {
    const position = track.scrollLeft / track.clientWidth;
    if (!frame) rewind();
    const next = Math.round(position) % slides.length;
    if (next === active) return;
    active = next;
    dots.forEach((dot, i) => i === active ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current'));
    card.style.setProperty('--tool-color', slides[active].dataset.color);
    playVideos();
  }, { passive: true });

  controls.addEventListener('animationend', () => goTo(active + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
  pause.addEventListener('click', () => {
    pause.setAttribute('aria-label', card.classList.toggle('is-paused') ? 'Play' : 'Pause');
    playVideos();
  });
  still.addEventListener('change', playVideos);
  new IntersectionObserver(([entry]) => {
    card.classList.toggle('is-offscreen', !entry.isIntersecting);
    playVideos();
  }, { threshold: 0.4 }).observe(card);
})();
