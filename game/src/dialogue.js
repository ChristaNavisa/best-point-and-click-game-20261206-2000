// The Last Light of Tanjung Karang — dialogue.
// One file, one job: every line anyone says. Nenek Sari remembers what Mira did:
// the wrong order she tried, the logbook she read, the sea she looked at. The
// hint for the next lamp-chain step always names the step out loud — that plain
// naming is the micro-patch on the chain's clarity.
export const HINTS = [
  'Talk to Nenek Sari — she keeps the lamp’s story.',
  'Unlock the drawer with the Brass Key.',
  'Take the Oil Can and the Clean Cloth from the workbench.',
  'Pour the Oil Can into the lamp’s reservoir.',
  'Fit the Spare Wick into the lamp.',
  'Polish the lens with the Clean Cloth.',
  'Wind the crank — steady, slow.',
  'Light the wick with the Matches.',
  'Pull the shutter rope — let the light out.',
];

// The line Nenek gives right after a step lands: the next step, named plainly.
export function hintLine(state) {
  if (state.step >= HINTS.length) return 'The chain is done. Now — pull the rope, Mira.';
  return `Next: ${HINTS[state.step]}`;
}

export function introLine() {
  return 'The lamp is dark, Mira. The boats come home at dusk — and dusk is nearly here.';
}

export function talkLine(state) {
  if (state.flags.logbookRead) {
    return 'So you read your grandfather’s log. Then you know — the light is a promise, not a prize. Take the key, child.';
  }
  return 'Nine steps, Mira, and I have watched your grandfather do them a hundred times. Oil, wick, glass, crank, flame. Take my key — the drawer sticks.';
}

export function talkAgainLine(state) {
  if (state.step >= 8) return 'The flame is lit and the shutters wait. Pull the rope, Mira — the sea is watching.';
  if (state.flags.triedDryLamp) return 'I saw you try the lamp dry. Oil first, child — a dry wick drinks nothing but soot.';
  if (state.flags.triedLightEarly) return 'You reached for the matches too soon. A flame needs a wick to hold it.';
  if (state.flags.triedCrankEarly) return 'Not yet, the crank. Wind it now and you grind the soot into the glass.';
  return hintLine(state);
}

export function drawerLockedLine() {
  return 'Locked. The drawer sticks — ask Nenek for the key first.';
}

export function drawerWrongItemLine() {
  return 'That won’t open it. The drawer takes the Brass Key, nothing else.';
}

export function lampDryLine(state) {
  state.flags.triedDryLamp = true;
  return 'Dry as a bone. The reservoir needs oil before anything else will matter.';
}

export function lampNoWickLine(state) {
  state.flags.triedLightEarly = true;
  return 'There is no wick to catch the flame. Fit the Spare Wick first.';
}

export function lampNoOilLightLine(state) {
  state.flags.triedLightEarly = true;
  return 'A match in an empty lamp is just a sigh. Oil first, then the wick, then the flame.';
}

export function crankEarlyLine(state) {
  state.flags.triedCrankEarly = true;
  return 'Not yet, the crank. Polish the lens first — wind it now and you grind the soot into the glass.';
}

export function lensAlreadyCleanLine() {
  return 'The lens is already clear as still water. No need to polish it twice.';
}

export function wrongItemLine(itemName, hotspotLabel) {
  return `The ${itemName} does nothing on ${hotspotLabel}. Nenek would shake her head.`;
}

export function windowLine(state) {
  state.flags.lookedOut = true;
  if (state.flags.lampLit) {
    return 'There — the boats are turning. They saw the light, Mira. They always do.';
  }
  return 'The fishing boats are out past the reef, waiting for a light that is not there yet. Hurry, child.';
}

export function logbookLine(state) {
  state.flags.logbookRead = true;
  return '“The light is a promise. Aim it home for the boats — or hold it on the rocks for the ships that do not belong.” — Grandfather’s last page.';
}

export function stepDoneLine(stepId) {
  const lines = {
    talk: 'Nine steps, Mira. Oil, wick, glass, crank, flame — and the key is yours now.',
    drawer: 'Matches and a fresh wick. Your grandfather kept them dry for thirty years.',
    bench: 'Oil and cloth. The bench gives up its treasures when you ask nicely.',
    oil: 'The reservoir drinks it down. Good — the lamp has something to burn now.',
    wick: 'The wick sits true. A crooked wick smokes; a true one sings.',
    polish: 'Look at that glass — clear as still water. The light will have nothing to hide behind.',
    crank: 'The crank turns, the lens rises into its cradle. Steady hands, Mira.',
    light: 'The flame catches! Oh, listen to it hum. Now — the shutters, child!',
    rope: 'The shutters fly open and the light runs out to sea!',
  };
  return lines[stepId] || 'Well done, Mira.';
}

export function choicePrompt() {
  return 'Nenek takes your hand. “Where does the light go, Mira? Home to the boats — or held on the rocks?”';
}

export function endingLine(endingId) {
  if (endingId === 'reef') return 'The beam holds on the rocks. The strange ship turns away — the reef keeps its secret.';
  return 'The light is out, Mira. Look — the boats are turning for home.';
}

export const ENDINGS = {
  home: {
    title: 'Ending — Homecoming',
    text: 'The beam swings low over the water. One by one the fishing boats turn toward home, their lamps answering ours. Nenek hums the old song, and Tanjung Karang keeps its watch.',
  },
  reef: {
    title: 'Ending — The Reef’s Warning',
    text: 'The beam holds steady on the black rocks. The strange ship heaves to, turns away into the dark, and the reef keeps its secret one more night. Nenek nods. “A promise kept, either way.”',
  },
};
