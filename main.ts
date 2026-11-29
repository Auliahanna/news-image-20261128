import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
const destination = join(outputDir, "entry.png");
const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

if (!existsSync(source)) {
  console.error(`entry.png is missing next to main.ts: ${source}`);
  process.exit(1);
}

const header = readFileSync(source).subarray(0, pngSignature.length);
if (!header.equals(pngSignature)) {
  console.error(`entry.png does not start with a PNG signature: ${source}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);
console.log(`Wrote ${destination}`);
