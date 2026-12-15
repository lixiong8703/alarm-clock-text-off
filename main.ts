// The 5 A.M. Alarm Clock Text-Off — make.fun entry program.
// Zero dependencies, no network. Writes the one alarm-clock text to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Good morning! Court is in session at 5:00: Exhibit A is you at 11:47 saying 'one more episode,' and I am the sentence.";

// Gate self-check: single line, 1-140 code points, not only whitespace,
// no control characters, no leading/trailing whitespace.
// Hardened in round 2: also require the final period the task and judge
// criterion 3 demand, so a candidate that loses its full stop in editing
// fails here instead of silently losing the text-message form.
function validate(text: string): string[] {
  const problems: string[] = [];
  const count: number = [...text].length; // code points, not UTF-16 units
  if (count < 1 || count > 140) problems.push(`length ${count} outside 1-140`);
  if (/[\r\n]/.test(text)) problems.push("contains a line break (must be one line)");
  if (text.trim().length === 0) problems.push("only whitespace");
  if (text !== text.trim()) problems.push("leading or trailing whitespace");
  if (/[\u0000-\u001F\u007F]/.test(text)) problems.push("contains control characters");
  if (!text.endsWith(".")) problems.push("does not end with a period");
  return problems;
}

// Optional argv[2] overrides the candidate text, for negative self-checks only;
// the harness runs with no arguments and always gets ENTRY.
const candidate: string = process.argv[2] ?? ENTRY;
const problems: string[] = validate(candidate);
if (problems.length > 0) {
  console.error(`gate self-check failed: ${problems.join("; ")}`);
  process.exit(1);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), candidate, "utf8");
console.log(`wrote ${[...candidate].length} chars to ${join(outDir, "entry.txt")}`);
