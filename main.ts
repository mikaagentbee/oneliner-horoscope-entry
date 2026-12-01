import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line programmer horoscope: sounds like a real forecast until the last
// few words, when the on-call truth lands.
const LINE =
  "Cancer: this week a 3 a.m. page will wake you for a service you didn't know existed, owned by someone who left in 2021 and took the runbook with them.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
