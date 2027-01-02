// Opens each city in turn while nobody is using the list. Everything it shows is CSS
// (_sass/travel.scss): this only moves the .auto class along. Pointing at a city, tabbing to one
// or clicking one open takes over, and when you leave, it carries on from the city you were on.
// Locally, add ?debug to the address for live controls (_includes/debug/travel.js).
(function () {
  const SETTINGS = {
    auto: true,
    seconds: 5 // on each city
  };

  const list = document.querySelector('.travel .cities');
  if (!list) return;
  const places = [...list.querySelectorAll('.place')];
  const roomy = window.matchMedia('(min-width: 1024px)'); // on phones, opening one would push the page around
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let at = 0;
  let timer = 0;
  let visible = false;

  const taken = () => list.matches(':hover') || list.querySelector(':focus-visible, [open]');
  const canPlay = () => SETTINGS.auto && visible && roomy.matches && !calm.matches && !document.hidden && !taken();

  function stop() {
    clearTimeout(timer);
    timer = 0;
    places.forEach((place) => place.classList.remove('auto'));
  }
  function show(index) {
    stop();
    if (!canPlay()) return;
    at = index % places.length;
    places[at].classList.add('auto');
    timer = setTimeout(() => show(at + 1), SETTINGS.seconds * 1000);
  }
  function check() {
    if (!canPlay()) stop();
    else if (!timer) show(at);
  }
  function remember({ target }) {
    const index = places.indexOf(target.closest('.place'));
    if (index >= 0) at = index;
    check();
  }

  list.addEventListener('mouseover', remember);
  list.addEventListener('mouseleave', check);
  list.addEventListener('focusin', remember);
  list.addEventListener('focusout', () => setTimeout(check)); // once the focus has moved
  list.addEventListener('toggle', check, true);
  document.addEventListener('visibilitychange', check);
  [roomy, calm].forEach((query) => query.addEventListener('change', check));
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; check(); }, { threshold: 0.5 }).observe(list);

  // For the debug controls
  window.travelTour = { settings: SETTINGS, restart() { stop(); check(); } };
})();
