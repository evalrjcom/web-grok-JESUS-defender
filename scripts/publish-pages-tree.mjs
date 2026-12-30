import { cpSync, existsSync, rmSync } from "node:fs";
import { join } from "node:path";

// GitHub Pages for this repo is the legacy publisher on main `/`.
// The Actions token cannot switch that source, so the built shell has to
// live on the branch Pages already serves.
const root = process.cwd();
if (!existsSync(join(root, "package.json")) || !existsSync(join(root, "src"))) {
  console.error("Refusing to publish: this is not the app directory.");
  process.exit(1);
}

const from = process.argv[2] || "dist/client";
const index = join(from, "index.html");
const assets = join(from, "assets");
if (!existsSync(index) || !existsSync(assets)) {
  // Deleting assets/ before this check used to wipe the live site when the build had failed.
  console.error(`Refusing to publish: ${from} is missing index.html or assets/.`);
  process.exit(1);
}

rmSync(join(root, "assets"), { recursive: true, force: true });
cpSync(assets, join(root, "assets"), { recursive: true });
const grok = join(from, "__grok");
if (existsSync(grok)) {
  rmSync(join(root, "__grok"), { recursive: true, force: true });
  cpSync(grok, join(root, "__grok"), { recursive: true });
}
for (const file of ["index.html", "404.html", ".nojekyll", "favicon.svg", "og.jpg"]) {
  const source = join(from, file);
  if (existsSync(source)) cpSync(source, join(root, file));
}
console.log("Published the static site onto the repository root.");
