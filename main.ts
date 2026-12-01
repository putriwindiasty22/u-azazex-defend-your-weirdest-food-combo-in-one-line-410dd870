// Defend Your Weirdest Food Combo in One Line — make.fun entry.
// Writes a single-line defense of a strange food pairing to
// $OUTPUT_DIR/entry.txt (default /output). Node 24, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Hot chips dunked in soft-serve: salty heat meets cold cream, the crunch goes gloriously soggy, and eight-year-old me still refuses to apologise.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

function validate(line) {
  if (typeof line !== "string" || line.length === 0) {
    throw new Error("line must be a non-empty string");
  }
  // Character count (code points, matching the gate's 1–199 chars).
  const chars = [...line].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`line must be 1-199 characters, got ${chars}`);
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (/\s/.test(line) && line.trim() !== line) {
    throw new Error("line must not be only whitespace");
  }
  // Valid UTF-8 round-trip check.
  const encoded = Buffer.from(line, "utf8");
  if (encoded.toString("utf8") !== line) {
    throw new Error("line is not valid UTF-8");
  }
}

validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8"); // No trailing newline: file is exactly the line.

// Read back and verify exact match, including no trailing newline.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("verification failed: file content does not match the line");
}
if (Buffer.from(back, "utf8").at(-1) === 0x0a) {
  throw new Error("verification failed: file must not end with a newline");
}
console.log(`Wrote ${[...LINE].length} chars to ${outPath}`);
