// The sound of the ripples in the footer, fading as the ring spreads. There are a few to
// choose from, all made here, so there are no audio files. js/shape-wave.js plays them.
// Locally, add ?debug to the address for live controls (_includes/debug/fireworks.js).
(function () {
  // "Copy settings" in the debug panel gives you a replacement for this block
  const SETTINGS = {
    sound: 'whistle', // one of SOUNDS
    volume: 0.25,     // 0 to 1
    sparks: 80,       // how much crackle, glitter or confetti, in the sounds that have any
    shifts: {}        // seconds to move a layer by, like { willow: { Crackle: -0.2 } }
  };
  const MOST_AT_ONCE = 4; // so quick clicks don't pile up into a roar

  // Each one is given when to start and where to send the sound
  const SOUNDS = {
    // The three built from how real ones measure: see "Real fireworks" below
    shell(now, output) {
      const sky = openAir(output);
      rocketUp(now, 0.8, 1, sky);
      blast(now + between(0.9, 1), 1, 0.15, sky);
      embers(now + 1.2, 1.1, 0.35, sky);
    },
    // Bursts into a long, dense sizzle
    willow(now, output) {
      const sky = openAir(output);
      rocketUp(now, 0.7, 0.65, sky);
      blast(now + between(0.8, 0.9), 0.85, 0.35, sky, 0.4);
      embers(now + 1.1, 2.2, 1.7, sky);
    },
    // One close by, then others answering from around the sky
    finale(now, output) {
      const sky = openAir(output);
      rocketUp(now, 0.6, 0.9, sky);
      blast(now + 0.7, 1, 0.1, sky);
      [1.05, 1.3, 1.75].forEach((wait, i) => {
        const place = audio.createStereoPanner();
        place.pan.value = [-0.8, 0.7, -0.2][i];
        place.connect(sky);
        blast(now + wait + between(-0.06, 0.06), between(0.45, 0.7), between(0.5, 0.85), place);
      });
      embers(now + 1, 1.8, 0.6, sky);
    },
    // A small, high whistle on the way up, a beat of nothing, then a deep thud far away
    firework(now, output) {
      const high = layer('Whistle', output);
      const low = layer('Thud', output);
      tone(at('Whistle', now), 1500, 3400, 0.75, 0.16, high, 0.12, 0.35);
      tone(at('Whistle', now), 1515, 3440, 0.75, 0.1, high, 0.12, 0.35); // slightly off, so the whistle flutters
      const thud = now + 0.8;
      tone(at('Thud', thud), 150, 45, 1.2, 1.3, low, 0.004, 0.12);
      tone(at('Thud', thud), 260, 70, 0.22, 0.5, low); // the knock, which small speakers can play
      hiss(at('Rumble', thud), 1.5, 1.2, 'lowpass', 900, 90, layer('Rumble', output));
      crackle(thud + 0.25, 0.8, 0.25, output);
    },
    // Across town: a faint whistle, then a soft boom that rolls around
    distant(now, output) {
      const sky = outdoors(output, 1.2);
      whistle(now, 1900, 2900, 0.7, 0.08, sky);
      boom(now + 0.95, 0.8, 0.1, sky);
    },
    // Right overhead: the foomp of the launch, a short whistle, then a crack and a big boom
    mortar(now, output) {
      const sky = outdoors(output, 0.6);
      hiss(at('Launch', now), 0.16, 1.4, 'lowpass', 500, 120, layer('Launch', sky));
      whistle(now + 0.1, 1700, 2600, 0.55, 0.07, sky);
      boom(now + 0.85, 1.2, 1, sky);
    },
    // The whistle is the star. It wails as it climbs, then sinks before the thud
    screamer(now, output) {
      const sky = outdoors(output, 0.5);
      whistle(now, 1400, 3600, 0.45, 0.16, sky, 24);
      whistle(now + 0.4, 3600, 2500, 0.45, 0.14, sky, 24);
      boom(now + 0.95, 0.9, 0.4, sky);
    },
    // The same wail with less of a thud
    'screamer 2'(now, output) {
      const sky = outdoors(output, 0.5);
      whistle(now, 1400, 3600, 0.45, 0.16, sky, 24);
      whistle(now + 0.4, 3600, 2500, 0.45, 0.14, sky, 24);
      boom(now + 0.95, 0.4, 0.9, sky);
    },
    // Only the wail, with no bang or echo, and louder since it's on its own
    whistle(now, output) {
      whistle(now, 1400, 3600, 0.45, 0.48, output, 24);
      whistle(now + 0.4, 3600, 2500, 0.45, 0.42, output, 24);
    },
    // A whistle and a thud, then the sky fizzes
    crackler(now, output) {
      const sky = outdoors(output, 0.5);
      whistle(now, 1800, 3000, 0.6, 0.09, sky);
      boom(now + 0.75, 0.9, 0.4, sky);
      crackle(now + 1.05, 1.2, 1.6, sky);
      crackle(now + 1.3, 0.9, 1.2, sky);
    },
    // A firework close by
    burst(now, output) {
      tone(at('Thud', now), 130, 42, 0.45, 1, layer('Thud', output));
      hiss(at('Rumble', now), 0.9, 0.9, 'lowpass', 2400, 160, layer('Rumble', output));
      crackle(now + 0.2, 1.1, 1, output);
    },
    // One that whistles up first
    rocket(now, output) {
      tone(at('Whistle', now), 500, 2100, 0.42, 0.25, layer('Whistle', output), 0.3);
      SOUNDS.burst(now + 0.4, output);
    },
    // A shower of tiny high notes, falling as they fade
    glitter(now, output) {
      const count = Math.round(SETTINGS.sparks * 0.7);
      const notes = layer('Notes', output);
      for (let i = 0; i < count; i++) {
        const progress = i / count;
        const step = Math.round((1 - progress) * 9 + Math.random() * 3);
        const pitch = note(step) * 2;
        tone(at('Notes', now + progress * 1.1 + Math.random() * 0.03), pitch, pitch, 0.3, 0.7 * (1 - progress * 0.7), notes);
      }
    },
    // A party popper, and the confetti coming down
    popper(now, output) {
      tone(at('Pop', now), 620, 110, 0.09, 1, layer('Pop', output));
      hiss(at('Puff', now), 0.12, 1, 'bandpass', 2600, 700, layer('Puff', output));
      crackle(now + 0.12, 1, 0.35, output);
    },
    // Bells at midnight
    chimes(now, output) {
      const bells = layer('Bells', output);
      const metal = layer('Metal', output);
      [0, 2, 3, 5].forEach((step, i) => {
        const time = now + i * 0.11;
        const pitch = note(step);
        tone(at('Bells', time), pitch, pitch, 1.4, 0.4, bells);
        tone(at('Metal', time), pitch * 2.76, pitch * 2.76, 0.5, 0.12, metal); // the ring of the bell itself
      });
    }
  };

  // Steps up a five note scale from C, so any mix of them sounds good together
  function note(step) {
    return 523.25 * Math.pow(2, Math.floor(step / 5) + [0, 2, 4, 7, 9][step % 5] / 12);
  }

  const between = (low, high) => low + Math.random() * (high - low);

  let audio, noise, echo;
  let playing = 0;

  // Names a part of a sound. It changes nothing here: it's how the timeline in the debug
  // panel shows each part and turns it on and off
  let split = null;
  const layer = (name, output) => (split ? split(name, output) : output);

  // When a layer plays, after any shift from the settings. Never before the click
  let began = 0;
  function at(name, time) {
    const shifts = SETTINGS.shifts[SETTINGS.sound] || {};
    return Math.max(began, time + (shifts[name] || 0));
  }

  // Four seconds of hiss, which the bursts and crackles are cut from
  function makeNoise() {
    const buffer = audio.createBuffer(1, audio.sampleRate * 4, audio.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    return buffer;
  }

  // Goes from silent to loud, almost at once unless attack is longer, stays there for hold
  // seconds, then fades away
  function fade(time, level, length, attack = 0.004, hold = 0) {
    const volume = audio.createGain();
    volume.gain.setValueAtTime(0.0001, time);
    volume.gain.exponentialRampToValueAtTime(Math.max(0.0002, level), time + attack);
    if (hold) volume.gain.setValueAtTime(Math.max(0.0002, level), time + attack + hold);
    volume.gain.exponentialRampToValueAtTime(0.0001, time + length);
    return volume;
  }

  // A note that slides from one pitch to another
  function tone(time, from, to, length, level, output, attack, hold) {
    const source = audio.createOscillator();
    source.frequency.setValueAtTime(from, time);
    source.frequency.exponentialRampToValueAtTime(to, time + length * 0.7);
    source.connect(fade(time, level, length, attack, hold)).connect(output);
    source.start(time);
    source.stop(time + length);
  }

  function hiss(time, length, level, type, from, to, output, { narrow = 1, attack, hold } = {}) {
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    source.buffer = noise;
    filter.type = type;
    filter.Q.value = narrow;
    filter.frequency.setValueAtTime(from, time);
    filter.frequency.exponentialRampToValueAtTime(to, time + length);
    source.connect(filter).connect(fade(time, level, length, attack, hold)).connect(output);
    source.start(time, Math.random(), length);
  }

  // Mostly air squeezed to a pitch, with a little of the note itself. warble is how many
  // times a second it wavers
  function whistle(time, from, to, length, level, output, warble = 0) {
    time = at('Whistle', time);
    const waver = audio.createGain();
    waver.connect(layer('Whistle', output));
    if (warble) {
      const wave = audio.createOscillator();
      const depth = audio.createGain();
      wave.frequency.value = warble;
      depth.gain.value = 0.45;
      waver.gain.value = 0.55;
      wave.connect(depth).connect(waver.gain);
      wave.start(time);
      wave.stop(time + length);
    }
    const shape = { narrow: 30, attack: 0.08, hold: length * 0.5 };
    hiss(time, length, level * 5, 'bandpass', from, to, waver, shape);
    tone(time, from, to, length, level * 0.5, waver, shape.attack, shape.hold);
  }

  // Made of air instead of a note, so it thuds without sounding like a drum. crack is how
  // sharp the start is, from 0 (far away) to 1 (overhead)
  function boom(time, level, crack, output) {
    if (crack) hiss(at('Crack', time), 0.12, level * crack, 'lowpass', 6000, 900, layer('Crack', output));
    const low = layer('Thud', output);
    hiss(at('Thud', time), 1, level * 1.6, 'lowpass', 300 + crack * 500, 90, low, { attack: 0.03 - crack * 0.025, hold: 0.06 });
    hiss(at('Rumble', time), 2, level * 3, 'lowpass', 130, 50, layer('Rumble', output), { attack: 0.03, hold: 0.15 });
    tone(at('Thud', time), 75, 38, 0.9, level * 0.5, low, 0.02, 0.1);
  }

  // Sends a sound off into the distance and back. amount is how much of it returns
  function outdoors(output, amount) {
    if (!echo) {
      const length = audio.sampleRate * 2;
      echo = audio.createBuffer(2, length, audio.sampleRate);
      for (let side = 0; side < 2; side++) {
        const samples = echo.getChannelData(side);
        let last = 0;
        for (let i = 0; i < length; i++) {
          // Each sample leans on the one before, which dulls it the way air does
          last += ((Math.random() * 2 - 1) - last) * 0.2;
          samples[i] = last * Math.pow(1 - i / length, 4);
        }
      }
    }
    const sky = audio.createGain();
    const space = audio.createConvolver();
    const back = audio.createGain();
    space.buffer = echo;
    back.gain.value = amount;
    sky.connect(layer('Dry', output));
    sky.connect(space).connect(back).connect(layer('Echo', output));
    return sky;
  }

  function crackle(time, length, level, output) {
    time = at('Crackle', time);
    const snaps = layer('Crackle', output);
    for (let i = 0; i < SETTINGS.sparks; i++) {
      const progress = Math.random();
      const pitch = 2500 + Math.random() * 4000;
      hiss(time + progress * length, 0.02 + Math.random() * 0.03,
        level * (1 - progress * 0.8) * Math.random(), 'bandpass', pitch, pitch, snaps);
    }
  }

  // --- Real fireworks ---
  // A whistling firework sits around 2 to 3 kHz, its second harmonic is the loudest, and you
  // can pick out eight of them: https://www.baudline.com/mystery_signal/6_answer.html
  // Explosions start with a shock about 3 ms long and have most of their energy around 100
  // to 200 Hz: https://physics.byu.edu/docs/publication/626
  // The rough, uneven tail, echoes and compressor come from a thunder model that was tested
  // on listeners: https://arxiv.org/abs/2204.08026

  // Rounds off anything too loud, which adds the grit of a sound too big for the air
  function overdrive(amount) {
    const shaper = audio.createWaveShaper();
    shaper.curve = Float32Array.from({ length: 1025 }, (_, i) => Math.tanh((i / 512 - 1) * amount));
    shaper.oversample = '2x';
    return shaper;
  }

  // Echoes off buildings, each later, duller and from another side, and then a squeeze that
  // keeps the bang big without drowning out the tail
  function openAir(output) {
    const squeeze = audio.createDynamicsCompressor();
    squeeze.threshold.value = -8;
    squeeze.knee.value = 10;
    squeeze.ratio.value = 4;
    squeeze.attack.value = 0.015; // slow enough to let the crack through
    squeeze.release.value = 0.3;
    squeeze.connect(output);
    const sky = outdoors(squeeze, 0.5);
    [[0.17, 1600, 0.3], [0.34, 900, 0.24], [0.61, 500, 0.2]].forEach(([wait, dull, level], i) => {
      const delay = audio.createDelay(1);
      const filter = audio.createBiquadFilter();
      const volume = audio.createGain();
      const place = audio.createStereoPanner();
      delay.delayTime.value = wait * between(0.85, 1.15);
      filter.frequency.value = dull;
      volume.gain.value = level;
      place.pan.value = [0.7, -0.8, 0.3][i];
      sky.connect(delay).connect(filter).connect(volume).connect(place).connect(layer('Echo', squeeze));
    });
    return sky;
  }

  // The thump of the launch, then a whistle that shakes as it burns and thins as it climbs
  function rocketUp(time, length, level, output) {
    const launch = layer('Launch', output);
    const climb = layer('Whistle', output);
    hiss(at('Launch', time), 0.14, level * 0.5, 'lowpass', 900, 150, launch, { attack: 0.002 });
    hiss(at('Launch', time), 0.35, level * 0.07, 'highpass', 3000, 5000, launch);
    time = at('Whistle', time);

    const source = audio.createOscillator();
    const harmonics = new Float32Array([0, 0.6, 1, 0.45, 0.35, 0.2, 0.15, 0.1, 0.08]);
    source.setPeriodicWave(audio.createPeriodicWave(new Float32Array(9), harmonics));
    const pitch = between(1900, 2300);
    source.frequency.setValueAtTime(pitch, time);
    source.frequency.exponentialRampToValueAtTime(pitch * 1.35, time + length * 0.45);
    source.frequency.exponentialRampToValueAtTime(pitch * 1.12, time + length);

    // Hiss slowed down to a tremble, for the pitch and the volume
    const tremble = audio.createBufferSource();
    const slow = audio.createBiquadFilter();
    const bend = audio.createGain();
    const shake = audio.createGain();
    const flicker = audio.createGain();
    tremble.buffer = noise;
    slow.frequency.value = 45;
    bend.gain.value = 900;
    flicker.gain.value = 7;
    tremble.connect(slow);
    slow.connect(bend).connect(source.frequency);
    slow.connect(flicker).connect(shake.gain);

    const air = audio.createBiquadFilter();
    air.frequency.setValueAtTime(11000, time);
    air.frequency.exponentialRampToValueAtTime(4500, time + length);
    source.connect(shake).connect(air).connect(fade(time, level * 0.06, length, 0.05, length * 0.6)).connect(climb);
    hiss(time, length, level * 0.06, 'bandpass', pitch * 2, pitch * 2.4, climb, { narrow: 2, attack: 0.05, hold: length * 0.3 });
    [source, tremble].forEach((node) => {
      node.start(time);
      node.stop(time + length);
    });
  }

  // far is the distance, from 0 (overhead) to 1 (across town). Distance takes the crack away
  // first and leaves the boom. thud is how much boom and rumble there is under the crack
  function blast(time, level, far, output, thud = 1) {
    // The shock: pressure jumps up at once, then dips below where it started
    const shock = audio.createBufferSource();
    const width = between(0.003, 0.004);
    shock.buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * 0.04), audio.sampleRate);
    const samples = shock.buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) {
      const t = i / audio.sampleRate / width;
      samples[i] = (1 - t) * Math.exp(-t);
    }
    const shockLevel = audio.createGain();
    shockLevel.gain.value = level * 0.9 * thud;
    shock.connect(shockLevel).connect(layer('Thud', output));
    shock.start(at('Thud', time));

    // The crack, and the boom inside it, both pushed until they tear
    const tear = overdrive(5);
    const tearLevel = audio.createGain();
    tearLevel.gain.value = level * 0.55;
    tear.connect(tearLevel).connect(output);
    hiss(at('Crack', time), 0.22, 1 - far * 0.8, 'lowpass', 11000 - far * 9500, 500, layer('Crack', tear), { attack: 0.001, hold: 0.012 });
    hiss(at('Thud', time), 0.9, 1.6 * thud, 'lowpass', 420 - far * 200, 110, layer('Thud', tear), { attack: 0.002, hold: 0.07 });

    // The roll of it across the sky, in uneven waves
    const roll = audio.createGain();
    const start = at('Rumble', time);
    const length = 2.2;
    roll.gain.setValueAtTime(1, start);
    for (let t = 0.12; t < length; t += between(0.07, 0.2)) {
      roll.gain.linearRampToValueAtTime(between(0.25, 1), start + t);
    }
    roll.connect(layer('Rumble', output));
    hiss(start + 0.03, length, level * 1.3 * thud, 'lowpass', 380 - far * 150, 90, roll, { attack: 0.03, hold: 0.2 });
  }

  // Hundreds of tiny snaps, most of them early, scattered from left to right
  function embers(time, length, level, output) {
    time = at('Crackle', time);
    const source = audio.createBufferSource();
    const rate = audio.sampleRate;
    source.buffer = audio.createBuffer(2, Math.ceil(rate * length), rate);
    const sides = [source.buffer.getChannelData(0), source.buffer.getChannelData(1)];
    const count = SETTINGS.sparks * 8 * length;
    for (let i = 0; i < count; i++) {
      const progress = Math.pow(Math.random(), 1.6);
      const start = Math.floor(progress * sides[0].length);
      const loud = Math.pow(Math.random(), 3) * (1 - progress);
      const decay = rate * between(0.0006, 0.003);
      const side = Math.random();
      for (let j = 0; j < decay * 5 && start + j < sides[0].length; j++) {
        const snap = (Math.random() * 2 - 1) * Math.exp(-j / decay) * loud;
        sides[0][start + j] += snap * (1 - side);
        sides[1][start + j] += snap * side;
      }
    }
    const filter = audio.createBiquadFilter();
    const volume = audio.createGain();
    filter.type = 'highpass';
    filter.frequency.value = 1800;
    volume.gain.setValueAtTime(0.0001, time);
    volume.gain.linearRampToValueAtTime(level * 0.6, time + 0.25);
    source.connect(filter).connect(volume).connect(layer('Crackle', output));
    source.start(time);
  }

  // side is where it comes from, from -1 on the left to 1 on the right
  async function play(side = 0) {
    if (playing >= MOST_AT_ONCE) return;
    try {
      // Browsers only allow sound after a click or key press, so this waits for the first one
      audio = audio || new AudioContext();
      if (audio.state !== 'running') await audio.resume();
      noise = noise || makeNoise();
      const now = audio.currentTime;
      const output = audio.createGain();
      const place = audio.createStereoPanner();
      output.gain.value = SETTINGS.volume;
      place.pan.value = Math.max(-1, Math.min(1, side)) * 0.7;
      output.connect(place).connect(audio.destination);

      began = now;
      SOUNDS[SETTINGS.sound](now, output);

      playing++;
      setTimeout(() => { playing--; }, 2000);
      setTimeout(() => place.disconnect(), 6000); // once the echo is gone
    } catch (error) {
      // No sound, but the shapes still ripple
    }
  }

  // Builds the sound somewhere other than the speakers, for the debug timeline. route is
  // given each layer's name and where it was going, and returns where to send it instead
  function build(context, route) {
    const live = [audio, noise, echo];
    audio = context;
    noise = makeNoise();
    echo = null;
    split = route;
    try {
      const output = audio.createGain();
      output.gain.value = SETTINGS.volume;
      output.connect(audio.destination);
      began = 0;
      SOUNDS[SETTINGS.sound](0, output);
    } finally {
      [audio, noise, echo] = live;
      split = null;
    }
  }

  window.fireworks = { settings: SETTINGS, names: Object.keys(SOUNDS), play, build };
})();
