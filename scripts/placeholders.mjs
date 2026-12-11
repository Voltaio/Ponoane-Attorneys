// Lists what the firm has still to supply or confirm, so nothing unconfirmed
// can reach launch unnoticed. Run with: npm run placeholders
//
// The pages that are switched on show none of it: they are written from what
// is known (content/awaiting.ts holds the list). A marker can only appear on
// the Insights pages, which are switched off, or if someone adds a pending()
// value to a live page. The second case is reported below as a fault.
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
      const line = (index) => text.slice(0, index).split("\n").length;
      for (const pattern of patterns) {
        for (const match of text.matchAll(pattern)) {
          const needed = (match[2] ?? match[1]).replace(/\s+/g, " ").trim();
          if (needed.startsWith("{") || needed.startsWith("$")) continue;
          found.push({ file: relative(root, path), line: line(match.index), needed });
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
console.log(`\n${found.length} items are still to be supplied or confirmed by the firm.`);

// A pending() value anywhere but the register and the Insights section would
// show on a live page as a visible marker. There must be none.
const allowed = (file) => file === "content/awaiting.ts" || file.startsWith("content/insights") || file.startsWith("app/insights");
const visible = found.filter((item) => !allowed(item.file));
if (visible.length) {
  console.error(`\nFAULT: ${visible.length} of them sit where a visitor could see a marker:`);
  for (const item of visible) console.error(`  ${item.file}:${item.line}  ${item.needed}`);
  process.exitCode = 1;
} else {
  console.log("None of them is shown on a page that is switched on.");
}

// Photographs meant to move that have no film yet (content/imagery.ts). The
// statue is left out: its scales already swing on layers cut from the still.
const register = readFileSync(join(root, "content/imagery.ts"), "utf8");
const waiting = [...register.matchAll(/\n  (\w+): \{\n([\s\S]*?)\n  \},/g)]
  .filter(([, id, body]) => id !== "statue" && body.includes('direction: "film"') && !/\n    film: /.test(body))
  .map(([, id, body]) => `${id} (${body.match(/src: "([^"]+)"/)?.[1] ?? "?"})`);
if (waiting.length) {
  console.log(`\n${waiting.length} photographs are meant to move and have no film yet:`);
  for (const item of waiting) console.log(`  ${item}`);
}
