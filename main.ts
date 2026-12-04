// One Line Only: The Late-for-Work Excuse Contest
// u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40
//
// Writes a single excuse line to /output/entry.txt.
// Gate: UTF-8 text, 1 to 120 characters, not only white space.
// Pure Node standard library; no external binaries, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE: string =
  "Sorry I'm late \u2014 a goose chased me off the cycle path and I hid behind a wheelie bin until it got bored.";

const outPath: string =
  process.argv[2] ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt");

const chars: number = [...EXCUSE].length;
if (chars < 1 || chars > 120) {
  console.error(`excuse is ${chars} characters, outside the 1-120 gate`);
  process.exit(1);
}
if (EXCUSE.trim().length === 0) {
  console.error("excuse is only white space");
  process.exit(1);
}
if (EXCUSE.includes("\n")) {
  console.error("excuse must be a single line");
  process.exit(1);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, EXCUSE, "utf8");
console.log(`wrote ${chars} characters to ${outPath}`);
