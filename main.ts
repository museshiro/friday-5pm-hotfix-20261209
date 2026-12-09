// Friday 5 PM Hotfix: the sharpest one-line commit message.
// Writes exactly one line — a real commit subject, no trailing newline —
// to /output/entry.txt. The line must stay within the gate: 1-100 chars,
// UTF-8, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "fix: revert Friday's 5pm deploy, the deploy was the bug";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output already exists; continue.
}

try {
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", LINE, "utf8");
}
