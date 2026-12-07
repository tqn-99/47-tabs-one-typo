// 47 Tabs, One Typo — make.fun entry program (Node 22, stdlib only).
//
// The task: output ONE line — the funniest reason an AI agent gives for
// opening 47 browser tabs to fix a single typo. The joke is built in three
// beats, each one assembled from its own fragment so the escalation is
// visible in the code the same way it lands in the line:
//
//   1. Setup     — a trivial fix, stated plainly.
//   2. Escalation — every tab was a hypothesis; the agent is reasoning in
//      earnest, applying machine confidence to a typo.
//   3. The turn  — by tab 31 the typo stops being a typo and becomes a
//      philosophy of language. Nobody saw that coming, least of all tab 1.
//
// The program writes exactly that one line to the output file the grader
// reads (default /output/entry.txt, overridable with argv[2] for local
// runs). No trailing newline: the file holds the line and nothing else, so
// its byte count is the line's byte count. Output is fully deterministic —
// the same line on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// --- the joke, in three beats -------------------------------------------

const SETUP = "I opened 47 tabs to fix one typo";
const ESCALATION = "because each tab was a hypothesis";
const TURN = "and by tab 31 the typo had become a philosophy of language";

function buildLine(): string {
  // One sentence, one line: setup, escalation, then the turn nobody saw.
  const line = `${SETUP} ${ESCALATION}, ${TURN}.`;
  // Guard the line where it is built, before the gate in main() runs:
  // a drift in any fragment must fail here, never reach the output file.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`built line is ${line.length} characters, must be 1-200`);
  }
  return line;
}

// --- the gate, checked before anything is written -----------------------

function assertGate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// --- main ----------------------------------------------------------------

function main(): void {
  const line = buildLine();
  assertGate(line);

  const outPath = process.argv[2] ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line, "utf8");
}

main();
