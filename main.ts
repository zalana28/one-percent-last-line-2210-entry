// One Percent, One Last Line
//
// Reasoning — three candidate directions considered:
//
// 1. The inventory of neglect: the phone lists the mundane burdens it has
//    silently carried (unread tabs, hoarded screenshots, a flashlight left
//    burning for days), then turns the accusation around on its owner.
//    Specific, visual, and the grievance feels earned rather than generic.
//
// 2. The group-chat obituary: "died as I lived: at 1%, on silent..." —
//    clean structure, but "died as I lived" is a well-worn frame and the
//    phone ends up reporting on itself instead of speaking to its owner.
//
// 3. The charger romance: a farewell to the charger. Rejected early —
//    it is the obvious first joke everyone reaches for, so it reads as
//    a greeting card rather than a last breath with comic timing.
//
// Why direction 1 won: the laugh is in the reversal. The list builds
// sympathy for the phone, then "and I'm the dramatic one?" flips who
// the unreasonable party is, and a flat "Goodbye." lands like a screen
// going dark mid-argument. It sounds like a phone that has kept receipts.
//
// Edit passes:
// - Pass 1 cut the framing ("Before I go...") so the line opens already
//   mid-grievance, the way a dimming screen would.
// - Pass 2 swapped vague clutter ("so many photos") for exact numbers
//   (47 tabs, 3,482 screenshots) — specificity is what makes it feel
//   like this phone, this owner, this exact Tuesday flashlight.
// - Pass 3 trimmed the ending to a single word. Anything after the
//   question explained the joke; "Goodbye." just switches off.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "47 tabs you'll never read, 3,482 screenshots, flashlight on since Tuesday — and I'm the dramatic one? Goodbye.";

const MAX_LENGTH = 159; // brief says under 160 characters; stay safely inside

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("Line must not be empty.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no line breaks.");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `Line is ${line.length} characters; the limit is ${MAX_LENGTH}.`,
    );
  }
}

function main(): void {
  validate(LINE);

  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, LINE + "\n", "utf8");

  console.log(LINE);
  console.log(`(${LINE.length} characters)`);
}

main();
