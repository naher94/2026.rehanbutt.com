// Debug controls for js/fireworks.js
(function () {
  const { fireworks, soundTimeline: timeline } = window;
  if (!fireworks) return;
  const { settings } = fireworks;
  const original = structuredClone(settings);
  const range = (key, label, min, max, step) => ({
    type: 'range', label, min, max, step,
    get: () => settings[key],
    set: (value) => { settings[key] = value; timeline.later(); }
  });
  // With the timeline open it plays what the timeline shows
  const play = (fresh) => (timeline.isOpen() ? timeline.play(fresh) : fireworks.play());
  const layers = Object.assign(() => { timeline.toggle(); }, { text: () => (timeline.isOpen() ? 'Hide layers' : 'Show layers') });

  window.debugPanel.add({
    id: 'fireworks',
    title: 'Footer sounds',
    controls: [
      {
        type: 'choice',
        options: Object.fromEntries(fireworks.names.map((name) => [name, name[0].toUpperCase() + name.slice(1)])),
        get: () => settings.sound,
        set: (value) => { settings.sound = value; play(true); }
      },
      range('volume', 'Volume', 0, 1, 0.05),
      range('sparks', 'Sparks', 0, 80, 5)
    ],
    actions: { 'Play sound': () => play(), 'Show layers': layers },
    reset() { Object.assign(settings, structuredClone(original)); timeline.later(); },
    copy() {
      const write = (value) => {
        if (typeof value === 'string') return `'${value}'`;
        if (typeof value !== 'object') return value;
        const parts = Object.entries(value).map(([key, inside]) => `${/^\w+$/.test(key) ? key : `'${key}'`}: ${write(inside)}`);
        return parts.length ? `{ ${parts.join(', ')} }` : '{}';
      };
      const lines = Object.entries(settings).map(([key, value]) => `    ${key}: ${write(value)}`);
      return `  const SETTINGS = {\n${lines.join(',\n')}\n  };`;
    }
  });
})();
