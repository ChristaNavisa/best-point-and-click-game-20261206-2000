// The Last Light of Tanjung Karang — boot and game loop.
// One file, one job: start the canvas, own the state, run the frames. A
// ?shot=start|mid|light|ending query stages one screenshot scene instead of a
// fresh game, so the dossier's pictures are frames of the real game.
import { VIEW } from './config.js';
import { createState } from './state.js';
import { drawGame } from './render.js';
import { handleClick, handleHover, handleKey, stepWalk } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VIEW.width;
canvas.height = VIEW.height;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const state = shot ? stageShot(shot) : createState();

function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (VIEW.width / rect.width),
    y: (event.clientY - rect.top) * (VIEW.height / rect.height),
  };
}

canvas.addEventListener('pointermove', (event) => {
  const p = toGameCoords(event);
  handleHover(state, p.x, p.y);
});

canvas.addEventListener('pointerdown', (event) => {
  const p = toGameCoords(event);
  handleClick(state, p.x, p.y);
});

window.addEventListener('keydown', (event) => {
  handleKey(state, event.key);
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  stepWalk(state, dt);
  drawGame(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
