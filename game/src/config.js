// The Last Light of Tanjung Karang — configuration.
// One file, one job: every number the game lays out by — canvas size, palette,
// hotspot boxes, inventory items, walk speed. Nothing here draws or decides.
export const VIEW = {
  width: 1280,
  height: 720,
  sceneHeight: 600,
  hudY: 600,
  floorY: 596,
};

export const PALETTE = {
  duskTop: '#1c2342',
  duskMid: '#4a3560',
  horizon: '#e8863a',
  horizonSoft: '#f2b25c',
  seaDeep: '#14344a',
  seaLight: '#2a5d74',
  wall: '#3d2f28',
  wallDark: '#2c211b',
  floor: '#6b4a2f',
  floorDark: '#54371f',
  wood: '#7d5a38',
  brass: '#c9973f',
  brassDark: '#8a6a24',
  glass: '#ffe9a8',
  glassLit: '#fff3c4',
  ink: '#f4ead2',
  inkDim: '#c9b48f',
  panel: '#241a12',
  panelEdge: '#8a6a24',
  glow: '#ffd76a',
};

export const WALK_SPEED = 260;

// The nine hotspots of the lamp room, in the order the lamp chain visits them.
// floorX is where Mira stands to work on the hotspot; label is what the cursor says.
export const HOTSPOTS = [
  { id: 'nenek', label: 'Talk to Nenek Sari', x: 636, y: 372, w: 140, h: 224, floorX: 600 },
  { id: 'drawer', label: 'The locked drawer', x: 348, y: 418, w: 126, h: 142, floorX: 411 },
  { id: 'bench', label: 'The workbench', x: 58, y: 438, w: 272, h: 122, floorX: 194 },
  { id: 'lamp', label: 'The Great Lamp', x: 812, y: 168, w: 208, h: 392, floorX: 916 },
  { id: 'lens', label: 'The great lens', x: 848, y: 224, w: 136, h: 150, floorX: 916 },
  { id: 'crank', label: 'The winding crank', x: 776, y: 470, w: 66, h: 90, floorX: 800 },
  { id: 'rope', label: 'The shutter rope', x: 1044, y: 56, w: 64, h: 372, floorX: 1076 },
  { id: 'logbook', label: 'Grandfather’s logbook', x: 500, y: 448, w: 122, h: 112, floorX: 561 },
  { id: 'window', label: 'Look out at the sea', x: 90, y: 60, w: 450, h: 350, floorX: 315 },
];

// The five things Mira can carry. Nothing else ever enters the inventory.
export const ITEMS = {
  key: { name: 'Brass Key', blurb: 'Nenek’s key. It opens the drawer that sticks.' },
  matches: { name: 'Matches', blurb: 'A box of matches, kept dry in wax paper.' },
  wick: { name: 'Spare Wick', blurb: 'A fresh wick, trimmed and ready.' },
  oilcan: { name: 'Oil Can', blurb: 'Lamp oil, smelling faintly of kerosene.' },
  cloth: { name: 'Clean Cloth', blurb: 'Soft cotton for the lens. No grit, ever.' },
};

export const ITEM_ORDER = ['key', 'matches', 'wick', 'oilcan', 'cloth'];
