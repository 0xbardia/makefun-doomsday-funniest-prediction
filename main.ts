// makefun-doomsday-funniest-prediction
// Writes a single original doomsday prediction line to entry.txt.
// Deterministic: same output on every run. No network, no I/O outside
// the repo and the output directory.
//
// The line names a specific day (Pi Day, March 14) and a short funny
// reason that only works on that day: eight billion people eating pie
// at once is a Pi Day problem, and the universe running out of slices
// is the punchline the date earns.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "March 14, 2027: all eight billion of us eat Pi Day pie at the exact same second, the universe runs out of slices and quietly gives up.";

// The gate is strict: entry.txt must be UTF-8, 1-200 chars, one line.
// Fail loudly here rather than shipping a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`ENTRY must be a single line of 1-200 chars, got ${ENTRY.length}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
