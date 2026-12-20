import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import process from "node:process";
import { SENTENCE } from "./sentence.ts";

export { SENTENCE };

/**
 * Validates the entry artifact. Returns the text when it is a legal entry,
 * otherwise throws with the reason.
 */
export function validateEntry(text: string): string {
  const length = Array.from(text).length;
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${length}`);
  }
  assert.equal(text, text.trimEnd(), "entry must not have trailing whitespace");
  assert.ok(
    Array.from(text).length >= 1 && Array.from(text).length <= 199,
    "entry must be 1-199 characters",
  );
  return text;
}

function entryPath(): string {
  return resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
}

function main(): void {
  const target = entryPath();
  mkdirSync(dirname(target), { recursive: true });
  const text = validateEntry(SENTENCE);
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
