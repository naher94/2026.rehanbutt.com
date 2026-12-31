// The Tools carousel. CSS does the swiping, the motion and the timer (see _sass/tools.scss).
// This moves to the next slide when the timer ends, and keeps the dots in step.
(function () {
  const card = document.querySelector('.tools');
  if (!card) return;
  const track = card.querySelector('.tools-track');
  const slides = [...track.children];
  const controls = card.querySelector('.tools-controls');
  const dots = [...controls.querySelectorAll('.tools-dot')];
  const pause = controls.querySelector('.tools-pause');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  // The browser's own smooth scroll has no speed setting, so the timed swipe is done here
  const swipeTime = () => parseFloat(getComputedStyle(card).getPropertyValue('--swipe'));
  let active = 0;
  let frame = 0;

  // A copy of the first slide at the end, so the last one also moves on to the left
  const copy = slides[0].cloneNode(true);
  copy.inert = true;
  copy.setAttribute('aria-hidden', 'true');
  copy.style.setProperty('--i', slides.length);
  track.append(copy);
  controls.hidden = false;

  function setActive(i) {
    if (i === active) return;
    active = i;
    dots.forEach((dot, n) => n === active ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current'));
    card.style.setProperty('--tool-color', slides[active].dataset.color);
    playVideos();
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    track.style.scrollSnapType = '';
    card.classList.remove('is-swiping');
  }

  // From the copy back to the real first slide, which looks the same
  function rewind() {
    if (track.scrollLeft / track.clientWidth > slides.length - 0.005) track.scrollLeft = 0;
  }

  function goTo(i) {
    stop();
    const from = track.scrollLeft / track.clientWidth;
    const start = performance.now();
    const swipe = swipeTime();
    track.style.scrollSnapType = 'none';
    card.classList.add('is-swiping');
    setActive(i % slides.length);
    (function step() {
      const t = still.matches ? 1 : Math.min((performance.now() - start) / swipe, 1);
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
      track.scrollLeft = (from + (i - from) * eased) * track.clientWidth;
      track.style.setProperty('--position', track.scrollLeft); // for the wipe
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
    if (frame) return;
    rewind();
    setActive(Math.round(track.scrollLeft / track.clientWidth) % slides.length);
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

  // Live controls, only with ?debug in the address
  if (new URLSearchParams(window.location.search).has('debug')) {
    const script = document.createElement('script');
    script.src = '/js/tools-debug.js';
    document.body.append(script);
  }
})();
