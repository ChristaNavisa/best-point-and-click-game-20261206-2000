// The two rooms and every hotspot in them: where it is, what it is called,
// which verb the cursor shows, and the one-line hint the tooltip carries.
// The painter draws each hotspot from this table, so a hotspot the table
// names is always one the player can see and click.

export const ROOMS = {
  ground: {
    label: 'Keeper\u2019s Quarters',
    floorY: 600,
    hotspots: [
      { id: 'window', name: 'Storm Window', verb: 'look', x: 235, y: 215, r: 95, hint: 'The freighter sails blind toward the reef' },
      { id: 'shutter', name: 'Storm Shutter', verb: 'use', x: 430, y: 215, r: 62, hint: 'Bolt it before you strike a spark' },
      { id: 'door', name: 'Lighthouse Door', verb: 'talk', x: 72, y: 430, r: 58, hint: 'Someone may knock in this storm' },
      { id: 'chest', name: 'Old Sea Chest', verb: 'use', x: 300, y: 520, r: 72, hint: 'Locked. The brass key should fit' },
      { id: 'logbook', name: 'Captain\u2019s Logbook', verb: 'look', x: 565, y: 505, r: 62, hint: 'The last entry is still open' },
      { id: 'kiki', name: 'Kiki the Crow', verb: 'talk', x: 830, y: 195, r: 58, hint: 'She watches everything you do' },
      { id: 'stairs', name: 'Spiral Stairs', verb: 'climb', x: 1085, y: 505, r: 72, hint: 'Up to the lamp room' },
    ],
  },
  lamp: {
    label: 'Lamp Room',
    floorY: 585,
    hotspots: [
      { id: 'lamp', name: 'The Great Brass Lamp', verb: 'use', x: 640, y: 300, r: 105, hint: 'Dark. It needs oil, a wick and a spark' },
      { id: 'telescope', name: 'Brass Telescope', verb: 'look', x: 985, y: 330, r: 72, hint: 'Sweep the black water for small boats' },
      { id: 'lampwindow', name: 'Lamp Room Window', verb: 'look', x: 235, y: 215, r: 88, hint: 'The whole bay, when the lightning shows it' },
      { id: 'kiki', name: 'Kiki the Crow', verb: 'talk', x: 880, y: 185, r: 55, hint: 'She followed you up. She always does' },
      { id: 'stairsdown', name: 'Spiral Stairs', verb: 'climb', x: 1085, y: 505, r: 70, hint: 'Down to the keeper\u2019s quarters' },
    ],
  },
};

export function hotspotAt(s, x, y) {
  const room = ROOMS[s.room];
  for (const h of room.hotspots) {
    const dx = x - h.x;
    const dy = y - h.y;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
  }
  return null;
}

// Kiki perches downstairs until you climb; after that she is upstairs.
export function kikiRoom(s) {
  return s.climbed ? 'lamp' : 'ground';
}
