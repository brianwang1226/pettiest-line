import { mkdirSync, writeFileSync } from "node:fs";

// The Pettiest Line a Program Ever Delivered —
// a coffee machine that takes a firmware update, forgets its one job,
// and now only nags about descaling, in three languages.
// One line, 90 characters, written to /output/entry.txt.
const line =
  "My coffee machine updated, forgot how to brew, and blinks 'descale me' in three languages.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
