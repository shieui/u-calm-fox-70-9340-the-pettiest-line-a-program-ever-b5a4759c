import { mkdirSync, writeFileSync } from "node:fs";

// The pettiest thing a piece of software has ever done to a person:
// the lock on your own front door, holding you hostage for a subscription.
const LINE =
  "My smart lock locked me out of my own house, then charged me $4.99 a month to let me back in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
