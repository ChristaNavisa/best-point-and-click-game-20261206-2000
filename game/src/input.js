// The Last Light of Tanjung Karang — input.
// One file, one job: mouse and keyboard in, intentions out. Clicking a hotspot
// walks Mira there first and only then answers — walking and using at once, never
// a teleport. Clicking an inventory item selects it; clicking a hotspot while one
// is selected uses it there. Keys 1–9 call the hotspots by their chain order.
import { HOTSPOTS, WALK_SPEED } from './config.js';
import { inventoryInOrder, say } from './state.js';
import { actOnHotspot, actUseItem, chooseEnding } from './chain.js';
import { choiceButtonAt, inventorySlotAt } from './render.js';
import { playTone } from './audio.js';

export function hotspotAt(px, py) {
  // Smaller boxes first, so the lens wins over the lamp that holds it.
  const sorted = [...HOTSPOTS].sort((a, b) => a.w * a.h - b.w * b.h);
  for (const hot of sorted) {
    if (px >= hot.x && px <= hot.x + hot.w && py >= hot.y && py <= hot.y + hot.h) return hot;
  }
  return null;
}

// One walk step: Mira moves toward her target at a fixed speed.
export function stepWalk(state, dt) {
  const m = state.mira;
  if (!m.walking) return;
  const dx = m.targetX - m.x;
  const step = WALK_SPEED * dt;
  if (Math.abs(dx) <= step) {
    m.x = m.targetX;
    m.walking = false;
    m.bob = 0;
    if (state.pending) {
      const job = state.pending;
      state.pending = null;
      job();
    }
    return;
  }
  m.x += Math.sign(dx) * step;
  m.facing = Math.sign(dx);
  m.bob += dt * 10;
}

function walkThen(state, floorX, job) {
  const m = state.mira;
  if (Math.abs(m.x - floorX) < 4) {
    job();
    return;
  }
  m.targetX = floorX;
  m.walking = true;
  state.pending = job;
}

function doHotspot(state, hot) {
  const job = () => {
    if (state.selected) {
      const item = state.selected;
      state.selected = null;
      actUseItem(state, item, hot.id);
      playTone('use');
    } else {
      actOnHotspot(state, hot.id);
      playTone('talk');
    }
  };
  walkThen(state, hot.floorX, job);
}

export function handleClick(state, px, py) {
  if (state.ending) return;
  if (state.choice === 'aim') {
    const ending = choiceButtonAt(state, px, py);
    if (ending) {
      chooseEnding(state, ending);
      playTone('ending');
    }
    return;
  }
  const slot = inventorySlotAt(px, py);
  if (slot >= 0) {
    const items = inventoryInOrder(state);
    const item = items[slot];
    if (item) {
      state.selected = state.selected === item ? null : item;
      playTone('pick');
    }
    return;
  }
  const hot = hotspotAt(px, py);
  if (hot) {
    doHotspot(state, hot);
    return;
  }
  // Empty floor: just walk there.
  if (py < 600) {
    walkThen(state, Math.max(40, Math.min(1240, px)), () => {});
    playTone('step');
  }
}

export function handleHover(state, px, py) {
  const hot = hotspotAt(px, py);
  state.hover = hot ? hot.id : null;
}

export function handleKey(state, key) {
  if (key === 'Escape') {
    state.selected = null;
    return;
  }
  if (key === 'r' || key === 'R') {
    if (state.ending) window.location.reload();
    return;
  }
  const n = Number.parseInt(key, 10);
  if (n >= 1 && n <= 9) {
    const hot = HOTSPOTS[n - 1];
    if (hot) doHotspot(state, hot);
  }
}

// The same click path the screenshots drive, without a mouse.
export function clickHotspotById(state, hotspotId, itemId) {
  const hot = HOTSPOTS.find((h) => h.id === hotspotId);
  if (!hot) return;
  if (itemId) state.selected = itemId;
  doHotspot(state, hot);
}

// Step the walk until Mira arrives and the queued action has fired.
export function settleWalk(state) {
  for (let i = 0; i < 600 && (state.mira.walking || state.pending); i += 1) {
    stepWalk(state, 1 / 60);
  }
}
