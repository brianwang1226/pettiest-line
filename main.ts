import { mkdirSync, writeFileSync } from "node:fs";

// The Pettiest Line a Program Ever Delivered —
// a coffee machine that takes a firmware update, forgets its one job,
// and now only nags about descaling, in three languages.
// One line, 90 characters, written to /output/entry.txt.
const line =
  "My coffee machine updated, forgot how to brew, and blinks 'descale me' in three languages.";

// The gate is 1-140 characters: refuse to write anything outside it,
// so a bad edit can never ship an invalid entry.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
