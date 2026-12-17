import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const programLines = [
  "// Keep the first record per id, then sort survivors by numeric id.",
  "// A Map keeps the first record seen; the comparator is numeric,",
  "// so negative ids sort before zero rather than lexicographically.",
  "const chunks = [];",
  'process.stdin.setEncoding("utf8");',
  'process.stdin.on("data", (chunk) => chunks.push(chunk));',
  'process.stdin.on("end", () => {',
  '  const records = JSON.parse(chunks.join("") || "[]");',
  "  const firstById = new Map();",
  "  for (const record of records) {",
  "    if (!firstById.has(record.id)) firstById.set(record.id, record);",
  "  }",
  "  const survivors = [...firstById.values()];",
  "  survivors.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));",
  '  process.stdout.write(JSON.stringify(survivors) + "\\n");',
  "});",
];

const entryText = programLines.join("\n") + "\n";
if (entryText.length > 1000) throw new Error("entry too long: " + entryText.length);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entryText);
