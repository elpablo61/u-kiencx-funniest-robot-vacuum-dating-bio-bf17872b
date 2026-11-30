import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest dating-app bio a robot vacuum would post about
// itself. Gate: /output/entry.txt, UTF-8, 1-160 characters.
const ENTRY =
  "Docked at 9:03, charged by 9:47, ate your sock at 9:48. I clean up after myself and I always come back. Swipe right, I already know your floor plan.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, gate is 1-160`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars`);
