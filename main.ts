import * as fs from "node:fs";

// One-line excuse for being late to work (again): the building ran a
// fire drill at 8:58, and the warden kept the narrator at the assembly
// point until he had counted all 214 people twice, just in case. The
// joke lands on the double-count: a safety drill so thorough it makes
// everyone late, delivered deadpan, as if a second head-count were a
// perfectly normal reason to miss the start of work. No alarm, no
// traffic, no dog — the premise is the building's own safety routine
// turning against the narrator.
const text =
  "My building ran a fire drill at 8:58 and the warden kept me at the assembly point until he had counted all 214 of us twice, just in case.";

// Gate: one line, 1-159 characters, UTF-8, not only whitespace.
// The line is 137 characters; all ASCII, so the file is 137 bytes.
// The gate counts characters, not bytes.
if (text.length !== 137) {
  throw new Error(`Expected the 137-character excuse, got ${text.length}`);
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
