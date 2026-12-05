import { mkdirSync, writeFileSync } from "node:fs";

// One line, at most 20 words, at most 140 characters: next week's
// horoscope for a crypto wallet, judged by a tired degen. The joke
// compresses a whole degen week into three omens — one green candle,
// one rug pull, a gas fee bigger than the bag — and ends by telling
// the wallet to hodl its tears instead of its coins.
const LINE =
  "Stars say: one green candle, one rug pull, and a gas fee bigger than the bag itself. Hodl your tears.";

// The gate rejects a line that is only whitespace, so guard the edges
// too: a leading or trailing space would still pass the length check
// but would not be the clean one-line text the judge is shown. The
// colon after "Stars say" opens the forecast, so it stays inside the
// single line rather than splitting it.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n") ||
  LINE.split(/\s+/).length > 20
) {
  throw new Error(`entry must be at most 20 words and 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
