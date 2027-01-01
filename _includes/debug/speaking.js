// Debug controls for the spot sounds in js/speaking.js
(function () {
  const sounds = window.spotSounds;
  if (!sounds) return;
  const { settings } = sounds;
  const original = Object.assign({}, settings);
  const preview = () => sounds.play(70); // a middle-sized spot
  const range = (key, label, min, max, step) => ({
    type: 'range', label, min, max, step,
    get: () => settings[key],
    set: (value) => { settings[key] = value; }
  });

  window.debugPanel.add({
    id: 'speaking',
    title: 'Speaking spot sounds',
    controls: [
      {
        type: 'choice',
        options: Object.fromEntries(sounds.names.map((name) => [name, name[0].toUpperCase() + name.slice(1)])),
        get: () => settings.sound,
        set: (value) => { settings.sound = value; preview(); }
      },
      range('volume', 'Volume', 0, 1, 0.05),
      range('pitch', 'Pitch', 0.5, 2, 0.05)
    ],
    actions: { 'Play sound': preview },
    reset() { Object.assign(settings, original); },
    copy() {
      const lines = Object.entries(settings).map(([key, value]) => `    ${key}: ${typeof value === 'string' ? `'${value}'` : value}`);
      return `  const SETTINGS = {\n${lines.join(',\n')}\n  };`;
    }
  });
})();
