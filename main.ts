import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Vampire, buy our sunscreen: coconut at sunrise reads 'harmless tourist,' so you're alive, outdoors, and hunters stroll past hunting someone paler.";

// Competition gate: UTF-8 text of 1-199 characters, not only white space,
// a single line that sells sunscreen to a vampire. Fail loudly rather
// than write an entry the sealed scorer would mark invalid.
function guardGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry is ${chars} characters, gate allows 1-199`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (!/sunscreen/i.test(text) || !/vampire/i.test(text)) {
    throw new Error("entry must name both sunscreen and vampire");
  }
}

guardGate(TEXT);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
