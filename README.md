# The Last Light of Tanjung Karang — 11 Hotspots, 5 Items, a 10-Step Lamp Chain, 2 Endings

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/ChristaNavisa/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/ChristaNavisa/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A point and click game about Nara, keeper of the Tanjung Karang lighthouse,
on a storm night in Indonesia. A freighter sails blind toward the reef, and
the great lamp is dark. Light it — then light a second light for the little
fishing boat that is adrift by the rocks.

## How to play

- **Hover a golden hotspot**: the cursor answers back — an eye to look, a
  hand to use, a speech bubble to talk, stairs to climb — with the hotspot's
  name and what it wants.
- **Click a hotspot** and Nara walks there and acts the moment she arrives;
  **double-click** and she runs. Walking and using answer at once.
- **Click an inventory item, then a hotspot**, to use the item there.
- Keys **1–5** pick an item, **Esc** deselects, **M** toggles sound.
- The game runs in a desktop browser from its own files. Serve it with
  `node serve.ts` and open http://localhost:8080. No network requests: all
  art is painted on canvas and all sound is synthesised with Web Audio.

## What is in the game (everything below really works)

- **11 hotspots** across **2 rooms**: Storm Window, Storm Shutter, Old Sea
  Chest, Captain's Logbook, Kiki the Crow, Spiral Stairs (up and down),
  the Great Brass Lamp, Brass Telescope, Lamp Room Window, Lighthouse Door.
- **5 inventory items**: Brass Key, Oil Can, Flint Striker, Dry Wick,
  Signal Flare.
- **A 10-step lamp chain**: unlock the chest, read the logbook, bolt the
  storm shutter, climb to the lamp room, spot the little perahu through the
  telescope, earn the flare from Kiki, fill the oil, fit the dry wick,
  strike the flint, fire the flare. Wrong order fails with a reason —
  strike the flint while the shutter is open and the wind snuffs the spark;
  strike it with a dry burner and nothing catches.
- **2 endings**: Ending I, The Last Light — the freighter turns away.
  Ending II, Two Lights — the lamp and the red flare save both ships.
  Watch the freighter turn from a window to end the night after the lamp
  is lit; fire the flare first and the night ends with two lights.
- **2 NPCs who remember**: Kiki the crow, with seven dialogue states that
  follow your progress — and she follows you upstairs once you climb — and
  Pak Darma the fisherman, who knocks at the door after the lamp is lit
  and asks for the flare.
- A walking keeper with a lantern, rain, lightning and thunder, a sweeping
  lamp beam, and a storm sea with the freighter and the little perahu.

## Files

- `game/index.html` — the page; `game/src/` — one job per file: `main.js`
  (boot and loop), `state.js` (state and inventory), `world.js` (rooms and
  hotspots), `dialog.js` (every spoken line), `puzzles.js` (the 10-step
  chain), `render.js` (the painter), `input.js` (mouse, keyboard and the
  answering cursor), `audio.js` (synthesised sound), `shots.js`
  (screenshot states), `random.js` (seeded numbers).
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to
  `/output` and writes `/output/dossier.json`.
- `screenshots/` — four real renders of this game's own code: cover,
  dialogue, puzzle, ending.
