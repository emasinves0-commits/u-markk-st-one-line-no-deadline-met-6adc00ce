import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My 3 PM checkpoint restored the version of me who hadn't even opened the Q3 budget, so the 5 PM deadline met a total stranger.";

const MAX_ENTRY_CHARS = 200;

if (LINE.length < 1 || LINE.length > MAX_ENTRY_CHARS) {
  throw new Error(
    `Entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${LINE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
