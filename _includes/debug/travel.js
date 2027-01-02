// Debug controls for the Travel section: the timing in js/travel.js, and the settings at the top
// of _sass/travel.scss
(function () {
  const tour = window.travelTour;
  if (!tour) return;
  const { settings } = tour;
  const looks = window.travelLooks; // travel-styles.js
  const comic = () => looks.get() === 'comic';
  const original = Object.assign({}, settings);
  const section = document.querySelector('.travel');
  const read = (name) => getComputedStyle(section).getPropertyValue(name).trim();
  // turn is how the slider's number becomes the CSS one, and back
  const range = (name, label, min, max, step, unit, { css = unit, turn = (value) => value, back = turn } = {}) => ({
    type: 'range', label, min, max, step, unit,
    get: () => Math.round(back(parseFloat(read(name))) * 100) / 100,
    set: (value) => section.style.setProperty(name, `${turn(value)}${css}`)
  });
  const share = { css: '', turn: (value) => value / 100, back: (value) => value * 100 };
  const fade = { css: '', turn: (value) => 1 - value / 100, back: (value) => (1 - value) * 100 };
  const names = ['--speed', '--blur', '--peek', '--dim', '--gap', '--faded', '--empty-open'];

  window.debugPanel.add({
    id: 'travel',
    title: 'Travel',
    controls: [
      { type: 'choice', label: 'Style', help: 'From Sketch, and only in here so far.', options: looks.names, get: looks.get, set: looks.set, preview: looks.preview },
      { type: 'choice', label: 'Comic stats', options: looks.comicStats.names, get: looks.comicStats.get, set: looks.comicStats.set, preview: looks.preview, when: comic },
      { type: 'choice', label: 'Motion on hover', help: 'Miles driven, Miles flown, Flight time, Airports and Around the globe so far. On phones they play once as you scroll to them.', when: () => comic() && looks.comicStats.get() === 'out', options: { on: 'On', off: 'Off' }, get: looks.motion.get, set: looks.motion.set },
      { type: 'choice', label: 'Halftone on open cities', when: comic, options: { on: 'On', off: 'Off' }, get: looks.halftone.get, set: looks.halftone.set },
      {
        type: 'choice', label: 'Cities open on their own', help: 'Until you point at one. On phones, a tap picks the city to carry on from.', options: { on: 'On', off: 'Off' },
        get: () => (settings.auto ? 'on' : 'off'),
        set: (value) => { settings.auto = value === 'on'; tour.restart(); }
      },
      {
        type: 'range', label: 'Time on each city', min: 1, max: 12, step: 0.5, unit: ' s',
        get: () => settings.seconds,
        set: (value) => { settings.seconds = Number(value); tour.restart(); }
      },
      range('--faded', 'Fade the other cities', 0, 100, 5, '%', fade),
      range('--speed', 'Speed', 100, 1500, 50, ' ms', { css: 'ms', back: (value) => (read('--speed').endsWith('ms') ? value : value * 1000) }),
      range('--blur', 'Photo blur', 0, 20, 1, 'px'),
      range('--peek', 'How far photos peek out', 0, 100, 5, '%', share),
      range('--dim', 'Darken the open photo', 0, 70, 5, '%', share),
      range('--gap', 'Space between rows', 4, 48, 2, 'px'),
      { type: 'color', label: 'Open pill with no photo', get: () => read('--empty-open'), set: (value) => section.style.setProperty('--empty-open', value) }
    ],
    reset() {
      Object.assign(settings, original);
      names.forEach((name) => section.style.removeProperty(name));
      looks.set(looks.start);
      looks.comicStats.set('out');
      looks.halftone.set('on');
      looks.motion.set('on');
      tour.restart();
    },
    copy() {
      const note = looks.get() === 'current' ? '' : `// Style: ${looks.names[looks.get()]}${looks.get() === 'comic' ? `, ${looks.comicStats.names[looks.comicStats.get()].toLowerCase()} stats, halftone on open cities ${looks.halftone.get()}` : ''}, which still needs building for the site\n\n`;
      return `${note}// js/travel.js\n  const SETTINGS = {\n    auto: ${settings.auto},\n    seconds: ${settings.seconds} // on each city\n  };\n\n// _sass/travel.scss\n${names.map((name) => `  ${name}: ${read(name)};`).join('\n')}`;
    }
  });
})();
