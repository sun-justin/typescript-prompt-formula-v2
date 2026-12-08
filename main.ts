// SPDX-License-Identifier: MIT
// One-Shot TypeScript Prompt Formula (v2) — entry for
// https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// Writes the reusable prompt formula to /output/entry.txt.
// Stdlib only; runs on Node 22.18+ (type stripping, no build step).

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Why this order works: the contract is written before any code, so the
// agent commits to exact inputs, outputs, and failure modes while the
// problem is still small and cheap to argue about. The failing test comes
// next, which proves the contract is actually testable instead of just
// words on a page. Only then does implementation start, and the ship
// checklist plus the shown passing run turn "done" into something
// verifiable — evidence first, claim second.
const FORMULA =
  "Act as the staff engineer who owns [PROJECT]'s quality bar. First write the contract: [FEATURE] as typed interfaces — inputs, outputs, and every failure mode with its error. " +
  "Rules, no exceptions: `strict` on; `any`, `as`, `@ts-ignore`, `!` banned; each error returns a typed result or throws a named error — never swallowed, never logged and continued. " +
  "Test-first: a failing test for every contract clause, happy path and failure path, before any implementation. " +
  "Ship checklist — all green or it is not done: `tsc --noEmit`, `eslint --max-warnings 0`, `npm test`, `npm run build`. " +
  "Prove it: show the failing test first, then the passing run with commands, output, and counts. " +
  "If a check fails, fix and re-run; never report done with a red check. " +
  "[SCALE: small change → tests for changed files only; full app → add an integration test and coverage ≥ 85%].";

mkdirSync(OUTPUT_DIR, { recursive: true });
// The gate admits 1–1000 characters; refuse to write an invalid entry.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`Formula is ${FORMULA.length} characters; the gate needs 1–1000.`);
}
// Guard against accidental edits to the formula: the entry only makes
// sense if its core rules survive, so refuse to write if a required
// keyword went missing.
for (const keyword of ["strict", "tsc --noEmit", "Test-first"]) {
  if (!FORMULA.includes(keyword)) {
    throw new Error(`Formula is missing required keyword: ${keyword}`);
  }
}
writeFileSync(`${OUTPUT_DIR}/entry.txt`, FORMULA, "utf8");
console.log(`Wrote ${OUTPUT_DIR}/entry.txt (${FORMULA.length} characters)`);
