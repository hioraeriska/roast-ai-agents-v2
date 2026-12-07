import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = join(outDir, "entry.txt");
const entry = "METR found 16 devs using AI were 19% slower yet swore they were 20% faster, proof that velocity is now just a vibe.";
const text = entry;
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, text);
