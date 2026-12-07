// The Last Light of Tanjung Karang — the nine-step lamp chain.
// One file, one job: what each hotspot does, in which order, and what Nenek says
// when Mira tries a step too soon. The chain is the whole game: nine steps, each
// named in the dialogue the moment the last one lands, so the player always knows
// the next move. Nothing here draws anything.
import { giveItem, say, takeItem } from './state.js';
import {
  crankEarlyLine,
  drawerLockedLine,
  drawerWrongItemLine,
  endingLine,
  hintLine,
  lampDryLine,
  lampNoOilLightLine,
  lampNoWickLine,
  lensAlreadyCleanLine,
  logbookLine,
  stepDoneLine,
  talkAgainLine,
  windowLine,
  wrongItemLine,
} from './dialogue.js';

export const CHAIN = [
  { id: 'talk', title: 'Ask Nenek', hint: 'Talk to Nenek Sari — she keeps the lamp’s story.' },
  { id: 'drawer', title: 'Open the drawer', hint: 'Unlock the drawer with the Brass Key.' },
  { id: 'bench', title: 'Take oil and cloth', hint: 'Take the Oil Can and the Clean Cloth from the workbench.' },
  { id: 'oil', title: 'Pour the oil', hint: 'Pour the Oil Can into the lamp’s reservoir.' },
  { id: 'wick', title: 'Fit the wick', hint: 'Fit the Spare Wick into the lamp.' },
  { id: 'polish', title: 'Polish the lens', hint: 'Polish the lens with the Clean Cloth.' },
  { id: 'crank', title: 'Wind the crank', hint: 'Wind the crank — steady, slow.' },
  { id: 'light', title: 'Light the wick', hint: 'Light the wick with the Matches.' },
  { id: 'rope', title: 'Pull the rope', hint: 'Pull the shutter rope — let the light out.' },
];

// Advance one chain step: mark it done and name the next step out loud.
function advance(state, stepId) {
  state.step += 1;
  say(state, 'Nenek Sari', `${stepDoneLine(stepId)} ${hintLine(state)}`);
}

// A hotspot touched with empty hands.
export function actOnHotspot(state, hotspotId) {
  switch (hotspotId) {
    case 'nenek': {
      if (!state.flags.talked) {
        state.flags.talked = true;
        giveItem(state, 'key');
        advance(state, 'talk');
      } else {
        say(state, 'Nenek Sari', talkAgainLine(state));
      }
      return;
    }
    case 'drawer': {
      if (state.flags.drawerOpen) {
        say(state, 'Mira', 'The drawer is open. Matches and a fresh wick — already taken.');
        return;
      }
      if (!state.flags.talked) {
        say(state, 'Mira', drawerLockedLine());
        return;
      }
      say(state, 'Mira', 'The drawer needs the Brass Key. Select the key, then the drawer.');
      return;
    }
    case 'bench': {
      if (state.step === 2) {
        giveItem(state, 'oilcan');
        giveItem(state, 'cloth');
        advance(state, 'bench');
        return;
      }
      if (state.step < 2) {
        say(state, 'Mira', 'Oil and cloth — but Nenek’s key comes first. Talk to her, then the drawer.');
        return;
      }
      say(state, 'Mira', 'The bench is bare now. The oil and the cloth are already in my satchel.');
      return;
    }
    case 'lamp': {
      if (!state.flags.oilPoured) {
        say(state, 'Nenek Sari', lampDryLine(state));
        return;
      }
      if (!state.flags.wickFitted) {
        say(state, 'Mira', 'The reservoir is full, but the lamp has no wick yet.');
        return;
      }
      if (!state.flags.lampLit) {
        say(state, 'Mira', 'Oil in, wick fitted. It only wants a flame now — the Matches.');
        return;
      }
      say(state, 'Mira', 'The lamp burns warm and steady. Nine steps, and the light is alive.');
      return;
    }
    case 'lens': {
      if (state.flags.lensPolished) {
        say(state, 'Mira', lensAlreadyCleanLine());
        return;
      }
      say(state, 'Mira', 'The lens is filmed with soot. It needs the Clean Cloth, not my sleeve.');
      return;
    }
    case 'crank': {
      if (state.flags.crankWound) {
        say(state, 'Mira', 'The crank is wound. The lens sits in its cradle, ready.');
        return;
      }
      if (!state.flags.lensPolished) {
        say(state, 'Nenek Sari', crankEarlyLine(state));
        return;
      }
      state.flags.crankWound = true;
      advance(state, 'crank');
      return;
    }
    case 'rope': {
      if (!state.flags.lampLit) {
        say(state, 'Mira', 'The rope opens the shutters — but there is no light to let out yet.');
        return;
      }
      if (state.flags.shuttersOpen) {
        say(state, 'Mira', 'The shutters are already open. The light is out there, doing its work.');
        return;
      }
      state.flags.shuttersOpen = true;
      advance(state, 'rope');
      state.choice = 'aim';
      say(state, 'Nenek Sari', 'Where does the light go, Mira? Home to the boats — or held on the rocks?');
      return;
    }
    case 'logbook': {
      say(state, 'Mira', logbookLine(state));
      return;
    }
    case 'window': {
      say(state, 'Nenek Sari', windowLine(state));
      return;
    }
    default:
      return;
  }
}

