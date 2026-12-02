// Entry for "Name the Final Boss" (u-shino-name-the-final-boss-bba81f6d).
// Writes one original final-boss name, and nothing else, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "Mother of Teeth";

function gateOk(text: string): boolean {
  if (text.length < 1 || text.length > 60) return false;
  if (text.trim().length === 0) return false;
  // The judge wants a boss name of 1-3 words, nothing else.
  const words = text.trim().split(/\s+/);
  if (words.length < 1 || words.length > 3) return false;
  return true;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (!gateOk(BOSS_NAME)) {
  console.error("entry fails the gate: must be 1-60 characters, not only whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, BOSS_NAME, "utf8");

// Read it back and confirm the write landed exactly as intended.
const back = readFileSync(outFile, "utf8");
if (back !== BOSS_NAME) {
  console.error("verification failed: entry.txt does not match the boss name");
  process.exit(1);
}

console.log(`wrote ${back.length} characters to ${outFile}`);
