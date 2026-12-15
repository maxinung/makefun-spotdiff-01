# Twin Lanterns — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/maxinung/makefun-spotdiff-01/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/maxinung/makefun-spotdiff-01/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference game in six hand-drawn-by-code scenes: a harbour at
dawn, a forest camp, a night market, a snow village, a desert oasis and a
lantern festival finale. Each level shows two near-identical pictures side
by side; click a difference on either panel to ring it in gold.

## How to play

- Click (or tap) a difference on **either** picture. A wrong click costs
  5 seconds and breaks your combo.
- Find differences quickly in a row to raise the combo multiplier (up to
  ×5); each find scores 100 × combo plus a time bonus.
- You carry 3 hints for the whole run. A hint rings the neighbourhood of
  one remaining difference for 150 points.
- Beat the clock on all six levels. Difficulty rises from 5 differences
  to 10, and the later changes get smaller and sneakier.
- Keyboard: arrows or WASD move a cursor mirrored on both panels,
  Enter guesses, H hints, P pauses, R restarts, M mutes.

## Running it

The game is plain static files with no build step and no network use.
Serve the `game/` folder with any static server, then open the local
address in a desktop browser.

## Layout

- `game/index.html`, `game/style.css` — page shell and styling
- `game/src/levels.js` — level table and difference targets
- `game/src/scenes.js` — the six procedural scene painters
- `game/src/props.js` — shared drawing primitives
- `game/src/render.js` — twin panels, rings, hint pulse, particles
- `game/src/input.js` — mouse and keyboard handling
- `game/src/audio.js` — synthesized sound effects
- `game/src/main.js` — state, scoring, timer, level flow
- `main.ts` — stages `game/` and `screenshots/` and writes the dossier
- `screenshots/` — renders of the game itself, cover first

---

Built for the make.fun best-spot-the-difference-game-20261215-0400 bounty. Join make.fun with
referral code **d14sycdw**.
