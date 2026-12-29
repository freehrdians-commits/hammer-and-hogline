# PERFECT SWEEP: Golden Zone Curling

[![make.fun competition](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/freehrdians-commits/hammer-and-hogline/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/freehrdians-commits/hammer-and-hogline/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

**Eight ends, sixteen stones per end, one golden sweep beat.** A complete curling
match on a pine-ringed sheet: aim with the mouse, bend the stone with spin
along a curved preview line, charge your power, then sweep on rhythm —
press SPACE as the needle crosses the gold zone and your two sweepers
stretch the stone home along a glowing brush trail, or miss the beat and
watch it die short of the house.

Entered in the make.fun [Best Curling Game](https://make.fun/bounty/best-curling-game-20261228-2125)
bounty. The game is one static file under `game/` with no build step and no
network requests: the ice, crowd, pines, stones and every sound (ice
friction, granite clack, crowd cheer) are drawn and synthesized by its own
code.

## Play

```sh
node serve.ts          # then open http://localhost:8080
```

Or serve `game/` with any static file server. Add `?seed=N` for a different
match; the same seed always plays the same. `?auto=1` runs an AI-vs-AI demo
match, `?scene=cover|aim|sweep|summary` stages the screenshot scenes, and
`?qa=1` runs deterministic rule/physics checks (results in the page title
and `#qa-result`).

## Controls

| Input | Action |
| --- | --- |
| Mouse move | Aim (dotted line bends with spin) |
| Hold & release mouse / ENTER | Charge power, deliver the stone |
| Q / E | Spin left / right — the stone curls as it slows |
| SPACE | Sweep timing: hit the gold zone for a PERFECT SWEEP |
| F | Fast-forward ×3 while a stone slides or the AI thinks (the sweep needle keeps real time, so timing stays fair) |
| 1 / 2 / 3 | AI difficulty: Rookie / Club / Skip |
| V (menu) | Local 2-player |
| H | How to play |
| P / Esc | Pause |
| R | Restart match |
| M | Mute |

## The match

- **8 ends, 16 stones per end (8 per team)**, alternating deliveries,
  hammer team throws the last stone of the end.
- **Real scoring**: closest stone to the button counts, plus every teammate
  stone in the house beating the opponent's best. Score and you hand the
  hammer over; blank the end and you keep it. Tied after 8? Extra end.
- **Stone physics**: friction, sideways curl that grows as the stone slows,
  elastic stone-on-stone collisions for takeouts and hit-and-stays, guards,
  hog-line removal, stones driven out the back are gone.
- **Sweep timing** is the signature skill: a rhythmic needle, a gold perfect
  zone, and sweepers whose gold-and-cyan brush trail lights up as the stone
  stretches and straightens along its projected spin path.
- **AI skip** at three named levels — **Rookie, Club and Skip** — calls
  draws, guards and takeouts, protects a late lead, and chases points with
  the hammer in the final end. Press **F** to fast-forward ×3 through
  slides and AI thinking.
- **Sound**: synthesized WebAudio ice rumble that tracks stone speed,
  granite clacks, sweep whooshes and crowd cheers, with mute.

## Layout

- `game/index.html` — the whole game, static and offline.
- `main.ts` — hands the entry in: copies `game/` + `screenshots/` to the
  output directory and writes `dossier.json` via `vendor/makefun-game.ts`.
- `screenshots/` — real renders of the game; `1-cover.jpg` is the cover.
- `serve.ts` — tiny local static server.
