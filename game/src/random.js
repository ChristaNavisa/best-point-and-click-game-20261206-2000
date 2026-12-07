// Seeded numbers: every random-looking thing in the game (rain, lightning,
// gull cries) comes from this one generator, so a screenshot state is the
// same every time it is rendered.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A value in [0, 1) that depends only on (seed, index, tick): rain drops
// fall the same way in every render of the same moment.
export function hash01(seed, index, tick) {
  let h = (seed ^ Math.imul(index + 1, 2654435761) ^ Math.imul(tick + 1, 40503)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 3266489917) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
