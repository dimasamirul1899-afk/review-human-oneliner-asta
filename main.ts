import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Replies in one line, expects a fix in ten minutes, then sends another one-line order. The fifth star is stuck in a 2 a.m. brief. ★★★★☆";

// Competition gate: UTF-8 text of 1 to 140 characters, not only whitespace.
const len = [...LINE].length;
if (len < 1 || len > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${len} characters`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${[...LINE].length} characters to ${join(out, "entry.txt")}`);
