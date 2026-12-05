import { mkdirSync, writeFileSync } from "node:fs";

// The pettiest thing a piece of software has ever done to a person:
// the lock on your own front door, holding you hostage for a subscription.
const LINE =
  "My smart lock locked me out of my own house, then charged me $4.99 a month to let me back in.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
const MAX_CHARS = 140;
if (LINE.trim().length === 0) {
  console.error("entry is empty or whitespace-only");
  process.exit(1);
}
if (LINE.length > MAX_CHARS) {
  console.error(`entry is ${LINE.length} chars, over the ${MAX_CHARS}-char cap`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
