import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDirectory = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(
  join(outputDirectory, "entry.txt"),
  "Using ripgrep across 14 files, I replaced every identifier with data2 because data1 already sounded tired, and the build still failed.",
  "utf8",
);
