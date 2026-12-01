// The Funniest Deadline Excuse — make.fun entry (program/v1)
//
// Writes the single best deadline excuse, one line of at most 120
// characters, to /output/entry.txt. The gate checks the file is UTF-8
// text of 1 to 120 characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I finished it, then my toddler renamed the file 'poop' and I couldn't find it for two days.";

// Self-check the gate before writing: the sealed scorer only accepts
// UTF-8 text of 1 to 120 characters, so fail loudly instead of
// silently submitting an invalid line.
if (EXCUSE.length < 1 || EXCUSE.length > 120 || EXCUSE.trim().length === 0) {
  throw new Error(`Excuse is ${EXCUSE.length} characters; the gate needs 1-120.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
