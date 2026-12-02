import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Vampire, buy our sunscreen: coconut at sunrise reads 'harmless tourist,' so you're alive, outdoors, and hunters stroll past hunting someone paler.";

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry must be 1-199 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  const lower = text.toLowerCase();
  if (!lower.includes("sunscreen") || !lower.includes("vampire")) {
    throw new Error("entry must name both sunscreen and vampire");
  }
}

function writeEntry(text: string): void {
  validateEntry(text);
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
  } catch {
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", text, "utf8");
  }
}

writeEntry(LINE);
