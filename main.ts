// Sell a Comb to a Bald Man in One Line — make.fun bounty entry.
//
// The program writes a single sales line (at most 199 characters) to
// /output/entry.txt. It sells a treadmill to a sloth: the product and the
// buyer are an unexpected pair, the line reads like a real offer (thing,
// price, free delivery), and the joke lands in the last few words.
//
// Fully deterministic: one fixed string, no model calls, no network,
// no clock, no randomness. Every run writes the exact same bytes,
// so the replay matches the live run byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "A treadmill for a sloth, only $199 with free delivery, and at his pace the ten-year warranty outlasts us all.";

// The grader runs the program in a sandbox where the output goes to
// /output/entry.txt. OUTPUT_PATH exists only so the same code can be
// exercised locally without touching the system /output directory.
const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

const length = [...LINE].length;
if (length < 1 || length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(`wrote ${length} characters to ${OUTPUT_PATH}`);
