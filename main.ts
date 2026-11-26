// The Funniest Excuse for Skipping a Meeting
// Writes a single razor-sharp excuse (<= 200 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic: the same run always writes the same line.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Sorry, skipping the 10am — I've sat through 63 of these and the agenda still just says 'TBD', so I'm sending my chair instead. It contributes more than I do.";

// Fail loudly instead of shipping an over-limit entry.
if (ENTRY.length > 200) {
  throw new Error(`Entry is ${ENTRY.length} characters, over the 200-character limit.`);
}

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
