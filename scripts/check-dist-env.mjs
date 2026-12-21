#!/usr/bin/env node
// Fails if a published package's built dist/ contains inlined environment values:
// any VITE_* name, or an `import.meta.env` object that Vite replaced with a literal (it carries BASE_URL).
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const PACKAGES_DIR = "packages";
const PATTERNS = [
  { name: "VITE_* variable", regex: /VITE_[A-Za-z0-9_]+/ },
  { name: "inlined import.meta.env object", regex: /["']?BASE_URL["']?\s*:/ },
];

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield path;
  }
}

const failures = [];
for (const pkg of readdirSync(PACKAGES_DIR)) {
  const pkgJsonPath = join(PACKAGES_DIR, pkg, "package.json");
  if (!existsSync(pkgJsonPath)) continue;
  if (JSON.parse(readFileSync(pkgJsonPath, "utf8")).private) continue;
  const distDir = join(PACKAGES_DIR, pkg, "dist");
  if (!existsSync(distDir)) continue;

  for (const file of walk(distDir)) {
    const text = readFileSync(file, "utf8");
    for (const { name, regex } of PATTERNS) {
      const match = text.match(regex);
      // Print only the matched name, never a value.
      if (match) failures.push(`${file}: ${name} (${match[0]})`);
    }
  }
}

if (failures.length > 0) {
  console.error("Built output contains inlined environment values:");
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log("No inlined environment values in published packages' dist/.");
