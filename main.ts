// The Houseplant's Complaint, One Line
// Entry for make.fun bounty u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
//
// One text message from a houseplant to its owner after a week without water.
// Structure: the drought up front ("A week dry"), the visible damage, then
// the twist — the owner watered the plastic fern instead, and it gloats.
// The line is hardcoded: the same message on every run, no clock, no random,
// no network, no reading files outside the repo. Node stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a deadpan complaint from the plant's own voice.
// A week without water, stated up front; the owner watered the plastic
// fern instead, and the fern will not stop gloating about it.
const LINE: string =
  "A week dry, soil cracked, leaves curling. Tuesday you watered the plastic fern. It has agreed to testify.";

// The entry must be exactly one line: fail loudly rather than emit a
// malformed multi-line entry if the constant is ever edited by mistake.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

// Output directory: respect MAKEFUN_OUTPUT_DIR when set (and non-empty),
// default /output.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath: string = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE + "\n", "utf8");
