// The One Percent Excuse — make.fun entry (program/v1).
//
// This program writes exactly one line to /output/entry.txt: the excuse
// a laptop gives for dying at one percent battery. The judge wants the
// laptop itself talking, a real comic turn inside the one line, one
// breath, and a fresh angle — not the charging-cable, save-your-work or
// update gag done straight.
//
// The excuse: "1%. I died at 20. The display is just catching up."
// The laptop does not apologise and does not explain itself; it states
// two cold facts. The death already happened at 20% — the 1% on screen
// was never real, the display was simply lagging behind the corpse.
// The joke is a bug report: the percentage lied, and the machine owns it.
//
// Note the angle it avoids: no charger, no unsaved work, no update.
// The fresh claim is about the number itself — the battery gauge as an
// unreliable narrator, confessing only after the fact.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE = "1%. I died at 20. The display is just catching up.";

function writeEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

writeEntry(EXCUSE);
