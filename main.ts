// Library Book-Cart Derby — make.fun kart racer entry (Node 22, stdlib only).
// The game is one self-contained page at game/index.html (identical copy at
// the repo root): 8 book-carts, 3 library tracks, 3 laps, items, drift
// boosts, AI rivals, minimap and standings — offline, keyboard and mouse.
// Running this hands the entry in: copies game/ + screenshots/ beside this
// file into MAKEFUN_OUTPUT_DIR (the grader's /output) and writes
// dossier.json with the vendored make.fun library, from any working dir.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts   # hand in / self-check
// Screenshots are real browser renders staged with ?shot=title|race|item|finish.
// Fixer pass: live make.fun badges in README, rechecked hand-in output.

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here: string = fileURLToPath(new URL(".", import.meta.url));
const out: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

for (const required of ["game/index.html", "index.html", "screenshots"]) {
  if (!existsSync(join(here, required))) throw new Error(`missing ${required} beside main.ts`);
}
if (!readFileSync(join(here, "index.html")).equals(readFileSync(join(here, "game", "index.html")))) {
  throw new Error("index.html and game/index.html differ; keep them identical");
}
const shots = readdirSync(join(here, "screenshots")).filter((n) => /\.(png|jpe?g)$/i.test(n)).sort();
if (shots.length < 3 || shots.length > 4) throw new Error(`need 3 or 4 screenshots, found ${shots.length}`);
for (const name of shots) {
  const bytes = statSync(join(here, "screenshots", name)).size;
  if (bytes > 262144) throw new Error(`screenshots/${name} is ${bytes} bytes (max 262144)`);
}
mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log(`Library Book-Cart Derby: handed in game/ + ${shots.length} screenshots (${shots.join(", ")}) + dossier.json -> ${out}`);
