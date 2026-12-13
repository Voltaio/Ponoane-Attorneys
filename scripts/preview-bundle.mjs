// Builds a static review copy of the site that runs from any folder, with no
// server: `npm run preview:bundle` writes it to preview-out/.
//
// It is for looking at the built pages before a host is chosen. It is not a
// deployment: the enquiry form validates but sends nothing (see
// lib/enquiry/preview-action.ts), images are served as they are, and there are
// no response headers. The real build (`npm run build`) is untouched by it,
// but both builds share Next's working folder, so run `npm run build` again
// before `npm start`.
//
// How it works. Next cannot emit relative URLs, so next.config.ts builds the
// export under a placeholder base path. This script then:
//   1. gives every page a first script that works out where the copy is being
//      served from, stores that path for the router, and sets <base> to it;
//   2. turns every asset URL into one relative to that base;
//   3. points the router's base path at the stored path;
//   4. renames Next's `_next` folder and its `__next.*.txt` route files, and
//      the references to them, because some page hosts keep names that start
//      with an underscore for themselves.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const exported = join(root, ".next-preview");
const out = join(root, "preview-out");
const TOKEN = "/__preview_root__";
// Folders in public/ that pages refer to by an absolute path.
const PUBLIC_DIRS = ["media", "brand"];
// Not needed in a review copy.
const SKIP = new Set(["robots.txt", "sitemap.xml", "404.html", "404", "_not-found"]);
// Next's own names, and what they become here (see step 4 above).
const NEXT_DIR = "_next";
const ASSET_DIR = "site-assets";
const ROUTE_FILE = "__next";
const ROUTE_FILE_AS = "route";
// Written into Next's build folder for the Pages Router; nothing here loads them.
const UNUSED = /^_(build|ssg|clientMiddleware)Manifest\.js$/;

