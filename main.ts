// One bathroom-mirror note, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const note =
  "Left you the last hot water and the good towel. This is my love language; please act accordingly.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", note + "\n", { mode: 0o644 });
