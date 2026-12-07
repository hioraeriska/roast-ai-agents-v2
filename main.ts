import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "METR found 16 devs using AI were 19% slower yet swore they were 20% faster, proof that velocity is now just a vibe.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
