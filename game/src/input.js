// Input: the mouse, the keyboard, and the contextual cursor. A click never
// waits: Nara starts walking in the same frame, and the action fires the
// moment she is close enough. A double-click makes her run.

import { hotspotAt } from './world.js';
import { actOnHotspot, advanceDialogue, useItemOn } from './puzzles.js';

const WALK_SPEED = 300;
const RUN_SPEED = 640;
const REACH = 130;

function canvasPos(canvas, e) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY,
  };
}

function inventorySlotAt(s, x, y) {
  if (y < 626 || y > 706) return null;
  for (let i = 0; i < 5; i++) {
    const sx = 150 + i * 92;
    if (x >= sx && x <= sx + 80) return i;
  }
  return null;
}

export function wireInput(canvas, s, audio) {
  let lastClickAt = 0;
  let lastClickHotspot = null;

  canvas.addEventListener('mousemove', (e) => {
    const p = canvasPos(canvas, e);
    s.mouse.x = p.x;
    s.mouse.y = p.y;
    s.hover = hotspotAt(s, p.x, p.y);
  });

  canvas.addEventListener('click', (e) => {
    const p = canvasPos(canvas, e);
    audio.unlock();
    if (s.dialogue) {
      advanceDialogue(s);
      audio.blip();
      return;
    }
    const slot = inventorySlotAt(s, p.x, p.y);
    if (slot !== null) {
      const ids = ['key', 'oil', 'flint', 'wick', 'flare'];
      const id = ids[slot];
      const owned = s.inventory.some((it) => it.id === id);
      if (owned) {
        s.selected = s.selected === id ? null : id;
        audio.blip();
      }
      return;
    }
    const h = hotspotAt(s, p.x, p.y);
    const now = performance.now();
    const double = h && lastClickHotspot === h.id && now - lastClickAt < 350;
    lastClickAt = now;
    lastClickHotspot = h ? h.id : null;
    if (h) {
      s.naraTarget = Math.max(60, Math.min(1220, h.x));
      s.walking = true;
      s.running = Boolean(double);
      s.pendingAction = s.selected ? { kind: 'use', item: s.selected, hotspot: h.id } : { kind: 'act', hotspot: h.id };
      s.facing = s.naraTarget >= s.naraX ? 1 : -1;
    } else {
      s.naraTarget = Math.max(60, Math.min(1220, p.x));
      s.walking = true;
      s.running = Boolean(double);
      s.pendingAction = null;
      s.facing = s.naraTarget >= s.naraX ? 1 : -1;
    }
  });

  window.addEventListener('keydown', (e) => {
    if (s.dialogue && (e.key === ' ' || e.key === 'Enter')) {
      advanceDialogue(s);
      return;
    }
    const ids = ['key', 'oil', 'flint', 'wick', 'flare'];
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 5) {
      const id = ids[n - 1];
      if (s.inventory.some((it) => it.id === id)) {
        s.selected = s.selected === id ? null : id;
      }
    } else if (e.key === 'Escape') {
      s.selected = null;
    } else if (e.key === 'm' || e.key === 'M') {
      s.muted = !s.muted;
      audio.setMuted(s.muted);
    }
  });
}

// Called every frame: move Nara, and fire the pending action the instant
// she is close enough — walking and using answer at once, never one after
// a long wait for the other.
export function updateWalk(s, dt) {
  if (!s.walking) return;
  const speed = s.running ? RUN_SPEED : WALK_SPEED;
  const dx = s.naraTarget - s.naraX;
  const step = speed * dt;
  if (Math.abs(dx) <= step) {
    s.naraX = s.naraTarget;
    s.walking = false;
  } else {
    s.naraX += Math.sign(dx) * step;
  }
  const target = s.pendingAction;
  if (target) {
    // Fire the moment Nara is close enough — walking and using answer at
    // once, never one after a long wait for the other.
    if (Math.abs(s.naraX - s.naraTarget) <= REACH || !s.walking) {
      s.pendingAction = null;
      if (target.kind === 'use') useItemOn(s, target.item, target.hotspot);
      else actOnHotspot(s, target.hotspot);
    }
  }
  if (!s.walking) s.pendingAction = null;
}
