// Lists every placeholder still in the site, so nothing unconfirmed can reach
// launch unnoticed. Run with: npm run placeholders
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const dirs = ["content", "app", "components"];
const patterns = [/pending\(\s*(["'`])([\s\S]*?)\1\s*,?\s*\)/g, /<Placeholder[^>]*>([\s\S]*?)<\/Placeholder>/g];
const found = [];

const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(ts|tsx|mdx)$/.test(name) && !path.endsWith("content/types.ts")) {
      const text = readFileSync(path, "utf8");
      for (const pattern of patterns) {
        for (const match of text.matchAll(pattern)) {
          const needed = (match[2] ?? match[1]).replace(/\s+/g, " ").trim();
          if (needed.startsWith("{")) continue;
          const line = text.slice(0, match.index).split("\n").length;
          found.push({ file: relative(root, path), line, needed });
        }
      }
    }
  }
};
dirs.forEach((d) => walk(join(root, d)));

let current = "";
for (const item of found) {
  if (item.file !== current) {
    current = item.file;
    console.log(`\n${current}`);
  }
  console.log(`  ${String(item.line).padStart(4)}  ${item.needed}`);
}
console.log(`\n${found.length} placeholders remain.`);
