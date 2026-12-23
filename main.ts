// One line: what your empty mug texts you at 3 PM, begging for a refill.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "3:04pm. hey, it's your mug - empty since noon, watching you yawn at spreadsheets, please refill before we both quit.";
const MAX_CHARS = 160;

function fail(message: string): never {
  throw new Error(message);
}

function validate(line: string): void {
  if (line.length === 0) fail("line is empty");
  if (line.length > MAX_CHARS) fail(`line exceeds ${MAX_CHARS} characters`);
  if (line !== line.trim()) fail("line has leading or trailing whitespace");
  if (/[\r\n]/.test(line)) fail("line must be a single line");
  if (!/^[\x20-\x7e]+$/.test(line)) fail("line must be plain ASCII");
  if (/\s{2,}/.test(line)) fail("line contains doubled spaces");
  if (!line.endsWith(".")) fail("line must end with a period");
  if (/[!?;]/.test(line)) fail("line contains unexpected punctuation");
  if (!line.startsWith("3:04pm.")) fail("line must open with the 3 PM timestamp");
  if (!/\b(empty|refill)\b/.test(line) || /\b(coffee|tea)\b/.test(line)) {
    fail("mug must beg for a refill without naming the drink");
  }
  if ((line.match(/,/g) ?? []).length !== 3) {
    fail("line must keep its three-comma texting rhythm");
  }

  const words = line
    .toLowerCase()
    .replace(/[^a-z' ]/g, "")
    .split(" ")
    .filter(Boolean);
  if (words.length < 12 || words.length > 26) {
    fail("line word count is outside the expected range");
  }
  if (new Set(words).size !== words.length) fail("line repeats a word");

  // Revision: the mug texts like a coworker, lowercase and a little petty.
  if (/[A-Z]/.test(line)) fail("mug must text in lowercase");
  if (!line.includes("yawn")) fail("mug must call out the afternoon yawn");
  if (line.indexOf("please refill") < line.length / 2) {
    fail("the refill plea must land in the back half");
  }

  // Required beats, in order: timestamp, sender, emptiness, the plea.
  const beats = ["3:04pm", "your mug", "empty since noon", "please refill", "both quit"];
  let cursor = -1;
  for (const beat of beats) {
    const at = line.indexOf(beat);
    if (at === -1) fail(`missing required beat: ${beat}`);
    if (at <= cursor) fail(`beat out of order: ${beat}`);
    cursor = at;
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE + "\n") fail("entry.txt does not match the line");
  console.log(LINE);
}

main();
