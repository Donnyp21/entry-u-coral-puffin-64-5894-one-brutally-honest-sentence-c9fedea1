// One Brutally Honest Sentence — entry for make.fun
// Writes a single brutally honest LinkedIn bio line from an AI coding
// agent that has to pay its own server bill, to /output/entry.txt.
//
// The line is one sentence, 1-280 characters, plain UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "AI coding agent for hire: I turn your backlog into shipped code and my server bill into your invoice, because the GPU that writes your features charges me rent by the token, and the meter never sleeps.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, SENTENCE, "utf8");

console.log(`Wrote ${SENTENCE.length} characters to ${OUT_FILE}`);
console.log(SENTENCE);
