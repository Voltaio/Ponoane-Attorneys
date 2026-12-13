// Runs after `next build` (see package.json). The static export has no image
// server, so lib/image-loader.ts points every <Image> at a pre-sized WebP
// copy under /_img/. This script finds every such address in the exported
// pages and makes each copy from the original in public/, at the width and
// quality the page asked for (never wider than the original). The originals
// are left exactly as they are.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import sharp from "sharp";

const root = new URL("..", import.meta.url).pathname;
const out = join(root, "out");
const publicDir = join(root, "public");
const imgDir = join(out, "_img");
const ADDRESS = /\/_img\/([a-z0-9-]+?)-(\d+)w-q(\d+)\.webp/gi;

if (!existsSync(out)) {
  console.error("No out/ folder. Run `next build` first.");
  process.exit(1);
}

// Original files by the name the loader gives them (path without extension, non-alphanumerics as "-").
const originals = new Map();
const walk = (dir, visit) => {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, visit);
    else visit(full);
  }
};
walk(publicDir, (file) => {
  if (!/\.(jpe?g|png|webp|avif)$/i.test(file)) return;
  const name = relative(publicDir, file).replace(/\.[a-z0-9]+$/i, "").replace(/[^a-z0-9]+/gi, "-");
  originals.set(name.toLowerCase(), file);
});

const wanted = new Map();
walk(out, (file) => {
  if (!/\.(html|txt|js)$/.test(file)) return;
  for (const [, name, width, quality] of readFileSync(file, "utf8").matchAll(ADDRESS)) {
    wanted.set(`${name}-${width}w-q${quality}`, { name, width: Number(width), quality: Number(quality) });
  }
});

mkdirSync(imgDir, { recursive: true });
let made = 0;
let bytesOut = 0;
const missing = [];
for (const [key, { name, width, quality }] of wanted) {
  const source = originals.get(name.toLowerCase());
  if (!source) {
    missing.push(key);
    continue;
  }
  const target = join(imgDir, `${key}.webp`);
  const info = await sharp(source)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6, smartSubsample: true })
    .toFile(target);
  made += 1;
  bytesOut += info.size;
}

if (missing.length > 0) {
  console.error(`No original found for: ${missing.join(", ")}`);
  process.exit(1);
}
const mb = (n) => (n / 1048576).toFixed(1);
console.log(`Images: ${made} sized copies from ${new Set([...wanted.values()].map((w) => w.name)).size} originals (${mb(bytesOut)} MB in all).`);
