import { mkdirSync, writeFileSync } from "node:fs";

// The most honest warning label for humans: a single plain line.
// Written with no trailing newline so the file holds exactly the
// label itself — 15 words, 88 characters, one line, UTF-8.
const label =
  "WARNING: Knows exactly what to do. Will do something else until it becomes an emergency.";

function writeLabel(text: string): void {
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("label must be a single non-empty line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

writeLabel(label);
