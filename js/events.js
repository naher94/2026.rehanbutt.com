// A little sound for each tag in the Industry events card, to go with the picture that pops out.
// The motion is all CSS (_sass/events.scss). The sounds are made here, so there are no audio files.
// Browsers only allow sound after a click, tap or key press, so the tags are silent until then.
(function () {
  const VOLUME = 0.22; // 0 to 1
  const DELAY = 0.1;   // seconds, so it lands as the picture pops out
  const STORE = 'event-sounds';

  const card = document.querySelector('.events .card');
  if (!card) return;
  const button = card.querySelector('.mute');
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;

  let audio, hiss, output;
  let muted = false;
  try { muted = localStorage.getItem(STORE) === 'off'; } catch (error) { /* private windows */ }

  // ---- The two things every sound is made of. Times are in seconds, pitches in hertz
  function fade(time, length, level, attack) {
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(level, time + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + length);
    gain.connect(output);
    return gain;
  }
  function note(wait, from, to, length, level, { type = 'sine', attack = 0.008, wobble = 0 } = {}) {
    const time = audio.currentTime + DELAY + wait;
    const tone = audio.createOscillator();
    tone.type = type;
    tone.frequency.setValueAtTime(from, time);
    tone.frequency.exponentialRampToValueAtTime(to, time + length * 0.8);
    if (wobble) {
      const shake = audio.createOscillator();
      const depth = audio.createGain();
      shake.frequency.value = 9;
      depth.gain.value = wobble;
      shake.connect(depth).connect(tone.frequency);
      shake.start(time);
      shake.stop(time + length);
    }
    tone.connect(fade(time, length, level, attack));
    tone.start(time);
    tone.stop(time + length);
  }
  function noise(wait, from, to, length, level, { narrow = 1, attack = 0.004 } = {}) {
    const time = audio.currentTime + DELAY + wait;
    const source = audio.createBufferSource();
    const band = audio.createBiquadFilter();
    source.buffer = hiss;
    band.type = 'bandpass';
    band.Q.value = narrow;
    band.frequency.setValueAtTime(from, time);
    band.frequency.exponentialRampToValueAtTime(to, time + length);
    source.connect(band).connect(fade(time, length, level, attack));
    source.start(time, Math.random() * 0.5, length);
  }

  // ---- One for each picture, named like its file in img/events/pops/
  const SOUNDS = {
    // Beep boop beep
    robot() {
      [880, 587, 1175].forEach((pitch, i) => note(i * 0.1, pitch, pitch, 0.085, 0.28, { type: 'square' }));
    },
    // A bite, then a couple of chews
    apple() {
      note(0, 190, 80, 0.09, 0.7);
      [0, 0.025, 0.055, 0.19, 0.31].forEach((wait, i) => noise(wait, 2600 - i * 250, 1100, 0.07, i < 3 ? 2 : 1));
    },
    // A note for each bar, going up
    bars() {
      [523, 659, 784, 1047].forEach((pitch, i) => note(i * 0.075, pitch, pitch, 0.22, 0.5, { type: 'triangle' }));
    },
    // A ripe plop
    fig() {
      note(0, 180, 620, 0.1, 0.9);
      note(0.11, 320, 900, 0.07, 0.5);
    },
    // Scribbling
    pencil() {
      [0, 0.09, 0.17, 0.26].forEach((wait, i) => noise(wait, i % 2 ? 4200 : 2600, i % 2 ? 2600 : 4200, 0.085, 1.1, { narrow: 2, attack: 0.03 }));
    },
    // Coming to the boil
    teapot() {
      note(0, 1150, 2100, 0.55, 0.32, { attack: 0.2, wobble: 35 });
      noise(0, 2400, 4200, 0.55, 0.35, { narrow: 3, attack: 0.25 });
    },
    // A sparkle
    sun() {
      [1319, 1568, 1976, 2637].forEach((pitch, i) => note(i * 0.06, pitch, pitch, 0.4, 0.28));
    },
    // A yodel, and its echo
    mountain() {
      [[0, 0.5], [0.42, 0.16]].forEach(([wait, level]) => {
        note(wait, 440, 440, 0.13, level, { type: 'triangle', attack: 0.02 });
        note(wait + 0.12, 740, 740, 0.12, level, { type: 'triangle', attack: 0.02 });
        note(wait + 0.23, 587, 587, 0.2, level, { type: 'triangle', attack: 0.02 });
      });
    }
  };

  function wake() {
    if (!audio) {
      audio = new Audio();
      hiss = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
      const samples = hiss.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    }
    return audio.state === 'running' ? Promise.resolve() : audio.resume();
  }
  function hush() {
    if (output) output.gain.setTargetAtTime(0, audio.currentTime, 0.015);
  }
  function play(name) {
    if (muted || !SOUNDS[name] || !audio || audio.state !== 'running') return;
    hush(); // one at a time, when the pointer runs across a few tags
    output = audio.createGain();
    output.gain.value = VOLUME;
    output.connect(audio.destination);
    SOUNDS[name]();
  }

  ['pointerup', 'keydown'].forEach((type) => {
    document.addEventListener(type, () => { if (!muted) wake().catch(() => {}); });
  });
  card.querySelectorAll('li[data-sound]').forEach((tag) => {
    tag.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') play(tag.dataset.sound); });
    // Fingers don't hover, so a tap plays it
    tag.addEventListener('click', () => {
      if (!muted && !matchMedia('(hover: hover)').matches) wake().then(() => play(tag.dataset.sound), () => {});
    });
  });

  function show() {
    button.setAttribute('aria-pressed', muted);
  }
  button.addEventListener('click', () => {
    muted = !muted;
    try { localStorage.setItem(STORE, muted ? 'off' : 'on'); } catch (error) { /* private windows */ }
    show();
    if (muted) hush();
    else wake().then(() => play('fig'), () => {}); // so you can hear that it's on
  });
  show();
  button.hidden = false;
})();
