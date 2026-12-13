// Builds the production package for cPanel Node.js hosting:
//   npm run package:release -- --site-url=https://example.co.za [--indexable]
//
// Writes release/ponoane-site.zip: Next's standalone server (server.js and the
// few modules it needs), its static assets and public/. Upload and extract it
// in the Node.js application folder, set the startup file to server.js and
// restart. The host never installs packages or builds.
//
// The live address and the indexing switch are read when the pages are
// prerendered, so they are fixed here, at build time. Secrets (the Resend key)
// are NOT: they are set in cPanel's environment variables and never packaged.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=").slice(1).join("=");

const siteUrl = arg("site-url")?.replace(/\/$/, "");
if (!siteUrl || !/^https:\/\/[a-z0-9.-]+$/i.test(siteUrl)) {
  console.error("Give the live address: --site-url=https://the-domain (https, no path).");
  process.exit(1);
}
const indexable = process.argv.includes("--indexable");

const env = { ...process.env, NEXT_PUBLIC_SITE_URL: siteUrl, SITE_INDEXABLE: indexable ? "true" : "false" };
const build = spawnSync("npx", ["next", "build"], { cwd: root, env, stdio: "inherit" });
if (build.status !== 0) process.exit(build.status ?? 1);

const standalone = join(root, ".next", "standalone");
if (!existsSync(join(standalone, "server.js"))) {
  console.error('No standalone server was built. Is output: "standalone" set in next.config.ts?');
  process.exit(1);
}
cpSync(join(root, ".next", "static"), join(standalone, ".next", "static"), { recursive: true });
cpSync(join(root, "public"), join(standalone, "public"), { recursive: true });

const releaseDir = join(root, "release");
const zipPath = join(releaseDir, "ponoane-site.zip");
mkdirSync(releaseDir, { recursive: true });
rmSync(zipPath, { force: true });
const zip = spawnSync("zip", ["-qr", zipPath, "."], { cwd: standalone, stdio: "inherit" });
if (zip.status !== 0) process.exit(zip.status ?? 1);

console.log(`\nPackage: ${zipPath}\nAddress: ${siteUrl}\nIndexable: ${indexable}`);
