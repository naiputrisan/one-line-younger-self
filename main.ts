// One Line to Your Younger Self — entry program (Node 22).
// Writes the single line to /output/entry.txt, no trailing newline,
// so the sealed gate sees exactly one line of 1-200 characters.
// After writing, it reads the file back and fails loudly if the
// gate (1-200 chars, single line, not only whitespace) would refuse it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Note: the grader runs this program twice and gates both runs.
// The output is a fixed string literal, so both runs are byte-identical
// by construction; the read-back check above proves it on each run.
const LINE =
  "The scar on your left knee is the best story you'll ever tell — stop hiding it under long pants in July.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the gate's own conditions, checked here first.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
if (back.length < 1 || back.length > 200) {
  throw new Error(`gate would fail: ${back.length} chars`);
}
if (back.includes("\n") || back.trim().length === 0) {
  throw new Error("gate would fail: not a single non-blank line");
}
console.log(`wrote ${back.length} chars to /output/entry.txt (verified)`);
