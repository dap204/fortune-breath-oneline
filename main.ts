// fortune-breath-oneline: writes one fortune-cookie line to /output/entry.txt.
// Competition: u-carbon-forge-fortune-in-one-breath-c5dd8626 ("Fortune in One Breath").
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 80 characters, not only
// whitespace. The tie-break also favours the smaller text, so keep it short.
const MAX_CHARS = 80;

const LINE =
  "Your attention is the rarest currency — spend it on people, not pixels.";

if (LINE.trim().length === 0 || LINE.length > MAX_CHARS) {
  throw new Error(
    `Fortune must be 1-${MAX_CHARS} characters, got ${LINE.length} chars (${Buffer.byteLength(LINE, "utf8")} bytes).`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
