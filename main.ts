// Late Again: The One-Line Excuse-Off
// Writes one sentence — the funniest single excuse for arriving late —
// to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
// Node stdlib only, no dependencies.
//
// v2 (revised): the ending escalates instead of fizzling — the goose
// doesn't "give up", it drops the shoe in a pond. The laugh lands on
// the last word, and the colon tightens the pacing.
import * as fs from "node:fs";
import * as path from "node:path";

const EXCUSE =
  "Sorry I'm late: a goose stole my left shoe at 7:42 and I chased it through three gardens before it dropped it in a pond.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, EXCUSE, "utf8");