if (!process.argv.includes("--no-build")) {
  rmSync(exported, { recursive: true, force: true });
  const build = spawnSync("npx", ["next", "build"], { cwd: root, stdio: "inherit", env: { ...process.env, PREVIEW_BUNDLE: "1", SITE_INDEXABLE: "false" } });
  if (build.status !== 0) process.exit(build.status ?? 1);
}
if (!existsSync(join(exported, "index.html"))) {
  console.error("No export found in .next-preview. Run without --no-build.");
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const all = (text, from, to) => text.split(from).join(to);

/** Where a file of the export goes in the copy. */
const placed = (rel) =>
  rel
    .split(sep)
    .map((part, i, parts) => {
      if (i === 0 && part === NEXT_DIR) return ASSET_DIR;
      if (i === parts.length - 1 && part.startsWith(`${ROUTE_FILE}.`)) return ROUTE_FILE_AS + part.slice(ROUTE_FILE.length);
      return part;
    })
    .join(sep);

/** References to Next's folder, in any kind of file. */
const renamedDir = (text) => all(text, `${NEXT_DIR}/`, `${ASSET_DIR}/`);

/** Asset and page URLs in markup and in React's payload: make them relative to <base>. */
const relativeUrls = (text) => {
  let t = text;
  // The home link is the base itself.
  t = all(t, `"${TOKEN}/"`, '"./"');
  t = all(t, `\\"${TOKEN}/\\"`, '\\"./\\"');
  t = all(t, `${TOKEN}/`, "");
  for (const dir of PUBLIC_DIRS) {
    t = all(t, `"/${dir}/`, `"${dir}/`);
    t = all(t, `\\"/${dir}/`, `\\"${dir}/`);
  }
  return renamedDir(t);
};

// The first script of every page. It finds the folder the copy is served
// from, stores it for the router and sets <base> to it. Because <base> would
// send a same-page link such as "#content" to the home page, it also keeps
// those links on the page they are on.
const bootScript = (depth) => {
  const up = JSON.stringify(depth === 0 ? "./" : "../".repeat(depth));
  return (
    "<script>(function(){" +
    `var r=new URL(${up},location.href).pathname.replace(/\\/$/,"");self.__PREVIEW_ROOT__=r;` +
    'var b=document.createElement("base");b.href=r+"/";document.head.prepend(b);' +
    'document.addEventListener("click",function(e){' +
    "if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;" +
    'var a=e.target&&e.target.closest&&e.target.closest("a[href]");var h=a&&a.getAttribute("href");' +
    'if(!h||h.charAt(0)!=="#"||h.length<2)return;e.preventDefault();' +
    "if(location.hash===h){var t=document.getElementById(decodeURIComponent(h.slice(1)));if(t){t.scrollIntoView();if(t.focus)t.focus({preventScroll:true})}}" +
    "else location.hash=h},true)" +
    "})()</script>"
  );
};

const searchMeta =
  '<meta name="claude:search" content="A private review copy of the Ponoane Attorneys, Notaries and Conveyancers website. It shows every page of the site as built, on a deep navy and ivory design with a scroll-led opening on the homepage. The enquiry form checks entries but sends nothing."/>';

let counts = { html: 0, js: 0, css: 0, txt: 0, copied: 0 };
const leftovers = [];

const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const from = join(dir, name);
    const rel = relative(exported, from);
    if (SKIP.has(rel.split(sep)[0])) continue;
    if (statSync(from).isDirectory()) {
      walk(from);
      continue;
    }
    if (UNUSED.test(name)) continue;
    const to = join(out, placed(rel));
    mkdirSync(dirname(to), { recursive: true });
    const depth = rel.split(sep).length - 1;

    if (name.endsWith(".html")) {
      let t = relativeUrls(readFileSync(from, "utf8"));
      const head = t.indexOf("<head>");
      if (head < 0) throw new Error(`No <head> in ${rel}`);
      t = t.slice(0, head + 6) + bootScript(depth) + t.slice(head + 6);
      if (rel === "index.html") t = t.replace("</title>", `</title>${searchMeta}`);
      writeFileSync(to, t);
      counts.html++;
      if (t.includes(TOKEN)) leftovers.push(rel);
    } else if (name.endsWith(".txt")) {
      const t = relativeUrls(readFileSync(from, "utf8"));
      writeFileSync(to, t);
      counts.txt++;
      if (t.includes(TOKEN)) leftovers.push(rel);
    } else if (name.endsWith(".js")) {
      let t = readFileSync(from, "utf8");
      // Chunks load relative to <base>; the router's base path is the stored path.
      t = all(t, `"${TOKEN}/_next/"`, '"_next/"');
      t = all(t, `"${TOKEN}/_next/image/"`, '"_next/image/"');
      t = all(t, `"${TOKEN}"`, "self.__PREVIEW_ROOT__");
      for (const dir of PUBLIC_DIRS) t = all(t, `"/${dir}/`, `"${dir}/`);
      t = renamedDir(t);
      // The router works out the name of each route file with this template.
      t = all(t, "`" + ROUTE_FILE + "${", "`" + ROUTE_FILE_AS + "${");
      writeFileSync(to, t);
      counts.js++;
      if (t.includes(TOKEN)) leftovers.push(rel);
    } else if (name.endsWith(".css")) {
      let t = readFileSync(from, "utf8");
      // A stylesheet's URLs are relative to the stylesheet, not to <base>.
      const up = "../".repeat(depth);
      for (const dir of PUBLIC_DIRS) {
        t = all(t, `url(/${dir}/`, `url(${up}${dir}/`);
        t = all(t, `url("/${dir}/`, `url("${up}${dir}/`);
      }
      t = renamedDir(all(t, `${TOKEN}/`, up));
      writeFileSync(to, t);
      counts.css++;
      if (t.includes(TOKEN)) leftovers.push(rel);
    } else {
      cpSync(from, to);
      counts.copied++;
    }
  }
};
walk(exported);

const underscored = [];
const check = (dir) => {
  for (const name of readdirSync(dir)) {
    const at = join(dir, name);
    if (name.startsWith("_")) underscored.push(relative(out, at));
    if (statSync(at).isDirectory()) check(at);
  }
};
check(out);

const total = Object.values(counts).reduce((a, b) => a + b, 0);
console.log(`\npreview-out/: ${total} files (${counts.html} pages, ${counts.js} scripts, ${counts.css} stylesheets, ${counts.txt} payloads, ${counts.copied} assets).`);
if (leftovers.length) {
  console.error(`The placeholder base path is still present in: ${leftovers.join(", ")}`);
  process.exit(1);
}
if (underscored.length) {
  console.error(`Names that still start with an underscore: ${underscored.join(", ")}`);
  process.exit(1);
}
console.log("Open it from any static file server, or publish the folder as it is.");
