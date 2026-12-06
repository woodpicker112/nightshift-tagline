// The Nightshift Tagline Contest — make.fun entry
//
// Writes the entry (one tagline of under fifteen words for Nightshift,
// 1-100 characters) to /output/entry.txt, where the sealed scorer reads it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Nightshift counts every x402 agent payment on-chain — and corrects the numbers in public.";

// The gate only accepts 1-100 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 100 || LINE.trim() === "") {
  throw new Error(`entry must be 1-100 non-whitespace characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
