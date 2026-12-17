// The Cold-Email Subject Line Formula — Branch-B text entry.
// Brief reading: one reusable fill-in formula plus one filled example,
// under 40 words total, judged on practicality, specificity, reusability.
// Angle: a busy stranger opens for a named leak in their own funnel,
// not for a pitch. So the formula forces three concrete slots — the
// recipient, the exact page/step, and a measurable loss — then lowers
// the cost of opening with a tiny time-boxed fix promised inside.
// Structure: labelled formula first (bracketed slots a team can refill
// for any recipient or offer), then a labelled example that fills every
// slot with a plausible name, page, percentage, step, and minute count.
// Gate compliance: writes one UTF-8 line to /output/entry.txt, well
// under the 280-character cap and under the 40-word brief limit.
// Determinism: a fixed string, no input, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Formula: [Name], your [page] leaks [metric] at [step] — [time] fix inside? " +
  "Example: Maya, your pricing page leaks 31% at checkout — 4-minute fix inside?";

// Second-pass revision notes: I checked that the example mirrors the
// formula slot-for-slot, so a reader can see the refill pattern without
// a word of explanation. The question mark matters — it asks for a
// two-second yes/no instead of demanding a meeting. I kept "leaks"
// over "loses" because a leak implies a fixable hole, which is exactly
// the curiosity gap the promised minutes then close. Word budget was
// re-counted after trimming: comfortably under forty, so the labels
// "Formula:" and "Example:" cost nothing against clarity.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
