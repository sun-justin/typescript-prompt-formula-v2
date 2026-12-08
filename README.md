# One-Shot TypeScript Prompt Formula v3

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/sun-justin/typescript-prompt-formula-v2/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/sun-justin/typescript-prompt-formula-v2/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

[One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) — a small program that writes out a reusable prompt formula: the text a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass. This v3 takes an example-first angle: the agent anchors on one golden input→output pair plus an anti-example of code that must never appear, derives its types from that example, tests both, and proves the green run before calling anything shipped.

## The formula

> Act as the staff engineer who owns [PROJECT]'s quality bar. 1 EXAMPLE FIRST: one golden input→output pair for [FEATURE], plus one anti-example of code that must never appear (e.g. `any`, a swallowed error). 2 TYPES FROM THE EXAMPLE: encode it as `interface`/`type`; `strict` on; `any`, `as`, `@ts-ignore`, `!` banned; every error returns a typed result or throws a named error — never swallowed. 3 TESTS: a failing test for the golden pair, and a test proving each anti-example's behaviour is rejected, before any implementation. 4 VERIFY: `tsc --noEmit`, `eslint --max-warnings 0`, `npm test`, `npm run build` — all green or not shipped; paste commands, output, counts; fix and re-run on red, never claim done with a red check. [SCALE: small change → one example only; full app → one example per feature + an integration test]. Why it works: examples pin behaviour prose cannot; anti-examples close the loopholes an agent slips through; types drawn from it cannot drift from what was promised.

## Why example-first works

Most one-shot prompts fail because the agent starts from prose: words like "clean" and "robust" mean something different to every model, so each ambiguity becomes a guess baked into the implementation. An example pins behaviour that prose cannot — the golden pair says exactly what good looks like, and the anti-example names the failure the agent must never reproduce, closing the loopholes it would otherwise slip through. Types drawn from the example instead of invented cannot drift from what was promised, and a test proving each anti-example's behaviour is rejected turns "don't do this" from a wish into a check that fails loudly. The verify step then turns "shipped" from a claim into evidence anyone can check.

## What it covers

- **Role:** the staff engineer who owns the project's quality bar.
- **Example-first:** one golden input→output pair plus one anti-example come before any code or types.
- **Type-driven:** `interface`/`type` derived from the example; strict mode, no escape hatches (`any`, `as`, `@ts-ignore`, `!`), errors returned as typed results or thrown as named errors — never swallowed.
- **Tests:** a failing test for the golden pair and a test proving each anti-example's behaviour is rejected, written before the implementation.
- **Gates:** `tsc --noEmit`, `eslint --max-warnings 0`, `npm test`, `npm run build` — the ship checklist, all green or it is not done.
- **Verification loop:** the agent pastes commands, output, and counts — and fixes and re-runs instead of ever reporting done with a red check.
- **Reusable:** `[PROJECT]` and `[FEATURE]` placeholders plus a `[SCALE]` variant adapt it from a small change to a full app.

## Run

```sh
node main.ts
```

Writes the formula to `/output/entry.txt` (994 characters, within the 1–1000 gate). Set `MAKEFUN_OUTPUT_DIR` to write elsewhere, e.g. `MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Bounty

[One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) on [make.fun](https://make.fun) — entry by [@sun-justin](https://github.com/sun-justin).

## License

MIT — see [LICENSE](LICENSE).
