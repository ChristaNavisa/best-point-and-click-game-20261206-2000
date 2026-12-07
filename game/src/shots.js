// The Last Light of Tanjung Karang — screenshot scenes.
// One file, one job: the four frames the dossier shows, each one reached by
// playing the real rules forward from a fresh game — the same clicks a player
// would make, the same walk, the same chain. No staged state is ever invented:
// the cover is the game after the drawer, the middle after the polish, the
// light after the flame, the ending after the choice.
import { createState } from './state.js';
import { chooseEnding } from './chain.js';
import { clickHotspotById, settleWalk } from './input.js';

function playStep(state, hotspotId, itemId) {
  clickHotspotById(state, hotspotId, itemId);
  settleWalk(state);
}

// Talk, unlock, take, pour, fit, polish, wind, light, pull — the whole chain.
export function playFullChain(state) {
  playStep(state, 'nenek');
  playStep(state, 'drawer', 'key');
  playStep(state, 'bench');
  playStep(state, 'lamp', 'oilcan');
  playStep(state, 'lamp', 'wick');
  playStep(state, 'lens', 'cloth');
  playStep(state, 'crank');
  playStep(state, 'lamp', 'matches');
  playStep(state, 'rope');
}

// Set `state` to the named scene and return the fresh state.
export function stageShot(name) {
  const state = createState();
  state.shot = name;
  if (name === 'mid') {
    playStep(state, 'nenek');
    playStep(state, 'drawer', 'key');
    playStep(state, 'bench');
    playStep(state, 'lamp', 'oilcan');
    playStep(state, 'lamp', 'wick');
    playStep(state, 'lens', 'cloth');
    state.hover = 'crank';
    state.mira.x = 800;
    state.mira.facing = 1;
  } else if (name === 'light') {
    playStep(state, 'nenek');
    playStep(state, 'drawer', 'key');
    playStep(state, 'bench');
    playStep(state, 'lamp', 'oilcan');
    playStep(state, 'lamp', 'wick');
    playStep(state, 'lens', 'cloth');
    playStep(state, 'crank');
    playStep(state, 'lamp', 'matches');
    state.hover = 'rope';
    state.mira.x = 1076;
    state.mira.facing = 1;
  } else if (name === 'ending') {
    playFullChain(state);
    chooseEnding(state, 'home');
    state.hover = null;
  } else {
    // start: the cover. Nenek talked to, the drawer open — three things in the
    // satchel, the lamp still dark, the chain named in the dialogue.
    playStep(state, 'nenek');
    playStep(state, 'drawer', 'key');
    state.hover = 'lamp';
    state.mira.x = 916;
    state.mira.facing = 1;
  }
  return state;
}
