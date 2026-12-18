// SPDX-License-Identifier: MIT
// One Line: The Fridge at Midnight — writes one funny sentence
// about opening the fridge at midnight and being caught by the cake.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "At midnight I open the fridge just to check, and the leftover cake looks back like, 'We both know why you are here, and it is not the celery.'\n";

// Gate guard: entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space, and a single sentence/line. Count Unicode
// code points (not bytes) so the check matches the sealed scorer.
const MAX_CHARS = 280;
const MIN_CHARS = 1;
const charCount = [...entry].length;
const isOneLine = entry.trimEnd().includes("\n") === false;
if (charCount < MIN_CHARS || charCount > MAX_CHARS || entry.trim().length === 0 || !isOneLine) {
  throw new Error(`fridge one-liner breaks the gate: ${charCount} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
