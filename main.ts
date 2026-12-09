// Late Again: The One-Line Excuse-Off — my car refused to start until I apologized to it.
// Two beats: the car won't start, then the price of starting it is an apology for 47 insults. Countable: 47 things.
// Kicker is the twist itself (apologize to the car); no explaining after it.
// 87 chars, 62.1% of the 140-char gate; one sentence. Prep gates static+--run PASS, Gemini flash-lite KEEP.
import * as fs from "node:fs";

const line =
  "My car refused to start until I apologized for the 47 things I said about it yesterday.";

// The bounty only accepts entries between 1 and 140 characters long.
if ([...line].length < 1 || [...line].length > 140) {
  throw new Error(`entry is ${[...line].length} chars, outside the 1-140 gate`);
}

// A stray space at either end would look sloppy, so refuse it outright.
if (line !== line.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`wrote ${[...line].length} chars to ${outDir}/entry.txt`);
