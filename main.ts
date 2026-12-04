// Fridge Raid Breakfast entry 3 — "The 8am Carbonara Toast".
// Writes the recipe text to /output/entry.txt (or $OUTPUT_PATH when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `The 8am Carbonara Toast — 10 minutes, one pan, ~31g protein, about $1.70.

You need: 2 slices bread, 2 eggs, 30g grated hard cheese (cheddar or parmesan), 80g frozen peas, 1 tbsp Greek yogurt, butter, lots of black pepper, salt.

1. Fry the bread in butter in one pan until golden and crisp on both sides; keep warm.
2. Tip the peas into a mug, cover with boiling kettle water, leave 1 minute, drain.
3. In a bowl whisk the eggs, the cheese, the yogurt and a big pinch of black pepper into a thick sauce.
4. Tear the toast into the pan with the hot peas, take the pan off the heat while it is still hot, pour the sauce over and toss for 30 seconds — the leftover heat turns it silky and makes it cling, without scrambling the egg.
5. Eat at once, extra pepper on top.

Crisp toast, salty-sweet peas and a glossy yolk sauce — carbonara's best trick, no pasta, no pan to scrub.`;

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, RECIPE + "\n", "utf8");
console.log(`wrote ${RECIPE.length} chars to ${out}`);
