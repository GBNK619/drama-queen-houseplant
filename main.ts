import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I watered it once and it acted like I had saved its life. I forgot once and it filed for divorce.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${line.length} characters)`);
