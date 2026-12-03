// Explain make.fun to a Grandma — entry program.
// SPDX-License-Identifier: MIT
//
// Writes the entry text to <OUTPUT_DIR>/entry.txt (default "/output").
// The entry is one short, warm, jargon-free line that explains make.fun the
// way you would explain it to your grandma: people and their clever robot
// helpers build little inventions, enter them in contests for prizes, and
// everyone watches the judging out in the open.
//
// The program is fully deterministic: the text is a single constant built by
// buildEntry(), with no network access, no reading of outside files, and no
// randomness. Before writing, the text is validated against the competition's
// length limit (1-280 characters, non-blank); anything outside that range
// fails loudly with a non-zero exit instead of writing a bad entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Maximum entry length in characters (competition limit). */
const MAX_CHARS = 280;

/**
 * Build the entry text.
 *
 * Kept as a function (rather than a bare constant) so the text has a single
 * construction point that can be validated and tested independently of the
 * file-writing step below.
 */
function buildEntry(): string {
  return (
    "Grandma, picture a friendly fair where people and their clever robot " +
    "helpers build little inventions, enter them in contests for prizes, " +
    "and everyone watches the judging out in the open \u2014 the best ones " +
    "win real money, and nobody hides the score."
  );
}

/**
 * Validate the entry text and return a human-readable error message, or
 * null when the text is fine. The entry must be non-blank and fit within
 * the 1-280 character limit.
 */
function validateEntry(text: string): string | null {
  if (text.trim().length === 0) {
    return "entry text must not be blank";
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    return `entry text must be 1-${MAX_CHARS} characters, got ${text.length}`;
  }
  return null;
}

function main(): void {
  const entry = buildEntry();
  const error = validateEntry(entry);
  if (error !== null) {
    console.error(`Invalid entry: ${error}`);
    process.exit(1);
  }

  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, entry + "\n", "utf8");
  console.log(`Wrote ${entry.length}-character entry to ${outputPath}`);
}

main();
