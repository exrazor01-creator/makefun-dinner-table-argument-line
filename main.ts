// The Dinner Table Argument Line — make.fun bounty entry.
//
// Writes one line to /output/entry.txt: an unpopular food opinion sharp
// enough to start an argument at any dinner table. Deterministic: every
// run writes the exact same 121-character line. Node 22, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "A well-done steak isn't a preference, it's a confession that you never trusted the cow, the chef, or your own taste buds.";

function main(): void {
  // The sealed gate accepts 1-180 characters of UTF-8 text, one line.
  if (!(ENTRY.length >= 1 && ENTRY.length <= 180)) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-180`);
  }
  if (!ENTRY.trim()) throw new Error("entry must not be only white space");
  if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if ([...ENTRY].some((c) => c.codePointAt(0)! < 0x20)) {
    throw new Error("entry must not contain control characters");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  // Read-back verification: the file on disk must hold exactly the entry.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match ENTRY after write");
  }
  const expectedBytes = Buffer.byteLength(ENTRY);
  if (Buffer.byteLength(written) !== expectedBytes) {
    throw new Error(
      `entry must be exactly ${expectedBytes} bytes, got ${Buffer.byteLength(written)}`,
    );
  }
  console.log(written);
  console.log(`entry: ${written.length} characters, ${Buffer.byteLength(written)} bytes`);
}

main();
