import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The End Is Nigh: Funniest Doomsday Prediction
// One line: a concrete end-of-the-world date + a short funny reason.
// Leap day is the joke's engine: February 29 IS the calendar's spare day,
// so the day and the reason are one idea, not two halves.
const ENTRY =
  "February 29, 2028: the calendar runs out of spare days and repossesses the planet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// Self-check the gate before writing: 1-200 UTF-8 chars, not only whitespace,
// single line. Fail loudly instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  console.error(`entry is ${ENTRY.length} chars, gate needs 1-200`);
  process.exit(1);
}
if (!ENTRY.trim() || ENTRY.includes("\n")) {
  console.error("entry must be non-blank and a single line");
  process.exit(1);
}
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
