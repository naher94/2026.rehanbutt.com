// The posters rise out of the cauldron the first time the card scrolls into view,
// and everything stops moving while the card is off screen.
(function () {
  const card = document.querySelector('.credit-card');
  if (!card) return;
  card.classList.add('is-waiting', 'is-offscreen');

  new IntersectionObserver((entries) => {
    const entry = entries[entries.length - 1];
    card.classList.toggle('is-offscreen', !entry.isIntersecting);
    if (entry.intersectionRatio >= 0.4) card.classList.remove('is-waiting');
  }, { threshold: [0, 0.4] }).observe(card);
})();

// Parallax: passes the mouse position, or the tilt of a phone, to the card as --tilt-x and
// --tilt-y. The layers, distances and smoothing are in _sass/film-credit.scss.
(function () {
  const card = document.querySelector('.credit-card');
  if (!card) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fullTilt = 20; // degrees that count as all the way
  const clamp = (number) => Math.max(-1, Math.min(1, number));

  function look(x, y) {
    card.style.setProperty('--tilt-x', still.matches ? 0 : clamp(x).toFixed(3));
    card.style.setProperty('--tilt-y', still.matches ? 0 : clamp(y).toFixed(3));
  }
  const isOffscreen = () => card.classList.contains('is-offscreen');

  window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || isOffscreen()) return;
    const box = card.getBoundingClientRect();
    look(
      (event.clientX - box.left - box.width / 2) / (window.innerWidth / 2),
      (event.clientY - box.top - box.height / 2) / (window.innerHeight / 2)
    );
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => look(0, 0));

  // Tilt is measured from however the phone is being held. That resting angle slowly
  // follows the phone, so the card settles back to the middle in any position.
  let rest = null;
  let last = null;
  let hasTilt = false;
  function onTilt({ beta, gamma }) {
    if (beta === null || gamma === null) return; // no sensor
    hasTilt = true;
    if (isOffscreen()) {
      rest = null;
      return;
    }
    // The angles flip over when a phone is held straight up, so start again after a jump
    const jumped = last && Math.abs(gamma - last.gamma) + Math.abs(beta - last.beta) > 40;
    if (!rest || jumped) rest = { beta, gamma };
    last = { beta, gamma };
    rest.beta += (beta - rest.beta) * 0.005;
    rest.gamma += (gamma - rest.gamma) * 0.005;

    // Turn the phone's own left and right into the screen's, for landscape
    const x = (rest.gamma - gamma) / fullTilt;
    const y = (rest.beta - beta) / fullTilt;
    const angle = ((screen.orientation ? screen.orientation.angle : 0) * Math.PI) / 180;
    look(x * Math.cos(angle) + y * Math.sin(angle), y * Math.cos(angle) - x * Math.sin(angle));
  }
  window.addEventListener('deviceorientation', onTilt);

  // iPhones and iPads only share their tilt after a tap, so show a button if this is a
  // touch screen that can ask for permission and nothing has come through by itself
  const button = card.querySelector('.tilt-button');
  const canAsk = 'DeviceOrientationEvent' in window && DeviceOrientationEvent.requestPermission;
  if (!canAsk || still.matches || !window.matchMedia('(hover: none)').matches) return;
  setTimeout(() => { button.hidden = hasTilt; }, 1000);
  button.addEventListener('click', async () => {
    button.hidden = true;
    try {
      if (await DeviceOrientationEvent.requestPermission() !== 'granted') return;
      window.removeEventListener('deviceorientation', onTilt);
      window.addEventListener('deviceorientation', onTilt);
    } catch (error) {
      // Not available, for example without https. The card just stays still.
    }
  });
})();
