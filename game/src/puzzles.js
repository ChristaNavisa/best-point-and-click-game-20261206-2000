// The ten-step lamp chain. Every step is earned from the story, in order:
// the wrong thing at the wrong time fails with the reason why, never with
// a silent shrug, so the player is never left guessing what went wrong.

import { giveItem, hasItem, lampProgress, say } from './state.js';
import { darmaLines, kikiLines } from './dialog.js';

function openDialogue(s, lines) {
  s.dialogue = { lines, index: 0 };
}

export function advanceDialogue(s) {
  if (!s.dialogue) return;
  s.dialogue.index += 1;
  if (s.dialogue.index >= s.dialogue.lines.length) s.dialogue = null;
}

function currentKikiLine(s) {
  return kikiLines(s)[0];
}

// A plain click on a hotspot: walk there (input.js moves Nara) and then act.
export function actOnHotspot(s, id) {
  if (s.ending) return;
  switch (id) {
    case 'window':
      if (s.lit && !s.fired) {
        s.ending = 'one';
        say(s, 'You watch from the window as the freighter turns away from the reef, slow as a held breath.');
      } else {
        say(s, 'The freighter is a black shape in the rain, sailing straight for the reef.');
      }
      break;
    case 'lampwindow':
      if (s.lit && !s.fired) {
        s.ending = 'one';
        say(s, 'From the lamp room window you watch the freighter turn. The night is yours — but a small boat is still out there.');
      } else {
        say(s, s.lit ? 'The beam sweeps the bay. The freighter is turning.' : 'Lightning shows the whole bay for one white second. No small boats — yet.');
      }
      break;
    case 'door': {
      if (s.lit && !s.darmaKnocked) {
        s.darmaKnocked = true;
        openDialogue(s, darmaLines(s));
        say(s, 'A knock at the door — Pak Darma, soaked through.');
      } else if (s.darmaKnocked && !s.darmaHelped) {
        openDialogue(s, darmaLines(s));
      } else if (s.darmaHelped) {
        openDialogue(s, darmaLines(s));
      } else {
        openDialogue(s, darmaLines(s));
      }
      break;
    }
    case 'chest':
      if (s.chestOpen) say(s, 'The chest stands open and empty. It did its job.');
      else if (s.selected === 'key') unlockChest(s);
      else say(s, 'Locked. The brass key on your ring should fit it.');
      break;
    case 'logbook':
      if (!s.logbookRead) {
        s.logbookRead = true;
        giveItem(s, 'flint', 'Flint Striker', 'flint');
        say(s, 'The logbook: "Lamp eats oil. Wind eats sparks. Bolt the shutter, then strike." A flint striker is tucked inside.');
        openDialogue(s, kikiLines(s));
      } else {
        say(s, '"Bolt the shutter, then strike." The captain underlined it twice.');
      }
      break;
    case 'shutter':
      if (s.shutterBolted) say(s, 'The shutter holds fast. The wind stays outside.');
      else {
        s.shutterBolted = true;
        say(s, 'You drive the bolt home. The howling drops to a mutter.');
      }
      break;
    case 'stairs':
      s.room = 'lamp';
      s.climbed = true;
      s.naraX = 1085;
      s.naraTarget = 1085;
      say(s, 'Up the spiral stairs, into the smell of brass and old storms.');
      break;
    case 'stairsdown':
      s.room = 'ground';
      s.naraX = 1085;
      s.naraTarget = 1085;
      say(s, 'Down the spiral stairs, boots loud on the iron.');
      break;
    case 'telescope':
      if (!s.spotted) {
        s.spotted = true;
        say(s, 'Through the telescope: a little perahu, adrift by the rocks, one man rowing against the storm.');
        openDialogue(s, kikiLines(s));
      } else {
        say(s, 'The perahu is still there, still rowing. It needs a second light.');
      }
      break;
    case 'kiki': {
      const line = currentKikiLine(s);
      openDialogue(s, kikiLines(s));
      if (s.spotted && !s.flareEarned) {
        s.flareEarned = true;
        giveItem(s, 'flare', 'Signal Flare', 'flare');
        say(s, 'Kiki drops a red signal flare at your feet. ' + line.text);
      } else if (!s.kikiMet) {
        s.kikiMet = true;
      }
      break;
    }
    case 'lamp':
      if (s.lit) say(s, 'The great lamp burns steady, sweeping its beam across the bay.');
      else if (s.selected === 'oil') fillOil(s);
      else if (s.selected === 'wick') fitWick(s);
      else if (s.selected === 'flint') strikeFlint(s);
      else say(s, 'The great lamp is cold and dark. It needs oil, a wick and a spark — in that order.');
      break;
    default:
      break;
  }
}

// Using an inventory item on a hotspot. The item stays selected until it works.
export function useItemOn(s, itemId, hotspotId) {
  if (s.ending) return;
  if (hotspotId === 'chest' && itemId === 'key') { unlockChest(s); return; }
  if (hotspotId === 'lamp' && itemId === 'oil') { fillOil(s); return; }
  if (hotspotId === 'lamp' && itemId === 'wick') { fitWick(s); return; }
  if (hotspotId === 'lamp' && itemId === 'flint') { strikeFlint(s); return; }
  if (hotspotId === 'door' && itemId === 'flare') { fireFlare(s); return; }
  if (hotspotId === 'lampwindow' && itemId === 'flare') { fireFlare(s); return; }
  say(s, 'That does nothing here. The story wants something else.');
}

function unlockChest(s) {
  if (s.chestOpen) return;
  s.chestOpen = true;
  giveItem(s, 'oil', 'Oil Can', 'oil');
  s.selected = null;
  say(s, 'The brass key turns. Inside: a full oil can, wrapped in sailcloth.');
}

function fillOil(s) {
  if (s.oilFilled) { say(s, 'The burner is already full of oil.'); return; }
  if (!hasItem(s, 'oil')) { say(s, 'You have no oil. The sea chest kept a can.'); return; }
  s.oilFilled = true;
  s.selected = null;
  say(s, 'You pour the oil in, slow and steady. The burner drinks it.');
}

function fitWick(s) {
  if (s.wickFitted) { say(s, 'The wick is already fitted.'); return; }
  if (!s.oilFilled) { say(s, 'Fit the wick after the oil — a dry wick in a dry burner catches nothing.'); return; }
  s.wickFitted = true;
  s.selected = null;
  say(s, 'The dry wick slides into the burner, snug as a secret.');
}

function strikeFlint(s) {
  if (s.lit) { say(s, 'The lamp is already lit.'); return; }
  if (!s.oilFilled || !s.wickFitted) {
    say(s, 'Nothing catches. A spark needs oil and a wick first — the logbook said so.');
    return;
  }
  if (!s.shutterBolted) {
    say(s, 'The wind through the open shutter snuffs the spark. Bolt the shutter, then strike.');
    return;
  }
  s.lit = true;
  s.selected = null;
  say(s, 'The flint bites. The wick catches, and the great lamp wakes — light floods the storm.');
}

function fireFlare(s) {
  if (s.fired) return;
  if (!s.lit) {
    say(s, 'Kiki snatches the flare back. "Lamp first, keeper. A flare alone saves nobody."');
    return;
  }
  if (!hasItem(s, 'flare')) {
    say(s, 'You have no flare. Kiki only trusts you with one after you have seen the perahu.');
    return;
  }
  s.fired = true;
  s.darmaHelped = true;
  s.selected = null;
  s.ending = 'two';
  say(s, 'The flare climbs — one red star above the lamp. Below, the perahu turns toward it.');
}

export function stepsDone(s) {
  return lampProgress(s);
}
