// Screenshot states: ?shot=cover|dialog|puzzle|ending puts the game into a
// real, reachable state — the same code path a player walks — and freezes
// time, so the render is identical on every run. The cover is the first
// screenshot by name, so it must show the whole game at a glance: painted
// scene, character, glowing hotspots, a dialogue line, inventory with two
// objects in it.

import { giveItem, say } from './state.js';

export function applyShot(s, name) {
  s.frozen = true;
  s.time = 1.7;
  s.lightning = 0.6;
  s.mouse.x = -100;
  s.mouse.y = -100;
  s.hover = null;
  if (name === 'cover') {
    s.dialogue = {
      lines: [
        { who: 'Kiki', text: 'Caw. You are the new keeper, then. Nara, is it? The lamp is dark and the freighter is coming. No pressure.' },
        { who: 'Kiki', text: 'Start with the old sea chest. Your brass key opens it, and the chest keeps the oil. Crows know these things.' },
      ],
      index: 0,
    };
    s.naraX = 1190;
    s.naraTarget = 1190;
    return;
  }
  if (name === 'dialog') {
    s.chestOpen = true;
    s.logbookRead = true;
    s.shutterBolted = true;
    s.climbed = true;
    s.spotted = true;
    s.room = 'lamp';
    giveItem(s, 'oil', 'Oil Can', 'oil');
    giveItem(s, 'flint', 'Flint Striker', 'flint');
    giveItem(s, 'flare', 'Signal Flare', 'flare');
    s.dialogue = {
      lines: [
        { who: 'Kiki', text: 'You saw it too — the little perahu, adrift by the rocks, one man rowing against the storm.' },
        { who: 'Kiki', text: 'Take my flare, keeper. One red star, for a boat too small for the lamp to find. But light the lamp first.' },
      ],
      index: 0,
    };
    s.naraX = 900;
    s.naraTarget = 900;
    say(s, 'Through the telescope: a little perahu, adrift by the rocks.');
    return;
  }
  if (name === 'puzzle') {
    s.chestOpen = true;
    s.logbookRead = true;
    s.shutterBolted = true;
    s.climbed = true;
    s.spotted = true;
    s.flareEarned = true;
    s.oilFilled = true;
    s.wickFitted = true;
    s.room = 'lamp';
    giveItem(s, 'oil', 'Oil Can', 'oil');
    giveItem(s, 'flint', 'Flint Striker', 'flint');
    giveItem(s, 'flare', 'Signal Flare', 'flare');
    s.selected = 'flint';
    s.naraX = 640;
    s.naraTarget = 640;
    s.hover = { id: 'lamp', name: 'The Great Brass Lamp', verb: 'use', x: 640, y: 300, r: 105, hint: 'Oil in. Wick in. Strike the flint.' };
    say(s, 'Oil in. Wick in. The flint is ready — strike it, keeper.');
    return;
  }
  if (name === 'ending') {
    s.chestOpen = true;
    s.logbookRead = true;
    s.shutterBolted = true;
    s.climbed = true;
    s.spotted = true;
    s.flareEarned = true;
    s.oilFilled = true;
    s.wickFitted = true;
    s.lit = true;
    s.fired = true;
    s.darmaHelped = true;
    s.room = 'lamp';
    giveItem(s, 'oil', 'Oil Can', 'oil');
    giveItem(s, 'flint', 'Flint Striker', 'flint');
    giveItem(s, 'flare', 'Signal Flare', 'flare');
    s.ending = 'two';
    s.naraX = 640;
    s.naraTarget = 640;
    say(s, 'The flare climbs — one red star above the lamp.');
  }
}
