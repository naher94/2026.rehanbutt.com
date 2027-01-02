// Opens each city in turn while nobody is using the list. Everything it shows is CSS
// (_sass/travel.scss): this only moves the .auto class along. Pointing at a city, tabbing to one
// or clicking one open takes over, and when you leave, it carries on from the city you were on.
// Phones have no pointing, so they take turns too, and a tap opens a city for one turn before it
// carries on from there.
// Locally, add ?debug to the address for live controls (_includes/debug/travel.js).
(function () {
  const SETTINGS = {
    auto: true,
    seconds: 5 // on each city
  };

  const list = document.querySelector('.travel .cities');
  if (!list) return;
  const places = [...list.querySelectorAll('.place')];
  const roomy = window.matchMedia('(min-width: 1024px)'); // below this, opening a city pushes the page down
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let at = 0;
  let timer = 0;
  let visible = false; // half of the list, or enough of it to fill half the screen
  let started = false; // phones: once the first city has opened

  const taken = () => list.matches(':hover') || list.querySelector(':focus-visible, [open]');
  const canFollow = () => SETTINGS.auto && visible && !calm.matches && !document.hidden;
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
  // Phones: open the first one, then the next each time the wait is up. Opening or closing a city sends
  // a toggle event, which runs this again, so a tap gets the full wait before it carries on from there
  function follow() {
    stop();
    const open = places.findIndex((place) => place.parentElement.open);
    if (open >= 0) { at = open; started = true; }
    if (!canFollow()) return;
    const next = started ? (at + 1) % places.length : at;
    timer = setTimeout(() => { started = true; places[next].parentElement.open = true; }, started ? SETTINGS.seconds * 1000 : 0);
  }
  function check() {
    if (!roomy.matches) {
      if (!canFollow()) stop();
      else if (!timer) follow();
      return;
    }
    if (!canPlay()) stop();
    else if (!timer) show(at);
  }
  function remember({ target }) {
    const index = places.indexOf(target.closest('.place'));
    if (index >= 0 && roomy.matches) at = index;
    check();
  }

  list.addEventListener('mouseover', remember);
  list.addEventListener('mouseleave', check);
  list.addEventListener('focusin', remember);
  list.addEventListener('focusout', () => setTimeout(check)); // once the focus has moved
  list.addEventListener('toggle', () => (roomy.matches ? check() : follow()), true);
  document.addEventListener('visibilitychange', check);
  [roomy, calm].forEach((query) => query.addEventListener('change', () => {
    stop();
    if (roomy.matches) places.forEach((place) => { place.parentElement.open = false; }); // turned to a wider screen
    check();
  }));
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.5 || entry.intersectionRect.height >= window.innerHeight / 2;
    check();
  }, { threshold: [0, 0.25, 0.5, 0.75] }).observe(list);

  // For the debug controls
  window.travelTour = { settings: SETTINGS, restart() { stop(); if (roomy.matches) check(); else follow(); } };
})();
