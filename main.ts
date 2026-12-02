// Release Notes From Real Life — one brutally honest changelog line.
// The entry is printed to stdout and also written to /output/entry.txt,
// which is the file the sealed gate scorer reads.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  'v3.0.1 — Removed "just one more episode" from bedtime settings; sleep remains in beta since 2019.';

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
} catch {
  // stdout still carries the entry if the sandbox has no writable /output
}

console.log(LINE);
