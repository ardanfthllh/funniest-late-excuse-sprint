// The Funniest One-Line Late Excuse — make.fun sprint entry.
// Writes a single-sentence excuse to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — I got fully dressed, then my bed made a counteroffer I couldn't refuse.";

function validateExcuse(text: string): void {
  const trimmed = text.trim();

  if (text !== trimmed) {
    throw new Error("Excuse must not have leading or trailing whitespace.");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("Excuse must not contain control characters.");
  }

  if (trimmed.length === 0) {
    throw new Error("Excuse must not be empty or whitespace only.");
  }
  if (trimmed.length > 160) {
    throw new Error(
      `Excuse is ${trimmed.length} characters; the gate allows at most 160.`,
    );
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("Excuse must fit on a single line.");
  }

  // One sentence: exactly one terminal punctuation mark, at the end.
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(trimmed)) {
    throw new Error("Excuse must be exactly one sentence ending in . ! or ?");
  }

  // Reject tabs and doubled spaces so the line reads cleanly out loud.
  if (/\t| {2,}/.test(trimmed)) {
    throw new Error("Excuse must not contain repeated spaces.");
  }
}

function resolveOutputDir(): string {
  return process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  validateExcuse(EXCUSE);

  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });

  const target = join(outputDir, "entry.txt");
  writeFileSync(target, EXCUSE + "\n", "utf8");

  console.log(`Wrote ${EXCUSE.length}-character excuse to ${target}`);
}

main();
