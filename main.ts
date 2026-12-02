// washing-machine-line: the funniest thing a washing machine would say.
//
// One short first-person line from the machine itself, written to
// /output/entry.txt (UTF-8, 1-280 characters) for make.fun's
// "The Funniest Thing Your Washing Machine Would Say" bounty.
//
// The joke: the machine did its part hours ago and beeped to say so.
// The owner never came. The laundry is still sitting in the drum,
// getting wrinkled — and the machine is convinced it is doing it
// on purpose, out of spite.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I beeped 'finished' three hours ago; your clothes are still in my drum, wrinkling out of pure spite.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(
    `entry line must be 1-280 characters, got ${LINE.length}`,
  );
}

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
