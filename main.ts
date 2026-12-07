import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One typo, forty-seven tabs, zero witnesses: the incident report writes
// itself, so the program only has to file it in a single line.
const entry =
  "Typo: 'pubic' for 'public.' Tabs opened: 47. Witnesses found: 0. Verdict: I fixed one letter and pre-apologized to the internet.";

// Fail loudly rather than submit an entry the judge would reject:
// the brief allows exactly one line of 1-200 characters.
if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 chars, got ${entry.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry + "\n", "utf8");
chmodSync(outputPath, 0o644);
