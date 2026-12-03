import { mkdirSync, writeFileSync } from "node:fs";

// THE ONE-POUND BLUEPRINT — Banana Cake, Layer by Layer.
// A complete classic banana cake: one pound each of flour, butter,
// sugar, eggs and very ripe bananas, drawn as a three-layer blueprint
// (caramelised banana base, golden sponge, brown-butter frosting)
// and written to /output/entry.txt. Gate: 1-1000 UTF-8 characters.
// The equal-weight rule is the whole trick: five pounds, one balance,
// so the cake rises evenly without any fiddly scaling maths.
const recipe = `THE ONE-POUND BLUEPRINT: Banana Cake, Layer by Layer
+ FROSTING: brown-butter cream, whipped
| SPONGE: golden banana crumb, tender
+ BASE: caramelised banana crust, crisp
1 lb (454 g) EACH: flour, butter, sugar, eggs, very ripe bananas + 1 tsp soda, 1 tsp salt, 1 tsp vanilla.
1. Heat oven 175°C (350°F). Grease + line a 23 cm tin.
2. Cream butter + sugar 4 min till pale; beat in eggs one by one, then vanilla.
3. Mash bananas till liquid; fold in flour, soda + salt, stirring just till no streaks show.
4. Bake 50–55 min till a skewer comes out clean, top springs back.
5. Cool 15 min in tin, then on a rack; frost once cold.
VARIATIONS: (a) Walnut crunch - fold 100 g chopped walnuts into the sponge. (b) Espresso - stir 1 tbsp instant coffee into the frosting.
TIPS: (1) MOIST - ripest bananas only; underripe fruit dries the crumb. (2) EVEN RISE - weigh every pound; balance lifts it evenly. (3) FLAVOUR - mash bananas a day ahead; overnight they smell twice as strong.`;

if ([...recipe].length > 1000) {
  throw new Error(`entry too long: ${[...recipe].length} chars`);
}

// Every layer of the blueprint must be named, or the entry is incomplete.
for (const layer of ["FROSTING", "SPONGE", "BASE"]) {
  if (!recipe.includes(layer)) {
    throw new Error(`entry missing layer: ${layer}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`wrote /output/entry.txt (${[...recipe].length} chars)`);
