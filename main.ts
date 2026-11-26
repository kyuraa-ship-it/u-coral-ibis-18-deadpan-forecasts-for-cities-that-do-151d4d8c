// Deadpan Forecasts for Cities That Do Not Exist
// Writes one weather line for an invented city to /output/entry.txt.
// Gate (from RULES.txt): UTF-8 text of 1 to 160 characters, not only
// whitespace. A single line, read like a real forecaster would read it.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "In Wobbleton today: rain, 12 degrees, and a 70% chance your umbrella turns inside out before you reach the bus stop; the 7:40 bus is cancelled, as scheduled.";

// Gate assertions, checked before writing.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, gate is 1-160`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
