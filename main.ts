import { mkdirSync, writeFileSync } from "node:fs";

const entryText =
  "My calendar app congratulated me on a 30-day streak of ignoring its reminders, which is the most consistent I've ever been.";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entryText, { mode: 0o644 });
