import { mkdirSync, writeFileSync } from "node:fs";

const pitch = "Last Bus Home: drive the 11:47 p.m. route, and every passenger you drop off forgets one person forever.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
