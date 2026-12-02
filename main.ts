import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I watered it once and it acted like I had saved its life. I forgot once and it filed for divorce.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== line) {
  throw new Error("read-back validation failed: entry.txt does not match the line");
}
console.log(`wrote entry.txt (${line.length} characters, read-back verified)`);
