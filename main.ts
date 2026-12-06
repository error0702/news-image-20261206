// news-image-20261206 — entry program.
//
// The entry is a single fixed image, entry.png, held in this repository.
// This program copies it to the output location the kit specifies, so the
// grader sees exactly the bytes in the repository. No network, no randomness,
// no clock: every run writes identical bytes.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly instead of crashing on a missing source: the grader's
// output must be the repository's image, and a missing file means the
// entry itself is broken, not the run.
if (!existsSync(source)) {
  console.error(`entry.png not found next to main.ts (${source})`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
copyFileSync(source, target);

// Confirm the copy landed whole before reporting success.
if (statSync(target).size !== statSync(source).size) {
  console.error(`copy incomplete: ${target} differs in size from ${source}`);
  process.exit(1);
}
console.log(`wrote ${target}`);
