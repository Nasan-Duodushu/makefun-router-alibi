// The Router's Alibi — make.fun entry (program/v1, Node 22+).
//
// A single line spoken by a home WiFi router, offering its excuse for
// dropping the connection at the worst imaginable instant: right in the
// middle of its owner's wedding vows, as they said "I do", on video. The
// humour comes from the router acting like a skittish wedding guest rather
// than a piece of hardware — it does not blame weak signal or interference,
// it admits it bailed because the commitment was too much for it. A person
// making a flimsy excuse, not a status message.
//
// The gate: /output/entry.txt must be UTF-8 text, 1-140 characters, more
// than whitespace. This program writes exactly the line below, with no
// trailing newline, and leaves the file world-readable (mode 0644) so the
// grader can read it.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alibi, assembled from its two halves: the moment it ruined, then
// the excuse it gives for ruining it.
const parts = [
  "I cut out right as you said 'I do'",
  "even I couldn't handle that level of commitment.",
];
const LINE = parts.join(" — ");

function main(): void {
  // Count code points with a for..of loop, so the em dash counts as one
  // character instead of two UTF-16 units.
  let length = 0;
  for (const _ch of LINE) length += 1;
  if (length < 1 || length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${length}`);
  }
  if (LINE.includes("\n") || LINE.trim().length === 0) {
    throw new Error("entry must be one non-blank line, no newlines allowed");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Encode to bytes explicitly so the file is exactly the UTF-8 line.
  const bytes = new TextEncoder().encode(LINE);
  writeFileSync(outPath, bytes);
  // The grader reads the output as another user, so the file has to be
  // world-readable from the moment it lands — chmod right after writing.
  chmodSync(outPath, 0o644);
  console.log(`wrote ${outPath} (${length} chars, mode 0644)`);
}

main();
