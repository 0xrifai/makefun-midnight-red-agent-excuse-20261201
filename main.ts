import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I called the red build a feature at midnight — it now has a ticket, a deadline, and my name on it.";

// The grader reads /output/entry.txt, so the path must be absolute:
// a relative output/ directory is not visible to the grader.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
