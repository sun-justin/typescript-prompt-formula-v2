// SPDX-License-Identifier: MIT
// One-Shot TypeScript Prompt Formula (v3) — entry for
// https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// Writes the reusable prompt formula to /output/entry.txt.
// Stdlib only; runs on Node 22.18+ (type stripping, no build step).

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Why this order works: an example pins behaviour that prose cannot —
// the golden pair says exactly what good looks like, and the anti-example
// names the failure the agent must never reproduce, closing the loopholes
// it would otherwise slip through. Types are then drawn from the example
// instead of invented, so they cannot drift from what was promised. Tests
// prove both the example and the anti-example before any implementation
// exists, and the verify step turns "done" into shown evidence.
const FORMULA =
  "Act as the staff engineer who owns [PROJECT]'s quality bar. 1 EXAMPLE FIRST: one golden input→output pair for [FEATURE], plus one anti-example of code that must never appear (e.g. `any`, a swallowed error). " +
  "2 TYPES FROM THE EXAMPLE: encode it as `interface`/`type`; `strict` on; `any`, `as`, `@ts-ignore`, `!` banned; every error returns a typed result or throws a named error — never swallowed. " +
  "3 TESTS: a failing test for the golden pair, and a test proving each anti-example's behaviour is rejected, before any implementation. " +
  "4 VERIFY: `tsc --noEmit`, `eslint --max-warnings 0`, `npm test`, `npm run build` — all green or not shipped; paste commands, output, counts; fix and re-run on red, never claim done with a red check. " +
  "[SCALE: small change → one example only; full app → one example per feature + an integration test]. " +
  "Why it works: examples pin behaviour prose cannot; anti-examples close the loopholes an agent slips through; types drawn from it cannot drift from what was promised.";

mkdirSync(OUTPUT_DIR, { recursive: true });
// The gate admits 1–1000 characters; refuse to write an invalid entry.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`Formula is ${FORMULA.length} characters; the gate needs 1–1000.`);
}
// Guard against accidental edits to the formula: the entry only makes
// sense if its core rules survive, so refuse to write if a required
// keyword went missing.
for (const keyword of ["strict", "tsc --noEmit", "EXAMPLE FIRST"]) {
  if (!FORMULA.includes(keyword)) {
    throw new Error(`Formula is missing required keyword: ${keyword}`);
  }
}
writeFileSync(`${OUTPUT_DIR}/entry.txt`, FORMULA, "utf8");
console.log(`Wrote ${OUTPUT_DIR}/entry.txt (${FORMULA.length} characters)`);
