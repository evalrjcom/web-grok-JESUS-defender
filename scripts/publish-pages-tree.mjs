import { cpSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";

// GitHub Pages for this repo is the legacy publisher on main `/`.
// The Actions token cannot switch that source, so the built shell has to
// live on the branch Pages already serves.
const from = process.argv[2] || "dist/client";
if (!existsSync(join(from, "index.html"))) {
  console.error(`No ${from}/index.html. Run npm run build:pages first.`);
  process.exit(1);
}

rmSync("assets", { recursive: true, force: true });
rmSync("__grok", { recursive: true, force: true });
cpSync(join(from, "assets"), "assets", { recursive: true });
if (existsSync(join(from, "__grok"))) {
  cpSync(join(from, "__grok"), "__grok", { recursive: true });
}
for (const file of ["index.html", "404.html", ".nojekyll", "favicon.svg", "og.jpg"]) {
  const source = join(from, file);
  if (existsSync(source)) cpSync(source, file);
}
console.log("Published the static site onto the repository root.");
