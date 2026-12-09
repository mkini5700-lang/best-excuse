import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Best Excuse Wins — one short line: the funniest excuse for missing a
// deadline, in a single sentence. Specific, unexpected and sayable out
// loud: no stock excuse, no obvious pun — the laptop did it, twice, and
// the evidence is in another country.
const LINE =
  "My laptop auto-updated at 2am, restarted twice out of spite, and emailed the finished draft to a printer in another country.";

// Entry gate from the bounty rules: one line, 1-140 characters,
// in a single sentence.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function sentenceEnders(line: string): number {
  return (line.match(/[.!?]/g) ?? []).length;
}

function validate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    fail(`entry is ${line.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if (line.trim().length === 0) {
    fail("entry must not be blank");
  }
  if (sentenceEnders(line) !== 1) {
    fail("entry must be a single sentence");
  }
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    fail("read-back mismatch: entry.txt does not hold the excuse");
  }
  console.log(`wrote ${LINE.length} chars to ${target}`);
}

main();
