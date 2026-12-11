// Baccarat Rouge 540: Write the Home Recipe — make.fun entry.
//
// This program writes one short DIY recipe to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt): a home blend that recreates the
// Baccarat Rouge 540 scent from its public notes, with ingredients,
// proportions, maceration and dilution steps, and notes on wearing it.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe: an original inspired-by blend from the public notes
// (saffron and jasmine on top; amberwood and ambergris in the heart;
// fir balsam, cedar, sugar cane, ambroxan and oakmoss in the base).
// Amberwood is a captive, so ambroxan plus cedarwood stand in for its
// spine, and benzoin carries the sugar-cane sweetness. The blend goes
// together base first, then heart, then top — the heavy resins anchor
// the volatile top notes. The concentrate is 100 drops, about 5 mL;
// 20 mL of perfumer's alcohol brings it to 25 mL at 20%, an eau de
// parfum. The arithmetic is the point: 5 mL in 25 mL is exactly one
// part in five.
const RECIPE =
  "Home BR540 (inspired-by). Amberwood is a captive, so ambroxan + cedarwood stand in for its spine. Concentrate, 100 drops (~5 mL) — blend base first: fir balsam absolute 12, benzoin 50% 14 (the sugar-cane sweetness), cedarwood Virginia 16, oakmoss 10% 6; then heart: ambroxan 10% 30; then top: jasmine absolute 14, saffron 10% 8. Rest 24 h in amber glass. Add 20 mL perfumer's alcohol = 25 mL at 20% (EDP). Macerate 4-6 weeks, cool and dark, shake weekly; rest 48 h. Wear 2-3 sprays on warm skin; store dark glass, cool. Done when the alcohol edge fades and the saffron melts into the amber; ~8 h on skin. Buy 10% dilutions in DPG from a perfumery supplier; oakmoss stays low for IFRA limits.";

// The gate only accepts a single text of 1 to 1000 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function hasOnlyWhitespace(text: string): boolean {
  return text.trim().length === 0;
}

function checkRecipe(text: string): void {
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`recipe is ${length} characters, not 1-1000`);
  }
  if (hasOnlyWhitespace(text)) {
    throw new Error("recipe must not be only white space");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeRecipeEntry(text: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  return outPath;
}

function verifyWrittenEntry(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error("entry.txt does not match the recipe");
  }
}

function main(): void {
  checkRecipe(RECIPE);
  const entryPath = writeRecipeEntry(RECIPE);
  verifyWrittenEntry(entryPath, RECIPE);
}

main();
