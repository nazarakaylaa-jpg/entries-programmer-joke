// The One-Liner Room: Funniest Programmer Joke
// Writes one original programmer one-liner (1-140 chars) to /output/entry.txt.
// The joke is built from literal parts so every word is chosen deliberately:
// a relatable setup (asking an AI to fix a bug), then the turn lands on the
// last few words — two bugs, plus a confident explanation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

// Setup: a programmer hands a bug to an AI assistant.
// Punchline: the fix doubles the bugs and arrives with total confidence.
const SETUP = "I asked the AI to fix my bug;";
const PUNCHLINE = "now I have two bugs and a confident explanation.";

const JOKE = `${SETUP} ${PUNCHLINE}`;

function main(): void {
  if (JOKE.length < 1 || JOKE.length > MAX_CHARS) {
    throw new Error(`joke must be 1-${MAX_CHARS} characters, got ${JOKE.length}`);
  }
  if (JOKE.includes("\n") || JOKE.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (JOKE.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, JOKE, "utf8");
  console.log(`wrote ${JOKE.length} characters to ${outPath}`);
}

main();
