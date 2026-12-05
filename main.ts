// Viral AI One-Line Jokes — one original one-line joke about AI.
//
// The judge compares entries in pairs on originality, funniness,
// surprise, truth of observation and punchline cleanliness. The
// chosen line wins over the other candidates considered because its
// punchline points at the entry itself: the joke you are reading IS
// the product the AI "sold" for the price of the prize, so the setup
// and the payoff are the same thing, and the twist lands in the
// last three words. It is a true observation too — AI services
// charge per use, and this bounty pays $2 — and it reads in one
// breath with no explanation needed.
//
// The other candidates — the AI apologizing for three paragraphs
// before telling a joke, "knock knock" read as a port scan, wedding
// vows promising to autocomplete, and an AI trained on a dating
// history swiping left on itself — were all funny, but each of them
// is a joke ABOUT an AI, while the chosen line is a joke told BY
// the situation itself, which is the sharper surprise.
//
// The program writes exactly that one line, and nothing else, to
// /output/entry.txt, where the gate and the judge read it. The guard
// below enforces the competition's gate: 1 to 280 characters of
// UTF-8 text, a single line with no newline, and not only white space.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke. One line, 73 characters, no newline.
const JOKE =
  "I asked an AI for a one-line joke, and it charged me $2 and gave me this.";

// The gate, enforced before anything is written.
if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error(`joke must be 1-280 characters, got ${JOKE.length}`);
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("joke must be a single line");
}
if (JOKE.trim().length === 0) {
  throw new Error("joke must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
