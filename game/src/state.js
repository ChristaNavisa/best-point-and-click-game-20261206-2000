// The Last Light of Tanjung Karang — game state.
// One file, one job: the shape of a game in progress and the small helpers that
// change it. No drawing, no rules about which step comes next (see chain.js).
import { ITEM_ORDER } from './config.js';

// A fresh game: dusk, a dark lamp, an empty satchel, Mira by the door.
export function createState() {
  return {
    step: 0,
    inventory: [],
    selected: null,
    hover: null,
    mira: { x: 300, targetX: 300, walking: false, facing: 1, bob: 0 },
    pending: null,
    flags: {
      talked: false,
      drawerOpen: false,
      oilPoured: false,
      wickFitted: false,
      lensPolished: false,
      crankWound: false,
      lampLit: false,
      shuttersOpen: false,
      logbookRead: false,
      lookedOut: false,
      triedDryLamp: false,
      triedLightEarly: false,
      triedCrankEarly: false,
    },
    dialogue: {
      speaker: 'Nenek Sari',
      text: 'The lamp is dark, Mira. The boats come home at dusk — and dusk is nearly here.',
    },
    choice: null,
    ending: null,
    shot: null,
  };
}

export function hasItem(state, itemId) {
  return state.inventory.includes(itemId);
}

export function giveItem(state, itemId) {
  if (!state.inventory.includes(itemId)) state.inventory.push(itemId);
}

export function takeItem(state, itemId) {
  state.inventory = state.inventory.filter((id) => id !== itemId);
  if (state.selected === itemId) state.selected = null;
}

// Inventory in the fixed display order, so the strip never shuffles.
export function inventoryInOrder(state) {
  return ITEM_ORDER.filter((id) => state.inventory.includes(id));
}

export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}
