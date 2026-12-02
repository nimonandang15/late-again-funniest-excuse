import * as fs from "node:fs";

// One-line excuse for being late to work (again): the smart lock
// updated itself overnight and now only lets out people who are
// already on time — a perfect trap for a repeat offender, since the
// later you are, the less the door will open. The joke lands on the
// paradox: the lock punishes lateness by making you later, and the
// excuse is delivered deadpan, as if a firmware update genuinely
// decided the narrator's punctuality for them. No alarm, no traffic,
// no dog — the premise is the house itself turning against you.
const text =
  "My smart lock updated again overnight and now it only opens for people who are already on time.";

// Gate: one line, 1-159 characters, UTF-8, not only whitespace.
// The line is 95 characters; all ASCII, so the file is 95 bytes.
// The gate counts characters, not bytes.
if (text.length !== 95) {
  throw new Error(`Expected the 95-character excuse, got ${text.length}`);
}
if (text.length < 1 || text.length > 159) {
  throw new Error(`Expected 1-159 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
