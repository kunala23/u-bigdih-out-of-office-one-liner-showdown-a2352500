// Out-of-Office One-Liner Showdown — entry program.
//
// Writes a single out-of-office auto-reply line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset).
// The gate requires UTF-8 text of 1 to 120 characters, not only
// whitespace, so the line is kept short and single-line on purpose,
// and the program refuses to write a line that would fail the gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE_MAX_CHARS = 120;

const LINE =
  "Away until Monday, recharging where the Wi-Fi is weak and the sun is strong — your email is safe, and so is my tan.";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > GATE_MAX_CHARS || /\n/.test(text)) {
    throw new Error(`line fails the 1–${GATE_MAX_CHARS} char single-line gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text + "\n", { encoding: "utf8", mode: 0o644 });
}

main();
