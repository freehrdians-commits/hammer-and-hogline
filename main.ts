// PERFECT SWEEP: Golden Zone Curling — make.fun entry program (Node standard library only).
//
// The game itself is the static site under game/ (game/index.html, one
// self-contained page: canvas curling with aim/power/spin, sweep timing,
// stone physics, AI opponents and WebAudio sound, no network requests).
// This program hands the entry in: it copies game/ and screenshots/ from
// beside this file into the output directory (/output in the grader, or
// MAKEFUN_OUTPUT_DIR elsewhere) and writes dossier.json there using the
// vendored make.fun library in vendor/makefun-game.ts.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: node serve.ts   (then open http://localhost:8080)

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps mirror the scorer's gate: at most 4 screenshots of 256 KiB each, the
// game tree within its file/byte/path budgets, and a bounded dossier text.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Fail loudly if the entry is incomplete, so a local run catches a
// missing cover shot instead of the grader doing it.
for (const required of ['game/index.html', 'screenshots/1-cover.jpg']) {
  if (!existsSync(join(here, required))) {
    console.error('PERFECT SWEEP: Golden Zone Curling: missing required file', required);
    process.exit(1);
  }
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  const shots = readdirSync(join(out, 'screenshots')).sort();
  const shotInfo = shots
    .map((name) => `${name} (${Math.round(statSync(join(out, 'screenshots', name)).size / 1024)} KiB)`)
    .join(', ');
  console.log('PERFECT SWEEP: Golden Zone Curling: game/, screenshots/ and dossier.json written to', out);
  console.log('Screenshots handed in:', shotInfo);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('PERFECT SWEEP: Golden Zone Curling: dossier refused:', err.message);
  process.exitCode = 1;
}
