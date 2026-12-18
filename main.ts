// make.fun · What Your Smart Fridge Judges You For at 2 AM
// The entry is one judged sentence, so this program's only job is to write
// that sentence to entry.txt exactly: no randomness, no network, no clock.
import fs from "node:fs";
import path from "node:path";

const fridgeLine =
  `Fourth 2 AM door tonight, so I'm in the family group chat: you're not hungry, you're looking for meaning in my cold glow, and buddy, I have cheese, not closure.`;

// The gate takes 1..180 characters of UTF-8 text, so hold the line to it here
// rather than discover it after a run.
const MAX_CHARS = 180;
const length = [...fridgeLine].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`fridge line is ${length} chars, outside 1..${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, fridgeLine, "utf8");
const readBack = fs.readFileSync(outFile, "utf8");
if (readBack !== fridgeLine) {
  throw new Error("entry.txt did not round-trip");
}
console.log(`wrote ${length} chars to ${outFile}`);
