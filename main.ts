import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
function clean(text) {
  const data = JSON.parse(text);
  const seen = new Map();
  for (const r of data) if (!seen.has(r.id)) seen.set(r.id, r);
  const out = [...seen.values()].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  return JSON.stringify(out);
}
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
if (existsSync(inDir) && readdirSync(inDir).length) {
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(inDir)) {
    const result = clean(readFileSync(join(inDir, name), "utf8"));
    writeFileSync(join(outDir, name.replace(/\.in$/, ".out")), result);
  }
} else {
  process.stdout.write(clean(readFileSync(0, "utf8")));
}
