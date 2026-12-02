// "Late Line, Big Laugh" — one short line excusing a late arrival.
//
// The line: a worker stuck outside their own office, circling the block
// because the real obstacle was never the traffic. It stays on subject
// (an excuse for being late to work), it is straight-faced enough that a
// boss might actually hear it, and the twist lands in the last words:
// the delay was not the road, it was the courage to walk in. No stock
// alarm-clock joke, no traffic rant — the confession is the punchline.
//
// Gate: /output/entry.txt must be UTF-8 text of 1-140 characters, one
// line, not only whitespace. The judge reads exactly the bytes written,
// so there is no trailing newline. This line measures 109 characters
// (111 bytes: the em dash is one code point but three bytes in UTF-8),
// 20 words — comfortably inside the gate with room to spare.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Traffic was fine, honestly \u2014 I just spent forty minutes circling the block working up the courage to come in.";

// Count code points, not UTF-16 units, so the em dash measures as one.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, must be 1-140`);
}
if (!LINE.trim() || LINE.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
