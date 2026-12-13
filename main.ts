import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor for any future data files: resolved from this module, not cwd.
const here = fileURLToPath(new URL(".", import.meta.url));
void here;

const review =
  "★★☆☆☆ He haggles my healing potion to 3 gold, then buys 400 cabbages, hauls them up a mountain, and sells them back to me at a loss. Sir, this is a pharmacy, not a soup cult.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, review + "\n", "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Permissions are best-effort; the file content is what matters.
}
