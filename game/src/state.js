// The whole game state in one object. Nothing else in the game keeps
// progress: load a saved state and the game continues exactly from it.

export const STEP_NAMES = [
  'Unlock the sea chest',
  'Read the captain\u2019s logbook',
  'Bolt the storm shutter',
  'Climb to the lamp room',
  'Spot the little perahu',
  'Earn the signal flare',
  'Fill the lamp with oil',
  'Fit the dry wick',
  'Strike the flint',
  'Fire the flare',
];

export function freshState() {
  return {
    room: 'ground',
    naraX: 640,
    naraTarget: 640,
    walking: false,
    running: false,
    facing: 1,
    time: 0,
    frozen: false,
    muted: false,
    lit: false,
    fired: false,
    ending: null,
    chestOpen: false,
    logbookRead: false,
    shutterBolted: false,
    climbed: false,
    spotted: false,
    flareEarned: false,
    oilFilled: false,
    wickFitted: false,
    kikiMet: false,
    darmaKnocked: false,
    darmaHelped: false,
    selected: null,
    hover: null,
    mouse: { x: 640, y: 360, down: false },
    inventory: [
      { id: 'key', name: 'Brass Key', icon: 'key' },
      { id: 'wick', name: 'Dry Wick', icon: 'wick' },
    ],
    log: ['Rain hammers the lighthouse. The great lamp is dark.'],
    dialogue: null,
    lightning: 0,
    lightningAt: 2.5,
    beamAngle: 0,
  };
}

// How many of the ten lamp steps are done, in story order.
export function lampProgress(s) {
  const done = [
    s.chestOpen,
    s.logbookRead,
    s.shutterBolted,
    s.climbed,
    s.spotted,
    s.flareEarned,
    s.oilFilled,
    s.wickFitted,
    s.lit,
    s.fired,
  ];
  return done.filter(Boolean).length;
}

export function hasItem(s, id) {
  return s.inventory.some((it) => it.id === id);
}

export function giveItem(s, id, name, icon) {
  if (!hasItem(s, id)) s.inventory.push({ id, name, icon });
}

export function say(s, line) {
  s.log.push(line);
  if (s.log.length > 3) s.log.shift();
}
