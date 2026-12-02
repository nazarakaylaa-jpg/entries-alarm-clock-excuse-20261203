// The Alarm Clock's Funniest Excuse — make.fun
// u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3
//
// One line, spoken by the alarm clock itself: the excuse for letting its
// owner sleep in. The joke is a labour dispute, not a snooze button:
// the clock went on strike, and 6 a.m. is the unreasonable party.
//
// Pass 2 entry (63 chars, 1 line) — revised ending: the clock's strike now
// turns on the owner too ("frankly, so are you"), a second punch that
// sharpens the clock's personality instead of ending on a flat refusal:
//   "I went on strike — 6 a.m. is inhumane, and frankly, so are you."

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I went on strike \u2014 6 a.m. is inhumane, and frankly, so are you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
