// Debug controls for the Tools carousel
(function () {
  const card = document.querySelector('.tools');
  if (!card) return;
  const original = card.dataset.animation;

  const time = (key, label, min, max, step, unit) => ({
    type: 'range', label, min, max, step, unit,
    get: () => parseFloat(getComputedStyle(card).getPropertyValue(key)),
    set: (value) => card.style.setProperty(key, value + unit)
  });
  const swipe = time('--swipe', 'Swipe length', 200, 4000, 100, 'ms');
  const slide = time('--tool-time', 'Time per slide', 1, 15, 0.5, 's');

  window.debugPanel.add({
    id: 'tools',
    title: 'Tools carousel',
    controls: [
      {
        type: 'choice',
        options: { slide: 'Slide', wipe: 'Wipe' },
        get: () => card.dataset.animation,
        set: (value) => { card.dataset.animation = value; }
      },
      swipe,
      slide
    ],
    actions: {
      // The same signal as the timer running out
      'Next slide': () => card.querySelector('.tools-controls').dispatchEvent(new Event('animationend'))
    },
    reset() {
      card.style.removeProperty('--swipe');
      card.style.removeProperty('--tool-time');
      card.dataset.animation = original;
    },
    copy: () => `_includes/tools.html: data-animation="${card.dataset.animation}"\n_sass/tools.scss: $tool-time: ${slide.get()}s; $swipe: ${swipe.get()}ms;`
  });
})();
