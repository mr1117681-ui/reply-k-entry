import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for replying "k" to a three-paragraph message.
// Written to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR) for the judge.
const entry =
  "I read all three paragraphs at 2:47 a.m., my brain filed them under 'reply tomorrow,' and my thumb \u2014 impatient little traitor \u2014 filed the whole thing under k.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
