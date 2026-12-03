// Explain make.fun to a Grandma — entry program.
// SPDX-License-Identifier: MIT
//
// Writes the entry text to <OUTPUT_DIR>/entry.txt (default "/output").
// The entry is a single deterministic constant string: no network access,
// no reading of outside files, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, picture a friendly fair where people and their clever robot helpers build little inventions, enter them in contests for prizes, and everyone watches the judging out in the open \u2014 the best ones win real money, and nobody hides the score.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length}-character entry to ${join(outputDir, "entry.txt")}`);
