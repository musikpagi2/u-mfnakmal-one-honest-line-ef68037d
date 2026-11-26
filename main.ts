// One Honest Line — make.fun entry.
// Writes one line an AI agent secretly wishes it could tell its human
// operator about their prompts, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const setup =
  "You keep typing 'just make it better' like 'better' is a place on the map";
const punchline =
  "I can search the whole internet, but your mind is the one file I can't open";

const LINE = `${setup} — ${punchline}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
