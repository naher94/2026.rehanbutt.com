// Click a little spot and it pops out, then back in, with a sound for each. The motion is
// in _sass/speaking.scss, and the sounds are made here, so there are no audio files.
// Locally, add ?debug to the address for live controls (_includes/debug/speaking.js).
(function () {
  // "Copy settings" in the debug panel gives you a replacement for this block
  const SETTINGS = {
    sound: 'bloop', // one of SOUNDS
    volume: 0.25,   // 0 to 1
    pitch: 1        // higher is squeakier
  };
  const OUT_AT = 0.13; // seconds after the click, to match the steps of spot-pop
  const IN_AT = 0.46;

  // Each one has a sound for popping out and one for popping back in.
  // blip(time, from, to, length, options) is below, and p is the pitch of the spot.
  const SOUNDS = {
    bloop: {
      out: (t, p) => blip(t, 320 * p, 980 * p, 0.12),
      in: (t, p) => blip(t, 620 * p, 190 * p, 0.18)
    },
    bubbles: {
      out: (t, p) => [0, 0.05, 0.1].forEach((wait, i) => blip(t + wait, (420 + i * 160) * p, (1000 + i * 300) * p, 0.06)),
      in: (t, p) => [0, 0.07].forEach((wait, i) => blip(t + wait, (700 - i * 260) * p, (1250 - i * 400) * p, 0.08))
    },
    boing: {
      out: (t, p) => blip(t, 170 * p, 420 * p, 0.14, { type: 'triangle' }),
      in: (t, p) => blip(t, 300 * p, 170 * p, 0.42, { type: 'triangle', wobble: 70 * p })
    },
    // Like flicking a springy doorstop
    twang: {
      out: (t, p) => blip(t, 200 * p, 520 * p, 0.1, { type: 'triangle' }),
      in: (t, p) => blip(t, 250 * p, 140 * p, 0.7, { type: 'sawtooth', muffle: 1100, wobble: 90 * p, speed: [30, 9] })
    },
    squeak: {
      out: (t, p) => blip(t, 950 * p, 1700 * p, 0.11, { type: 'triangle', level: 0.6 }),
      in: (t, p) => blip(t, 1750 * p, 900 * p, 0.17, { type: 'triangle', level: 0.6 })
    },
    woof: {
      out: (t, p) => blip(t, 170 * p, 260 * p, 0.09, { type: 'sawtooth', muffle: 700, level: 0.7 }),
      in: (t, p) => blip(t, 330 * p, 120 * p, 0.2, { type: 'sawtooth', muffle: 1000 })
    },
    // A bigger dog, who says it twice
    bark: {
      out: (t, p) => bark(t, p * 1.1, 0.15, 0.6),
      in: (t, p) => bark(t, p, 0.24, 1)
    }
  };

  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let audio;

  // One short note that slides from one pitch to another. wobble makes it waver by that
  // many Hz, at a speed that goes from the first number to the second, and muffle takes the edge off everything above that many Hz.
  function blip(time, from, to, length, { type = 'sine', level = 1, wobble = 0, speed = [16, 16], muffle = 0 } = {}) {
    const loudest = Math.max(0.0002, SETTINGS.volume * level);
    const note = audio.createOscillator();
    const volume = audio.createGain();
    note.type = type;
    note.frequency.setValueAtTime(from, time);
    note.frequency.exponentialRampToValueAtTime(to, time + length * 0.7);
    volume.gain.setValueAtTime(0.0001, time);
    volume.gain.exponentialRampToValueAtTime(loudest, time + 0.008);
    volume.gain.exponentialRampToValueAtTime(0.0001, time + length);

    if (wobble) {
      const waver = audio.createOscillator();
      const depth = audio.createGain();
      waver.frequency.setValueAtTime(speed[0], time);
      waver.frequency.exponentialRampToValueAtTime(speed[1], time + length);
      depth.gain.value = wobble;
      waver.connect(depth).connect(note.frequency);
      waver.start(time);
      waver.stop(time + length);
    }
    let output = note;
    if (muffle) {
      output = audio.createBiquadFilter();
      output.type = 'lowpass';
      output.frequency.value = muffle;
      note.connect(output);
    }
    output.connect(volume).connect(audio.destination);
    note.start(time);
    note.stop(time + length);
  }

  // A throaty voice and a puff of breath. The pitch jumps up and drops, while two filters
  // open and close like a mouth: w, oo, f.
  function bark(time, p, length, level) {
    const top = time + length * 0.25;
    const end = time + length;
    const loudest = Math.max(0.0002, SETTINGS.volume * level);
    const volume = audio.createGain();
    volume.gain.setValueAtTime(0.0001, time);
    volume.gain.exponentialRampToValueAtTime(loudest, time + 0.02);
    volume.gain.setValueAtTime(loudest, top);
    volume.gain.exponentialRampToValueAtTime(0.0001, end);
    volume.connect(audio.destination);

    const voice = audio.createOscillator();
    voice.type = 'sawtooth';
    voice.frequency.setValueAtTime(110 * p, time);
    voice.frequency.exponentialRampToValueAtTime(230 * p, top);
    voice.frequency.exponentialRampToValueAtTime(85 * p, end);

    const breath = audio.createBufferSource();
    const puff = audio.createGain();
    breath.buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * length), audio.sampleRate);
    const samples = breath.buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    puff.gain.value = 0.35;
    breath.connect(puff);

    // Where each filter starts, opens to and closes to, and how loud it is
    [[300, 720, 320, 1.8], [750, 1350, 700, 0.9]].forEach(([from, open, close, loud]) => {
      const mouth = audio.createBiquadFilter();
      const mix = audio.createGain();
      mouth.type = 'bandpass';
      mouth.Q.value = 2.5;
      mouth.frequency.setValueAtTime(from, time);
      mouth.frequency.exponentialRampToValueAtTime(open, top);
      mouth.frequency.exponentialRampToValueAtTime(close, end);
      mix.gain.value = loud;
      voice.connect(mouth);
      puff.connect(mouth);
      mouth.connect(mix).connect(volume);
    });
    [voice, breath].forEach((source) => {
      source.start(time);
      source.stop(end);
    });
  }

  // Resolves quietly if the browser won't play anything
  async function play(size) {
    try {
      // Browsers only allow sound after a click, so this waits for the first one
      audio = audio || new AudioContext();
      if (audio.state !== 'running') await audio.resume();
      const pitch = SETTINGS.pitch * Math.min(1.5, Math.max(0.7, 70 / size)); // bigger spots sound deeper
      const now = audio.currentTime;
      SOUNDS[SETTINGS.sound].out(now + OUT_AT, pitch);
      SOUNDS[SETTINGS.sound].in(now + IN_AT, pitch);
    } catch (error) {
      // The spot still pops
    }
  }

  document.querySelectorAll('.small-spot').forEach((spot) => {
    spot.addEventListener('click', () => {
      if (still.matches || spot.classList.contains('is-popping')) return;
      spot.classList.add('is-popping');
      play(spot.clientWidth || spot.getBoundingClientRect().width);
    });
    ['animationend', 'animationcancel'].forEach((type) => {
      spot.addEventListener(type, () => spot.classList.remove('is-popping'));
    });
  });

  // For the debug controls
  window.spotSounds = { settings: SETTINGS, names: Object.keys(SOUNDS), play };
})();
