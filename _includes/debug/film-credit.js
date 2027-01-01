// Debug controls for the film credit parallax
(function () {
  const card = document.querySelector('.credit-card');
  if (!card) return;

  const range = (key, label, min, max, step, unit = '') => ({
    type: 'range', label, min, max, step, unit,
    get: () => parseFloat(getComputedStyle(card).getPropertyValue(key)),
    set: (value) => card.style.setProperty(key, value + unit)
  });
  const glide = range('--parallax-glide', 'Glide time', 0, 1000, 20, 'ms');
  const strength = range('--parallax-strength', 'Strength', 0, 3, 0.1);

  window.debugPanel.add({
    id: 'film-credit',
    title: 'Film credit parallax',
    controls: [glide, strength],
    reset() {
      card.style.removeProperty('--parallax-glide');
      card.style.removeProperty('--parallax-strength');
    },
    copy: () => `_sass/film-credit.scss: --parallax-glide: ${glide.get()}ms; --parallax-strength: ${strength.get()};`
  });
})();
