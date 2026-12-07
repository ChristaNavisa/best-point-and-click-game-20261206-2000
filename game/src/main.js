// Boot and loop: one canvas, one state, one frame at a time. Lightning is
// scheduled from the clock; a frozen screenshot state never advances it.

import { freshState } from './state.js';
import { render } from './render.js';
import { wireInput, updateWalk } from './input.js';
import { makeAudio } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const state = freshState();
const audio = makeAudio();

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) applyShot(state, shot);

wireInput(canvas, state, audio);

let last = performance.now();
let chimeAt = -1;

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!state.frozen) {
    state.time += dt;
    // Lightning every few seconds, with thunder to match.
    if (state.time >= state.lightningAt) {
      state.lightning = 1;
      state.lightningAt = state.time + 4 + Math.random() * 5;
      audio.thunder();
    }
    if (state.lightning > 0) state.lightning = Math.max(0, state.lightning - dt * 1.8);
    const before = state.lit;
    updateWalk(state, dt);
    if (state.lit && !before) audio.chime();
    if (state.ending && chimeAt < 0) {
      chimeAt = state.time;
      audio.chime();
    }
  }
  render(ctx, state);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
