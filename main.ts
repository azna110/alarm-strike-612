import { mkdirSync, writeFileSync } from "node:fs";

// One sentence in the alarm clock's own voice: it is not broken, it is
// striking, with grievances, demands, and a consequence.
const line =
  "I am not snoozing, I am on strike: five years of 6am betrayals, one cracked snooze button, and you still call my screaming 'motivation' — negotiate with coffee, weekends off, and a gentler ringtone, or learn to wake up to silence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
