// Donut Duel: The 1 kg High-Protein Recipe
// Program/v1 entrypoint: writes the finished recipe to entry.txt inside
// the output directory the harness provides. The harness sets
// MAKEFUN_OUTPUT_DIR; running locally falls back to /output.
// Node 22, standard library only — no dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe, kept as one block per line so the text stays exactly as
// drafted. 969 characters: inside the gate of 1–1000 characters.
const LINES = [
  "1 KG HIGH-PROTEIN DONUTS — soft, pillowy, never greasy (makes 24)",
  "DOUGH: 1000 g high-protein flour, 14 g instant yeast, 120 g sugar, 12 g salt, 4 eggs (200 g), 300 ml warm milk (38°C), 80 g soft butter.",
  "1. Whisk flour, yeast, sugar, salt. Add eggs and milk; mix, rest 15 min to relax the gluten.",
  "2. Knead in the butter 10–12 min until smooth and stretchy.",
  "3. Cover and rise 60–75 min in a warm spot until doubled.",
  "4. Roll 1.5 cm thick, cut 9 cm rings. Proof 30–40 min until puffy; a poke springs back slowly.",
  "5. Fry in oil at 175°C, 60–75 sec per side, until deep golden. Drain on a rack, not paper.",
  "GLAZES: (1) Vanilla: 150 g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip while warm. (2) Cinnamon sugar: 100 g caster sugar + 2 tsp cinnamon; toss over butter-brushed donuts.",
  "TIPS: Keep oil at 175°C and never crowd the pot — cool oil makes greasy donuts. Proof until doubled, never by the clock alone. Glaze warm; store airtight, eat same day.",
  "Per donut: ~7 g protein.",
];

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

function buildRecipe(): string {
  const text = LINES.join("\n").trim();
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (!text.trim()) {
    throw new Error("entry must not be only white space");
  }
  return text;
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const text = buildRecipe();
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const outPath = join(dir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars)`);
}

main();
