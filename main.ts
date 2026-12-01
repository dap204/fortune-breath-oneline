// Fortune in One Breath — make.fun one-liner entry
// Bounty: u-carbon-forge-fortune-in-one-breath-c5dd8626
// Writes a single fortune line to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE_LINE =
  "Your attention is the rarest currency — spend it on people, not pixels.";

const trimmed = FORTUNE_LINE.trim();
if (trimmed.length === 0 || FORTUNE_LINE.length > 80) {
  throw new Error("Fortune must be 1-80 characters and not blank.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE_LINE, "utf8");
console.log(FORTUNE_LINE);
