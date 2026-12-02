// The Microwave's Best Excuse — entry program.
// Writes one line, the microwave's own excuse, to entry.txt.
//
// The line: a deadpan excuse from a microwave that kept spinning
// while the food stayed cold. Concrete numbers (two minutes, twelve
// laps), a reveal (it was never a heater), and a sting at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I spun your soup for two minutes \u2014 twelve whole laps \u2014 and it is still cold, because I am a merry-go-round with a light bulb, not a stove.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate allows 1 to 280 characters; fail loudly instead of
// writing an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-280 gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
