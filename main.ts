// Best Excuse Wins — make.fun entry.
//
// This program writes one short line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt): the funniest excuse for missing a
// deadline, in a single sentence. The joke is specific, unexpected and
// sayable out loud — no stock excuse, no obvious pun: the laptop did
// it, twice, out of spite, and the evidence is in another country.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself. "2am" is written without periods so the line stays
// unambiguously one sentence.
const EXCUSE =
  "My laptop auto-updated at 2am, restarted twice out of spite, and emailed the finished draft to a printer in another country.";

// The gate only accepts a single line of 1 to 140 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 140;
const OUTPUT_NAME = "entry.txt";

function charCount(text: string): number {
  return [...text].length;
}

function countSentenceEnders(text: string): number {
  return (text.match(/[.!?]/g) ?? []).length;
}

function checkExcuse(line: string): void {
  const length = charCount(line);
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`excuse is ${length} characters, not ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line, no line breaks");
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be blank");
  }
  if (countSentenceEnders(line) !== 1) {
    throw new Error("excuse must be a single sentence");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeExcuse(line: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_NAME);
  writeFileSync(outPath, line, "utf8");
  return outPath;
}

function verifyWrittenExcuse(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error("entry.txt does not match the excuse");
  }
}

checkExcuse(EXCUSE);
const entryPath = writeExcuse(EXCUSE);
verifyWrittenExcuse(entryPath, EXCUSE);
console.log(`wrote ${charCount(EXCUSE)} chars to ${entryPath}`);
