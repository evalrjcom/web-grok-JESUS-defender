import { copyFileSync, existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const candidates = ["dist/client", "dist", ".output/public", ".vercel/output/static"];
const dir = candidates.find((candidate) => existsSync(join(candidate, "index.html")));

if (!dir) {
  console.error("GitHub Pages build did not write index.html");
  process.exit(1);
}

copyFileSync(join(dir, "index.html"), join(dir, "404.html"));
writeFileSync(join(dir, ".nojekyll"), "");
writeFileSync(".pages-dir", `${dir}\n`);
console.log(`GitHub Pages output: ${dir}`);
