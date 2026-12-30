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
