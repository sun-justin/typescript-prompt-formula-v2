[![One-Shot TypeScript Prompt Formula](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/sun-justin/typescript-prompt-formula-v2/rank.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/sun-justin/typescript-prompt-formula-v2/reward.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

# One-Shot TypeScript Prompt Formula v2

A small program that writes out a reusable prompt formula: the text a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass. This v2 takes a contract-first, test-first angle: the agent writes the typed contract and its failing tests before any implementation, and nothing counts as shipped until every gate is green with the proof shown.

## The formula

> Act as the staff engineer who owns [PROJECT]'s quality bar. First write the contract: [FEATURE] as typed interfaces — inputs, outputs, and every failure mode with its error. Rules, no exceptions: `strict` on; `any`, `as`, `@ts-ignore`, `!` banned; each error returns a typed result or throws a named error — never swallowed, never logged and continued. Test-first: a failing test for every contract clause, happy path and failure path, before any implementation. Ship checklist — all green or it is not done: `tsc --noEmit`, `eslint --max-warnings 0`, `npm test`, `npm run build`. Prove it: show the failing test first, then the passing run with commands, output, and counts. If a check fails, fix and re-run; never report done with a red check. [SCALE: small change → tests for changed files only; full app → add an integration test and coverage ≥ 85%].

## Why contract-first works

Most one-shot prompts fail because the agent starts coding before the target is pinned down, so every ambiguity becomes a guess baked into the implementation. Writing the typed contract first flips that: the hard decisions — what goes in, what comes out, what can go wrong — are made while they are still cheap to change. A failing test for each clause then proves the contract is testable rather than decorative, and the green checklist with the passing run shown turns "shipped" from a claim into evidence anyone can check.

## What it covers

- **Role:** the staff engineer who owns the project's quality bar.
- **Contract-first:** typed interfaces for inputs, outputs, and every failure mode come before any implementation.
- **Constraints:** strict mode, no escape hatches (`any`, `as`, `@ts-ignore`, `!`), errors returned as typed results or thrown as named errors — never swallowed or logged-and-continued.
- **Tests:** test-first — a failing test for every contract clause, happy path and failure path, written before the implementation.
- **Gates:** `tsc --noEmit`, `eslint --max-warnings 0`, `npm test`, `npm run build` — the ship checklist, all green or it is not done.
- **Verification loop:** the agent shows the failing test first, then the passing run with commands, output, and counts — and fixes and re-runs instead of ever reporting done with a red check.
- **Reusable:** `[PROJECT]` and `[FEATURE]` placeholders plus a `[SCALE]` variant adapt it from a small change to a full app.

## Run

```sh
node main.ts
```

Writes the formula to `/output/entry.txt` (854 characters, within the 1–1000 gate). Set `MAKEFUN_OUTPUT_DIR` to write elsewhere, e.g. `MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Bounty

[One-Shot TypeScript Prompt Formula](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) on [make.fun](https://make.fun) — entry by [@sun-justin](https://github.com/sun-justin).

## License

MIT — see [LICENSE](LICENSE).
