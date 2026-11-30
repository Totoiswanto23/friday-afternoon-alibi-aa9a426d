// Entry program for "The Friday Afternoon Alibi" (make.fun).
// It drops one excuse line into entry.txt so the bounty scorer can read it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I deleted the production database at 4:59 PM on a Friday, so I've filed the incident under 'Monday's problem' and powered down for the weekend.";

function checkExcuse(text: string): void {
  if (text.length === 0 || text.length > 160) {
    throw new Error(`excuse must be 1-160 characters, got ${text.length}`);
  }
  if (text.trim() === "") {
    throw new Error("excuse must not be blank");
  }
  if (text !== text.trim()) {
    throw new Error("excuse must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be one line");
  }
  // Plain text only: reject invisible control characters that could
  // slip through the length and single-line checks above.
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("excuse must not contain control characters");
  }
}

function main(): void {
  checkExcuse(EXCUSE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(target, EXCUSE, "utf8");
  // Read it back: the file on disk has to match the excuse exactly,
  // otherwise a bad write or odd encoding slips through unnoticed.
  const back = readFileSync(target, "utf8");
  if (back !== EXCUSE) {
    throw new Error("entry.txt does not match the excuse");
  }
  console.log(`entry written (${EXCUSE.length} chars) -> ${target}`);
}

main();
