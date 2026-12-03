// The Router's Alibi — main.ts
//
// The joke: a home router that drops the connection at the worst possible
// moment — right as its owner is saying "I do" at their wedding — and then,
// when confronted, blames the whole thing on commitment issues. The router
// isn't broken; it simply walked out on the vows like a runaway groom.
//
// This script writes the router's one-line excuse to the competition's
// output file. It runs under plain Node (no build step, no dependencies)
// and validates the line before writing it, so a bad edit fails loudly
// here instead of silently producing a rejected entry.

import { mkdir, writeFile, chmod } from "node:fs/promises";
import { join } from "node:path";

// The router's alibi, exactly as it should appear in the entry file.
// One line, 85 characters, em dash included — the router's dramatic pause
// mid-sentence, the exact moment the Wi-Fi gave up on the vows.
const LINE = `I cut out right as you said 'I do' — even I couldn't handle that level of commitment.`;

// Gate limits from the competition rules.
const MAX_CHARS = 140;
const MIN_CHARS = 1;

// The output directory comes from the environment, defaulting to /output.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Render + validate + write, in one async flow. No class, no ceremony:
// the router's excuse is a single line, so the program is too.
async function main(): Promise<void> {
  // Count code points, not UTF-16 units, so the em dash counts as one.
  const length = [...LINE].length;

  // Validate the line before touching the filesystem.
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${length}`);
  }
  if (LINE.trim() !== LINE || LINE.includes("\n")) {
    throw new Error("entry must be a single non-blank line with no surrounding whitespace");
  }

  await mkdir(OUTPUT_DIR, { recursive: true });
  const target = join(OUTPUT_DIR, "entry.txt");

  // Buffer.from keeps the encoding explicit: UTF-8, no trailing newline.
  await writeFile(target, Buffer.from(LINE, "utf8"));
  await chmod(target, 0o644);

  console.log(`wrote ${length} chars to ${target}`);
  console.log(`entry: ${LINE}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
