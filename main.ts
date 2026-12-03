import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ONE POUND, ONE PERFECT BANANA CAKE. 1 lb (454 g) each: flour, butter, sugar, eggs (9), very ripe bananas (4, skins black). Oven 170°C/325°F; butter a 23 cm tin, line the base. Cream butter and sugar 3 minutes until pale. Beat in eggs one at a time, then mash in bananas and 1 tsp vanilla. Fold in flour, 1 tsp baking powder, salt — stop at the last streak. Bake 55–60 min until a skewer shows moist crumbs, not wet batter. Cool 10 min in the tin, then on a rack. Buttery, damp crumb; the top crackles with caramelised sugar; the banana tastes deep, almost toffee-like. VARIATIONS: (1) Chocolate swirl — 100 g dark chips folded into half the batter. (2) Walnut crunch — 60 g chopped walnuts and honey on top before baking. TIPS: (1) Bananas black all over — starch turned to sugar, so the crumb stays moist. (2) Never over-mix once the flour is in — it toughens the crumb and flattens the rise. (3) Test at 55 min — it keeps baking in the tin; pull at moist crumbs to keep the banana loud.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${ENTRY.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);
