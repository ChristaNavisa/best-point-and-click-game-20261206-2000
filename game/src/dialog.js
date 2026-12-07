// Every spoken line. Kiki has seven states that follow what you have done —
// she is the game's memory: she never repeats a greeting once you have
// moved past it, and she scolds you for the exact mistake you just made.
// Pak Darma has three: unheard, knocking, and saved.

export function kikiLines(s) {
  if (s.fired) {
    return [
      { who: 'Kiki', text: 'Two lights, keeper. The crow counts them. The freighter turns, the perahu rows home.' },
      { who: 'Kiki', text: 'I will tell the gulls. They will tell the whole bay your name is Nara.' },
    ];
  }
  if (s.lit) {
    return [
      { who: 'Kiki', text: 'The lamp breathes again! Now the flare, keeper — the little boat is still out there, and the dark is still hungry.' },
      { who: 'Kiki', text: 'Fire it from the lamp room door, where the wind cannot steal it.' },
    ];
  }
  if (s.flareEarned) {
    return [
      { who: 'Kiki', text: 'You saw the perahu. Good eyes. Keep the flare dry — oil the lamp first, then wick, then spark.' },
      { who: 'Kiki', text: 'Strike the flint while the shutter stands open and the wind will laugh at you. I have seen it laugh.' },
    ];
  }
  if (s.spotted) {
    return [
      { who: 'Kiki', text: 'You saw it too — the little perahu, adrift by the rocks, one man rowing against the storm.' },
      { who: 'Kiki', text: 'Take my flare, keeper. One red star, for a boat too small for the lamp to find. But light the lamp first — the flare alone saves nobody.' },
    ];
  }
  if (s.shutterBolted) {
    return [
      { who: 'Kiki', text: 'The shutter holds. The wind is outside now, where it belongs. Climb, keeper. The lamp room waits.' },
      { who: 'Kiki', text: 'Look through the telescope when you are up there. The storm hides small boats.' },
    ];
  }
  if (s.logbookRead) {
    return [
      { who: 'Kiki', text: 'The captain wrote that the lamp eats oil and the wind eats sparks. Bolt the shutter before you strike anything.' },
      { who: 'Kiki', text: 'The flint is tucked in the logbook, where the captain hid it from his own forgetfulness.' },
    ];
  }
  if (s.chestOpen) {
    return [
      { who: 'Kiki', text: 'Oil! The chest kept it all these years. The captain\u2019s logbook is on the desk — read it before your hands get clever.' },
      { who: 'Kiki', text: 'A lamp without a story is just a fire. Read.' },
    ];
  }
  return [
    { who: 'Kiki', text: 'Caw. You are the new keeper, then. Nara, is it? The lamp is dark and the freighter is coming. No pressure.' },
    { who: 'Kiki', text: 'Start with the old sea chest. Your brass key opens it, and the chest keeps the oil. Crows know these things.' },
  ];
}

export function darmaLines(s) {
  if (s.darmaHelped) {
    return [
      { who: 'Pak Darma', text: 'Two lights! I saw them both from the water, keeper. My wife will cook you the biggest fish in the bay.' },
      { who: 'Pak Darma', text: 'Tell the crow I owe her a shiny button. Two, even.' },
    ];
  }
  if (s.lit) {
    return [
      { who: 'Pak Darma', text: 'Keeper! It is Darma — my perahu is adrift by the rocks and my oar is gone! The lamp found me, but the rocks will find me first!' },
      { who: 'Pak Darma', text: 'A flare, keeper — one red flare from the lamp room, and my wife will see where to row!' },
    ];
  }
  return [
    { who: '???', text: 'A muffled knock, then nothing. The storm swallows the rest. Whoever it is, they will come back when the lamp is lit.' },
  ];
}

export const ENDINGS = {
  one: {
    title: 'ENDING I — THE LAST LIGHT',
    lines: [
      'The great lamp wakes. Its beam sweeps the black water and the freighter turns away from the reef, slow as a held breath.',
      'Somewhere by the rocks, a small boat with no light keeps drifting. You did what the lamp asked. The sea keeps the rest.',
    ],
  },
  two: {
    title: 'ENDING II — TWO LIGHTS',
    lines: [
      'The lamp turns, and above it your red flare climbs — one small star, answering the great one.',
      'The freighter turns. The perahu rows for the flare. Two lights, keeper, and both ships come home.',
    ],
  },
};
