import { mkdirSync, writeFileSync } from "node:fs";

// Describe Your Cat in One Line — Milo, the one-eyed grey tabby.
const LINE =
  "Milo, the one-eyed grey tabby, steals one sock from every pair at 4 a.m., then guards the toaster like a tiny landlord collecting rent in purrs.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
