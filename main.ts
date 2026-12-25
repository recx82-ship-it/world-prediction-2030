// Funniest One-Line World Prediction for 2030 — make.fun entry program (Node 22, standard library only).
// The line: teenage rebellion goes analogue: a paper diary is the one secret a parent's AI cannot summarize.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

const line =
  "In 2030, teenagers will rebel with paper diaries, because nothing enrages a parent like a secret their AI can't summarize at dinner.";

/** Trim outer whitespace, then enforce: non-empty, single line, within cap. */
function validate(text: string, maxChars: number): string {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("line is empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("line must be a single line");
  const count = [...trimmed].length; // code points
  if (count > maxChars) {
    throw new Error(`line is ${count} characters, over the ${maxChars} cap`);
  }
  return trimmed;
}

const text = validate(line, MAX_CHARS);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
