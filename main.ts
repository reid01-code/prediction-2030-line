import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "By 2030 my fridge will sigh, order oat milk I never drink, and my watch will congratulate me for standing up to answer its own reminder.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 170) throw new Error("length out of range");
  if (text.includes("\n") || text.includes("\r")) throw new Error("must be one line");
  if (!/^[\x20-\x7e]+$/.test(text)) throw new Error("must be printable ASCII");
  if (text.includes("  ")) throw new Error("no double spaces");
  // Concrete daily beats in order: fridge first, then the watch payoff.
  const fridge = text.indexOf("fridge");
  const watch = text.indexOf("watch");
  if (fridge < 0 || watch < 0 || fridge >= watch) throw new Error("beat order broken");
  if (!text.startsWith("By 2030")) throw new Error("must open with the 2030 prediction");
  if (!text.endsWith("reminder.")) throw new Error("must end on the reminder payoff");
  if (text !== text.trim()) throw new Error("no leading or trailing space");
}

// Eerie plausibility: the prediction must stay domestic, with the
// fridge acting before the watch congratulates anyone.
if (line.indexOf("fridge") < 0 || line.indexOf("fridge") > line.indexOf("watch")) {
  throw new Error("fridge must act before the watch");
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
if (readFileSync(outPath, "utf8") !== line + "\n") throw new Error("readback mismatch");
console.log(line);
