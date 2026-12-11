// The funniest one-line thing a laptop says before dying.
// make.fun bounty: u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658
// Writes exactly one line (1-120 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I kept your 47 tabs alive for months. My last act: closing them all out of spite.";

// The gate the house scorer enforces: UTF-8 text of 1 to 120 characters,
// not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function writeEntry(path: string, line: string): void {
  validate(line);
  // No trailing newline: the gate counts every character.
  writeFileSync(path, line, "utf8");
}

// The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
// lets us point the same program at a scratch folder instead.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeEntry(join(outDir, "entry.txt"), LINE);
console.log(`wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
