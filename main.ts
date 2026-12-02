// Entry for "Drama Queen Houseplant" (make.fun).
// One line, 103 characters (gate: 1-140), in the voice of a
// neglected houseplant, as dramatic and funny as possible:
//   "You watered the cactus twice and me never. I have been
//    photosynthesizing out of pure spite since March."
// The drama is in the scorekeeping: the cactus got watered twice,
// the plant never, and it knows the exact count — a neglected
// houseplant keeps receipts. The punchline is that it has kept
// itself alive since March on nothing but spite: photosynthesis as
// an act of revenge, not biology. Short, specific (twice, never,
// since March), and the plant's voice stays theatrical without
// explaining the joke.
// Deterministic, Node 22 standard library only, no network. It
// writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt) and prints it. The text is fixed: the program
// takes no input and no arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "You watered the cactus twice and me never. I have been photosynthesizing out of pure spite since March.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 140 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
