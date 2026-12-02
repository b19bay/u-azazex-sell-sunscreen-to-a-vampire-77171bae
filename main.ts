// u-azazex-sell-sunscreen-to-a-vampire-77171bae
// Writes the sunscreen pitch, one line, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `SPF 100, dermatologist approved, and the only thing between a vampire and a very public, very crispy Tuesday. One bottle, and the sun becomes a rumor.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!ENTRY.trim()) throw new Error("entry text must not be empty");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
