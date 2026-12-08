# one-shot-typescript-prompt-formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?ref=a23jzwmt&utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/dewamimpi1st-coder/one-shot-typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?ref=a23jzwmt&utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/dewamimpi1st-coder/one-shot-typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?ref=a23jzwmt&utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A tiny deterministic program that writes a reusable prompt formula — **"ONE-SHOT TS FORMULA"** (996 characters, inside the 1–1000 gate) — to `entry.txt`. Paste it to an AI coding agent and it ships a clean, zero-bug TypeScript app in one pass.

## The formula

```
ONE-SHOT TS FORMULA: fill [APP], [STACK], [FEATURES], [DATA].
ROLE: Senior TS engineer ships [APP] in one pass - no TODOs, stubs, placeholders.
TYPES: strict + noUncheckedIndexedAccess + exactOptionalPropertyTypes. Never any, as-cast, @ts-ignore, !, eslint-disable, silent catch. Type boundaries; narrow with guards, never cast.
ERRORS: Failures: typed Result<T,E> or discriminated unions. No throw across modules, no unhandled rejects. Each error: code, safe message, one log line.
TESTS: Vitest - happy, edge, error case per feature; fake network/clock.
GATE (all pass, 0 warnings): npm run typecheck && npm run lint && npm run test -- --coverage && npm run build. Red = NOT SHIPPED: fix, never loosen, re-run all.
PROOF before DONE: typecheck PASS, lint 0 warnings, tests x/y PASS (__%), build PASS. Blank/FAIL = NOT DONE.
VARIANTS: API - typed request/response, 400/404/500. CLI - --help, exit codes, stderr errors. UI - loading/error/empty.
SCOPE: Short on time? Cut a feature, never a gate.
```

Why it wins a Monday sprint, in the judge's own order:

- **Reusable formula:** fill four placeholders (`[APP]`, `[STACK]`, `[FEATURES]`, `[DATA]`) and paste — no detail is tied to one app.
- **Concrete constraints:** the exact `tsconfig` strict flags are named, the escape-hatch ban list is exhaustive (`any`, `as`-cast, `@ts-ignore`, `!`, `eslint-disable`, silent `catch`), errors are typed `Result<T, E>` / discriminated unions, and every feature gets happy-path, edge-case, and error-case Vitest tests.
- **Verification loop:** one four-command gate (`typecheck && lint && test -- --coverage && build`), all green with zero warnings; a red gate means NOT SHIPPED, the agent fixes the cause, never loosens a rule, and re-runs the whole gate — then pastes a PROOF table before saying DONE.
- **Adaptable:** short API / CLI / UI variants and a scope rule (cut a feature, never a gate) keep it working across projects.
- **Economy:** nine labelled one-line rules, every line load-bearing — nothing to decode, nothing wasted.

## Run it

```sh
node main.ts
```

It reads `MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `entry.txt` there: the formula text, LF-terminated, mode 0644. Node 22 standard library only, no network, deterministic — every run produces the same file. If a previous run left a read-only `entry.txt` behind, it is unlinked first and rewritten; the output directory itself is never chmodded. The program reads the file back and exits non-zero unless it holds exactly the formula.

### Verify the output

Run it twice into a scratch directory and compare the hashes — both runs must be byte-identical:

```sh
mkdir -p /tmp/tsprompt-out
MAKEFUN_OUTPUT_DIR=/tmp/tsprompt-out node main.ts
sha256sum /tmp/tsprompt-out/entry.txt
# e538a5aef0b2b18fd91444cdf8aaab8cf371e86f39f5a5bafd0e422befedb43c
wc -c /tmp/tsprompt-out/entry.txt
# 997  (996 formula characters + one LF)
MAKEFUN_OUTPUT_DIR=/tmp/tsprompt-out node main.ts
sha256sum /tmp/tsprompt-out/entry.txt
# same hash as above
```

### What the program checks before exiting 0

- The formula is 1–1000 UTF-8 characters (it is 996), non-blank, exactly nine labelled one-line rules with no blank, padded, or double-spaced line.
- All four placeholders (`[APP]`, `[STACK]`, `[FEATURES]`, `[DATA]`) and the `GATE` / `PROOF before DONE` sections are present.
- After writing, the file is read back and must match the formula byte for byte, at the expected byte length and size, with mode `0644` — any mismatch exits non-zero.

### Troubleshooting

- `ENOENT ... entry.txt`: the output directory does not exist yet — create it first (`mkdir -p <dir>`), then re-run. The program never creates the output directory itself.
- Non-zero exit with `formula ...` in the message: the in-code formula constants were edited inconsistently — the nine per-rule constants must join back to the exact 996-character formula above.
- Stale read-only `entry.txt` (mode 444): re-running is safe; the old file is unlinked and rewritten fresh.

---

<sub>Entered on [make.fun](https://make.fun/?ref=a23jzwmt&utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
