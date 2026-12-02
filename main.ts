// The Most Honest Warning Label for Humans — u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
//
// The whole contest turns on a single line, so the line is everything.
// "WARNING: Contents believe they are the main character, require constant
// validation, and will break down if left on read." lands three truths
// almost everyone recognises in themselves at once: the main-character
// delusion, the hunger for constant validation, and the way a short reply
// left on read can quietly ruin an afternoon. It reads as a genuine
// warning label — it opens with WARNING, it describes the contents of the
// box — and it earns its laugh through understatement rather than shock.
// It is specific and quotable enough to repeat to a friend, and it is
// witty rather than cruel: the target is all of us.
//
// The program writes exactly that one line to /output/entry.txt — nothing
// else, no trailing newline, no explanation. The gate wants UTF-8 text of
// 1 to 180 characters, not only whitespace, and at most 25 words; the
// entry is 120 characters and 19 words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: Contents believe they are the main character, require constant validation, and will break down if left on read.";

// Self-check the gate before writing, so a bad choice fails loudly here
// instead of silently at the sealed scorer.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 180 || ENTRY.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${JSON.stringify(ENTRY)} (${chars} chars)`);
}
if (words > 25 || ENTRY.includes("\n")) {
  throw new Error(`Entry fails the one-line limit: ${words} words`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry: ${ENTRY} (${chars} chars, ${words} words)`);
