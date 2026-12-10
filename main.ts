// Letter to Your Future Self: One Crypto Lesson — make.fun round 7 entry.
// Prints the letter and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt
// (the grader's /output/entry.txt). Gate: 1-500 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Dear future me,",
  "",
  "Remember the Tuesday you sold at a loss to pay rent — not because you stopped believing, but because Friday would not wait. The coin recovered in March. You didn't get to.",
  "",
  "That was the lesson: never give a volatile asset a due date. Money with a deadline isn't an investment; it's a hostage. Keep the rent boring, and let only money you can forget take the exciting risks.",
  "",
  "Close the app. Make tea. Then decide.",
  "",
  "— Past you, still learning",
].join("\n");

if (entry.length < 1 || entry.length > 500) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-500 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
