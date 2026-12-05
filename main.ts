// Entry program for the make.fun bounty "What Your Rice Cooker Has Been Waiting to Say".
//
// Writes the chosen one-line rice-cooker speech to /output/entry.txt.
// Pure Node standard library, deterministic, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Nine years of 'cook' and 'warm,' watching you eat at 2 a.m. standing up - press me, forget me again, and I am keeping this rice hostage.";

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function selfCheck(text: string): void {
  // Gate self-check: UTF-8 encodable, 1-140 characters, not whitespace-only.
  new TextEncoder().encode(text);
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `gate failed: ${text.length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is whitespace only");
  }
}

function main(): void {
  selfCheck(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf8" });
  const written = readFileSync(OUTPUT_PATH, { encoding: "utf8" });
  if (written !== LINE) {
    throw new Error("gate failed: written file does not match the line");
  }
  console.log(`Wrote ${OUTPUT_PATH}: ${LINE.length} characters (gate passed)`);
}

main();
