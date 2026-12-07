// Synthesised sound: rain, thunder, a chime when a lamp step completes, a
// soft click for the interface. Nothing is loaded from a file — every sound
// is built from oscillators and filtered noise, and the whole module is a
// no-op until the player's first click unlocks audio.

export function makeAudio() {
  const api = {
    ctx: null,
    master: null,
    muted: false,
    rainNodes: null,
    unlock() {
      if (api.ctx) {
        if (api.ctx.state === 'suspended') api.ctx.resume().catch(() => {});
        return;
      }
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        api.ctx = new Ctx();
        api.master = api.ctx.createGain();
        api.master.gain.value = 0.5;
        api.master.connect(api.ctx.destination);
        api.startRain();
      } catch {
        api.ctx = null;
      }
    },
    setMuted(m) {
      api.muted = m;
      if (api.master) api.master.gain.value = m ? 0 : 0.5;
    },
    startRain() {
      if (!api.ctx || api.rainNodes) return;
      try {
        const len = api.ctx.sampleRate * 2;
        const buffer = api.ctx.createBuffer(1, len, api.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        const noise = api.ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;
        const filter = api.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 900;
        const gain = api.ctx.createGain();
        gain.gain.value = 0.05;
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(api.master);
        noise.start();
        api.rainNodes = { noise, gain };
      } catch {
        api.rainNodes = null;
      }
    },
    thunder() {
      if (!api.ctx || api.muted) return;
      try {
        const len = api.ctx.sampleRate * 2;
        const buffer = api.ctx.createBuffer(1, len, api.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
        const src = api.ctx.createBufferSource();
        src.buffer = buffer;
        const filter = api.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 220;
        const gain = api.ctx.createGain();
        gain.gain.value = 0.5;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(api.master);
        src.start();
      } catch {
        // Silence is always acceptable; the game never depends on sound.
      }
    },
    chime() {
      if (!api.ctx || api.muted) return;
      try {
        [660, 880, 1320].forEach((freq, i) => {
          const osc = api.ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.value = freq;
          const gain = api.ctx.createGain();
          gain.gain.setValueAtTime(0.0001, api.ctx.currentTime + i * 0.09);
          gain.gain.exponentialRampToValueAtTime(0.18, api.ctx.currentTime + i * 0.09 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, api.ctx.currentTime + i * 0.09 + 0.7);
          osc.connect(gain);
          gain.connect(api.master);
          osc.start(api.ctx.currentTime + i * 0.09);
          osc.stop(api.ctx.currentTime + i * 0.09 + 0.8);
        });
      } catch {
        // Silence is always acceptable.
      }
    },
    blip() {
      if (!api.ctx || api.muted) return;
      try {
        const osc = api.ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.value = 520;
        const gain = api.ctx.createGain();
        gain.gain.setValueAtTime(0.12, api.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, api.ctx.currentTime + 0.12);
        osc.connect(gain);
        gain.connect(api.master);
        osc.start();
        osc.stop(api.ctx.currentTime + 0.13);
      } catch {
        // Silence is always acceptable.
      }
    },
  };
  return api;
}
