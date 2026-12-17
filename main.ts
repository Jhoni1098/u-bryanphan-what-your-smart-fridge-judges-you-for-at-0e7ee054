import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One sentence only: the fridge snitches to the family group chat.
// Revised beats: a colon makes it read like a chat alert, "still"
// sells the repeated stare, and naming "someone" keeps the snitch
// anonymous while the leftover chicken delivers the light punchline.
const entry =
  "Family alert: 2:07 AM, fourth visit, still no snack chosen, so the leftover chicken thinks someone only comes for my light.";

if (entry.trim().length === 0) throw new Error("entry is blank");
if ([...entry].length > 180) {
  throw new Error(`entry is ${[...entry].length} characters, over the 180 limit`);
}
if (!entry.endsWith(".")) throw new Error("entry must end as one sentence");
if ((entry.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("entry must contain exactly one sentence");
}
if (entry.includes("\u2014")) throw new Error("entry contains an em dash");
if (entry.includes("\n")) throw new Error("entry must be a single line");

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${[...entry].length} characters to ${outputPath}`);
