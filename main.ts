// A tiny sleepy owl barista, one eye half-shut, pouring steamed milk into a
// big mug to reveal a hilariously crooked heart. Apron, Zzz and all.
// The artwork (entry.png, 1024x1024) was drawn programmatically for this
// bounty; this program copies it to the judged output path.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

mkdirSync("/output", { recursive: true });
copyFileSync(join(here, "entry.png"), "/output/entry.png");
console.log("wrote /output/entry.png");
