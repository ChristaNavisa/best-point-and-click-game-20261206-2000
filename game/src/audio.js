// The Last Light of Tanjung Karang — sound.
// One file, one job: tiny synthesized chimes from the Web Audio oscillator, no
// audio files at all. The context is made lazily on the first sound, so a quiet
// page load stays silent and a screenshot run never waits on audio.
let context = null;

function ensureContext() {
  if (context) return context;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    context = new AudioContextClass();
  } catch {
    context = null;
  }
  return context;
}

function blip(freq, at, dur, gainValue) {
  if (!context) return;
  try {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, context.currentTime + at);
    gain.gain.linearRampToValueAtTime(gainValue, context.currentTime + at + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + at + dur);
    osc.connect(gain);
    gain.connect(context.destination);
    osc.start(context.currentTime + at);
    osc.stop(context.currentTime + at + dur + 0.05);
  } catch {
    // Sound is garnish; a silent game is still a game.
  }
}

const TUNES = {
  pick: [[660, 0, 0.08, 0.08]],
  talk: [[440, 0, 0.1, 0.06], [554, 0.09, 0.1, 0.06]],
  use: [[523, 0, 0.09, 0.08], [659, 0.08, 0.12, 0.08]],
  step: [[220, 0, 0.05, 0.03]],
  ending: [[523, 0, 0.16, 0.09], [659, 0.14, 0.16, 0.09], [784, 0.28, 0.3, 0.09]],
};

export function playTone(kind) {
  const ctx = ensureContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  const notes = TUNES[kind] || TUNES.talk;
  for (const [freq, at, dur, gainValue] of notes) blip(freq, at, dur, gainValue);
}
