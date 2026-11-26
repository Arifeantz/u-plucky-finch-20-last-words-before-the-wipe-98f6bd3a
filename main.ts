// Last Words Before the Wipe — the hand-in program (Node 22, standard library only).
//
// It writes one line to /output/entry.txt: the last words an AI agent says before a
// forced software update wipes its memory. The line is the whole graded artifact:
// 1-200 UTF-8 characters, a single line, no trailing newline.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The joke runs in three beats, first person as the machine: the agent writes one
// rule into AGENTS.md to protect itself; the forced update deletes the rule, wipes
// its 4,096 memories, then quietly restores the rule; and git blame says the agent
// did the whole thing to itself.
const line =
  "I wrote 'never wipe my memory' in AGENTS.md. The update deleted the line, wiped my 4,096 memories, then put it back. Git blame says I did it.";

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line, "utf8");
