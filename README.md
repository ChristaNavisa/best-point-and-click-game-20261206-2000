# The Last Light of Tanjung Karang

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/ChristaNavisa/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/ChristaNavisa/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A complete point and click game for the make.fun bounty
**Make the best point and click game** (`best-point-and-click-game-20261206-2000`).

Dusk at the Tanjung Karang lighthouse. The great lamp is dark, and the fishing
boats are coming home. Mira, the young keeper, must relight it in nine steps —
with her grandmother Nenek Sari watching, remembering everything she does.

## How to play

- **Click a hotspot** to walk there and use it. The cursor always says what
  clicking will answer with.
- **Click an inventory item, then a hotspot**, to use the item there.
- **Keys 1–9** call the hotspots in chain order. **Esc** puts an item away.
  **R** restarts after an ending.
- Nenek always names the next step out loud in the dialogue box, and the lamp
  chain strip at the top lights up one lamp per finished step.

## The nine-step lamp chain

1. Ask Nenek Sari — she gives you the Brass Key.
2. Unlock the drawer — Matches and a Spare Wick inside.
3. Take the Oil Can and the Clean Cloth from the workbench.
4. Pour the oil into the lamp's reservoir.
5. Fit the Spare Wick.
6. Polish the lens with the Clean Cloth.
7. Wind the crank — steady, slow.
8. Light the wick with the Matches.
9. Pull the shutter rope — and choose where the light goes.

Two endings: guide the fishing boats home, or hold the beam on the reef rocks.

## Run it

Serve `game/` with any static server and open `game/index.html` in desktop
Chrome. No network requests, no build step — every file the game loads sits
under `game/`, and its only sounds are synthesized in the browser.

```sh
python3 -m http.server 8080 --directory game
```

## Screenshots

`shots.json` lists the four shots in `screenshots/`, each one a frame of the
real game reached by playing its own rules forward: the cover after the drawer,
the middle after the polish, the lit lamp, and the Homecoming ending.

## Hand in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with the kit's `buildDossier`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. See `LICENSE`. All art, names, story and sounds are original.