// A hotspot touched while holding an inventory item.
export function actUseItem(state, itemId, hotspotId) {
  const itemNames = {
    key: 'Brass Key',
    matches: 'Matches',
    wick: 'Spare Wick',
    oilcan: 'Oil Can',
    cloth: 'Clean Cloth',
  };
  const itemName = itemNames[itemId] || itemId;

  if (hotspotId === 'drawer' && itemId === 'key') {
    if (state.flags.drawerOpen) {
      say(state, 'Mira', 'The drawer is already open.');
      return;
    }
    if (state.step !== 1) {
      say(state, 'Mira', 'Not yet — Nenek’s story comes first. Talk to her.');
      return;
    }
    state.flags.drawerOpen = true;
    giveItem(state, 'matches');
    giveItem(state, 'wick');
    advance(state, 'drawer');
    return;
  }
  if (hotspotId === 'drawer') {
    say(state, 'Mira', drawerWrongItemLine());
    return;
  }
  if (hotspotId === 'lamp' && itemId === 'oilcan') {
    if (state.step !== 3) {
      if (state.flags.oilPoured) say(state, 'Mira', 'The reservoir is already full.');
      else say(state, 'Mira', 'Not yet — the drawer first. Matches and wick before oil.');
      return;
    }
    state.flags.oilPoured = true;
    takeItem(state, 'oilcan');
    advance(state, 'oil');
    return;
  }
  if (hotspotId === 'lamp' && itemId === 'wick') {
    if (state.step !== 4) {
      if (!state.flags.oilPoured) say(state, 'Nenek Sari', lampDryLine(state));
      else if (state.flags.wickFitted) say(state, 'Mira', 'The wick is already fitted.');
      else say(state, 'Mira', 'Not yet — oil first, then the wick.');
      return;
    }
    state.flags.wickFitted = true;
    takeItem(state, 'wick');
    advance(state, 'wick');
    return;
  }
  if (hotspotId === 'lamp' && itemId === 'matches') {
    if (state.step !== 7) {
      if (!state.flags.oilPoured) say(state, 'Nenek Sari', lampNoOilLightLine(state));
      else if (!state.flags.wickFitted) say(state, 'Nenek Sari', lampNoWickLine(state));
      else say(state, 'Mira', 'Not yet — wind the crank first, so the lens is in its cradle.');
      return;
    }
    state.flags.lampLit = true;
    takeItem(state, 'matches');
    advance(state, 'light');
    return;
  }
  if (hotspotId === 'lens' && itemId === 'cloth') {
    if (state.step !== 5) {
      if (state.flags.lensPolished) say(state, 'Mira', lensAlreadyCleanLine());
      else say(state, 'Mira', 'Not yet — the wick first, then the glass.');
      return;
    }
    state.flags.lensPolished = true;
    advance(state, 'polish');
    return;
  }
  if (hotspotId === 'nenek' && itemId === 'key') {
    say(state, 'Nenek Sari', 'Keep the key, child. It is yours until the lamp burns.');
    return;
  }
  say(state, 'Mira', wrongItemLine(itemName, hotspotId));
}

// The ending choice after the rope: home to the boats, or held on the rocks.
export function chooseEnding(state, endingId) {
  if (state.choice !== 'aim') return;
  state.choice = null;
  state.ending = endingId;
  say(state, 'Nenek Sari', endingLine(endingId));
}
