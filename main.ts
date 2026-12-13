// Taste of Home: One Line, One Trick
// Writes a single home-recipe line to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The trick is real rendang technique: cook the coconut milk past the
// curry stage until it splits, then let the beef fry in that oil.
const LINE =
  "Mom's beef rendang: simmer coconut milk for hours until it splits and fries the beef dark in its own glossy oil — patience isn't a virtue here, it's the main spice.";

function check(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`line must be 1-200 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
}

check(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`(${[...LINE].length} characters)`);
