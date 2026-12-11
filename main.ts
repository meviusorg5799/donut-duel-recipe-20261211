// Donut Duel entry: writes one complete, cookable yeast donut recipe to /output/entry.txt.
// Node 22 stdlib only. Deterministic, offline. Paths resolve relative to this script.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry = [
  "Brown-Butter Glazed Ring Donuts (makes 8)",
  "",
  "Dough: 320 g plain flour, 7 g instant yeast, 50 g caster sugar, 1 tsp fine salt, 120 ml warm milk (40°C), 1 large egg, 40 g soft unsalted butter.",
  "Glaze: 30 g butter, 120 g icing sugar, 2 tbsp milk, 1 tsp vanilla extract, pinch of salt.",
  "",
  "1. Whisk flour, yeast, sugar and salt. Add milk and egg; knead 8 minutes until smooth. Knead in butter, 2 minutes more.",
  "2. Cover and rise 60-90 minutes until doubled in size.",
  "3. Roll to 1.5 cm thick. Cut 8 rings (8 cm cutter, 3 cm hole). Rest 30 minutes until puffy.",
  "4. Heat oil to 175-180°C. Fry 2 at a time, 60-90 seconds per side, until deep golden. Drain on paper towels.",
  "5. Melt the butter 2 minutes until nutty brown; whisk with icing sugar, milk, vanilla and salt until smooth. Dip warm donuts, glaze-side up; set 10 minutes. Eat within 2 hours.",
  "",
].join("\n");

const dir = dirname(fileURLToPath(import.meta.url));
const outDir = join(dir, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
