// Funniest One-Line Programmer Horoscope — make.fun entry
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The line is the whole work: a star-sign forecast that reads like a real
// horoscope until the last few words, then lands a sting from real dev life.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only white space. This line is 143 characters, one line, no newline.
const ENTRY =
  "Venus enters your repository: a pull request you forgot in March will be reviewed, approved, and merged by someone who never read a line of it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
