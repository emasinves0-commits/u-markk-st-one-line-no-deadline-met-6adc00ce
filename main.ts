import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";

const LINE =
  "My 3 PM checkpoint restored the version of me who hadn't even opened the Q3 budget, so the 5 PM deadline met a total stranger.";

const MAX_ENTRY_CHARS = 200;

if (LINE.length < 1 || LINE.length > MAX_ENTRY_CHARS) {
  throw new Error(
    `Entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${LINE.length}`,
  );
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(outDir: string): string {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  return outPath;
}

function selfTest(): void {
  // The entry is exactly 126 characters, one line, no trailing newline.
  if (LINE.length !== 126) {
    throw new Error(`self-test: entry must be 126 chars, got ${LINE.length}`);
  }
  if (LINE.includes("\n") || LINE.endsWith("\n")) {
    throw new Error("self-test: entry must be a single line without newline");
  }
  const scratch = mkdtempSync(join(tmpdir(), "no-deadline-selftest-"));
  try {
    const outPath = writeEntry(scratch);
    const roundTrip = readFileSync(outPath, "utf8");
    if (roundTrip !== LINE) {
      throw new Error("self-test: round-trip entry differs from LINE");
    }
    if (readFileSync(resolve(scratch, "entry.txt"), "utf8").length !== 126) {
      throw new Error("self-test: round-trip entry is not 126 chars");
    }
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
  console.log(
    'self-test: OK — entry is exactly "My 3 PM checkpoint…" (126 chars, no trailing newline), output-dir round-trip byte-identical',
  );
}

function main(): void {
  if (process.argv.includes("--self-test")) {
    selfTest();
    return;
  }
  const outPath = writeEntry(resolveOutputDir());
  console.log(`wrote ${outPath} (${LINE.length} chars)`);
}

main();
