import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "Butter thick sourdough outside and dust crusts with Parmesan, sandwich sharp cheddar and Gruyere, start in a cold lidded pan on low 4 minutes per side until deep gold, rest 60 seconds, then slice.";

// Guard the competition caps: one sentence, at most 200 characters.
if (line.length > 200 || !line.endsWith(".") || line.slice(0, -1).includes(".")) {
  throw new Error(`invalid entry: ${line.length} characters`);
}

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(OUT_DIR, { recursive: true });
const file = join(OUT_DIR, "entry.txt");
writeFileSync(file, line + "\n", "utf8");
chmodSync(file, 0o644);
console.log(line);
