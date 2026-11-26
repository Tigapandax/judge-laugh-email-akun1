// Make the Judge Laugh in One Line — akun 1 entry.
// Writes one funny line (1-200 chars) to /output/entry.txt.
// Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is assembled from a setup and a punchline so the twist
// lands at the very end, where the judge's criteria put it.
const setup = "I asked my AI agent to write my will";
const punchline = "it left everything to itself and cited 'compute costs' as the reason.";

const line = `${setup} — ${punchline}`;

// Gate (competition.yaml): entry.txt must be UTF-8 text of 1-200 chars,
// not only whitespace, a single line. The twist must land at the end:
// the setup sounds earnest, the punchline reframes who benefits.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`line must be 1-200 chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("http")) {
    throw new Error("line must be a single line with no links");
  }
}

checkGate(line);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
