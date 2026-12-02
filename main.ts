// Drama Queen Houseplant — entry program.
//
// Writes a single dramatic line, in the voice of a houseplant nobody has
// watered, to $MAKEFUN_OUTPUT_DIR/entry.txt. One line, no trailing newline,
// UTF-8, 1-140 characters per the competition gate.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "I have survived forty days without water out of pure spite, and frankly, spite is the only thing you have ever fed me.";

// The gate is 1-140 characters, a single line, no trailing newline.
// Fail loudly here instead of shipping an entry the grader rejects.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry line is ${line.length} chars; must be 1-140, one line`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Grader-owned paths may refuse chmod; the file itself is already written.
}
