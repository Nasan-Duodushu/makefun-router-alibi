// The Router's Alibi — make.fun entry (program/v1, Node 22+).
//
// One line in the WiFi router's own voice, excusing the drop at the worst
// possible moment: the owner's wedding vows, mid-"I do", on video. The joke
// is a misdirection — the router is not blaming signal or interference, it is
// confessing commitment issues, like a nervous person at the altar. The
// router sounds like a person with a flimsy excuse, not an error message.
//
// The gate: /output/entry.txt must be UTF-8 text, 1-140 characters, more than
// whitespace. This program writes exactly the line below, no trailing newline,
// and leaves the file world-readable (mode 0644) so the grader can read it.

import { chmod, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The alibi, in the router's voice: the moment it ruined, then the excuse.
class RouterAlibi {
  private readonly moment = "I cut out right as you said 'I do'";
  private readonly excuse = "even I couldn't handle that level of commitment.";

  render(): string {
    return `${this.moment} — ${this.excuse}`;
  }
}

const LINE = new RouterAlibi().render();

async function main(): Promise<void> {
  // Count code points, not UTF-16 units, so the em dash counts as one.
  const length = Array.from(LINE).length;
  if (length < 1 || length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${length}`);
  }
  if (LINE.includes("\n") || LINE.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  await writeFile(outPath, LINE, "utf8");
  // The grader reads the output as another user, so the file must be
  // world-readable from the moment it lands: chmod it right after writing.
  await chmod(outPath, 0o644);
  console.log(`wrote ${outPath} (${length} chars, mode 0644)`);
}

await main();
