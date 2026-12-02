import { mkdirSync, writeFileSync } from "node:fs";

const pitch = "Transcript: as a 1927 court stenographer, delete exactly one word from each trial — reality rewrites itself to match.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
