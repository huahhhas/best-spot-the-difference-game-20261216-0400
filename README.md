# Double Take — Postcard Detective

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/huahhhas/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/huahhhas/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference game about six postcards that are almost — but not
quite — identical to the originals. Every scene is drawn in code on canvas:
no images, no libraries, no network.

## How to play

- Pick a postcard. Two pictures appear side by side; the right one has
  7–10 changes hidden in it.
- **Click a difference in either picture.** Found spots get a teal ring and
  a check mark on both postcards, and the big counter shows how many remain.
- Wrong clicks cost **5 seconds**. The clock is always ticking.
- Chain finds for a **streak bonus** (+25 per link). Hints ring one hiding
  difference in gold but cost points; the **magnifier** zooms into either
  picture for close inspection.
- Finish a postcard for up to **3 stars** (no mistakes, no hints) and unlock
  the next: Harbor at Dawn, Alpine Village, Desert Oasis Market, Rainy City
  Corner, Coral Reef, Autumn Farm at Dusk.

Keyboard: arrows move the ring, Enter marks, Tab switches picture,
H hint, Z magnifier, P pause, M mute, R restart.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

Or serve `game/` with any static HTTP server and open `game/index.html`.
It plays fully offline.

## Layout

- `game/index.html` + `game/src/style.css` — page shell
- `game/src/main.js` — game state, HUD, input, overlays
- `game/src/scenes.js` — the six postcard scenes and their differences
- `game/src/paint.js` — shared canvas drawing helpers
- `game/src/audio.js` — synthesized sound effects (no audio files)
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — real renders of the game (`?shot=cover|alpine|hint|reef`)

MIT licensed.
