// Seven-Day Desk-Break Plan (u-kiencx-seven-day-desk-break-plan-ca8b5309).
// Writes the full seven-day plan to /output/entry.txt.
// Offline, deterministic, no network, no clock, no randomness.
// The gate caps entry.txt at 1000 characters, so every day is kept
// short, concrete and beginner-friendly (968 chars as written): one named
// routine per day, five minutes or less, no equipment.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES: string[] = [
  "7-Day Desk-Break Plan: 5 min a day, no equipment. Mid-morning or mid-afternoon. Move slowly, never force it; stop if it hurts.",
  "Day 1 AM Neck: chin tucks x10, ear to shoulder 15s/side, neck rolls 5/way. Eyes far 20s. Sit tall. Breathe 4s in, 4s out x4.",
  "Day 2 PM Shoulders: rolls 10 back, 10 forward; cross-body arm 20s/side. Eyes far 20s. Shoulders back 5s x3. Breathe x4.",
  "Day 3 AM Chest: hands clasped behind back, hold 20s x2; wall angels x8. Eyes far 20s. Chin level. Breathe x4.",
  "Day 4 PM Eyes and wrists: 20-20-20 rule, palm eyes 20s; wrist circles 10/way, finger spreads x10. Wrists straight. Breathe x4.",
  "Day 5 AM Low back: seated twist 20s/side, knee hug 20s, stand, reach up 10s. Eyes far 20s. Stand tall 30s. Breathe x4.",
  "Day 6 PM Hips and legs: seated march x20, ankle circles 10/way, calf raises x15 at desk. Eyes far 20s. Breathe x4.",
  "Day 7 AM Full reset: 1 min each of favourite neck, shoulder, back moves. Eyes far 20s. Stand tall. Breathe in 4s, out 6s x5.",
];

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Clear old files one by one; never remove the output directory itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINES.join("\n") + "\n", "utf8");
