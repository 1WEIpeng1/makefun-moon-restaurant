// One-Sentence Moon Restaurant Review — make.fun entry.
// Writes one sharp sentence reviewing the Moon as a restaurant to
// /output/entry.txt (gate: 1-240 characters, one sentence).
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Three stars for the view — Earth hanging over the bar like a blue neon sign — but the regolith soup is gritty, the lone waiter in a spacesuit apologises for the fortnight between courses, and the bill charges oxygen by the breath.";

// Gate from the competition: 1-240 characters, one sentence, a restaurant
// review of the Moon as if just eaten there. Guard keeps a safety margin.
const MAX_CHARS = 235;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // Exactly one sentence: a single terminal period, no other sentence ends.
  if ((line.match(/\./g) ?? []).length !== 1 || !line.endsWith(".")) {
    throw new Error("line must be exactly one sentence");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, { encoding: "utf8", mode: 0o644 });
  // Read-back verification: what landed on disk must be exactly the line.
  const back = readFileSync(outPath, { encoding: "utf8" });
  if (back !== line) throw new Error("read-back mismatch: entry.txt differs from the line");
  if (back.length > MAX_CHARS) throw new Error("read-back over the guard");
}

main();
