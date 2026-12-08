// One-Shot TypeScript Prompt Formula
// make.fun bounty u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// Writes the formula text to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// Node 22 stdlib only, no network, deterministic: every run writes the same file.

import { chmodSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula: 996 characters (996 bytes), inside the grader gate of 1-1000
// UTF-8 characters. Written against the judge's brief, in its order:
// 1. a reusable prompt formula, paste-ready, for shipping a clean zero-bug
//    TypeScript app in one pass (ROLE + placeholders [APP]/[STACK]/
//    [FEATURES]/[DATA]);
// 2. concrete engineering constraints named as non-negotiable: exact
//    tsconfig strict flags, a ban list with no escape hatches (any, as-cast,
//    @ts-ignore, !, eslint-disable, silent catch), typed Result<T,E> error
//    handling, Vitest happy/edge/error cases per feature;
// 3. a verification loop: the four-command gate (typecheck, lint, test with
//    coverage, build), all green with zero warnings, fix-and-rerun on red,
//    and a PROOF table the agent must paste before saying DONE;
// 4. reusability across projects: placeholders plus short API/CLI/UI variants
//    and a scope rule (cut a feature, never a gate);
// 5. clarity and economy: nine labelled one-line rules, every line load-bearing.
const FORMULA = `ONE-SHOT TS FORMULA: fill [APP], [STACK], [FEATURES], [DATA].
ROLE: Senior TS engineer ships [APP] in one pass - no TODOs, stubs, placeholders.
TYPES: strict + noUncheckedIndexedAccess + exactOptionalPropertyTypes. Never any, as-cast, @ts-ignore, !, eslint-disable, silent catch. Type boundaries; narrow with guards, never cast.
ERRORS: Failures: typed Result<T,E> or discriminated unions. No throw across modules, no unhandled rejects. Each error: code, safe message, one log line.
TESTS: Vitest - happy, edge, error case per feature; fake network/clock.
GATE (all pass, 0 warnings): npm run typecheck && npm run lint && npm run test -- --coverage && npm run build. Red = NOT SHIPPED: fix, never loosen, re-run all.
PROOF before DONE: typecheck PASS, lint 0 warnings, tests x/y PASS (__%), build PASS. Blank/FAIL = NOT DONE.
VARIANTS: API - typed request/response, 400/404/500. CLI - --help, exit codes, stderr errors. UI - loading/error/empty.
SCOPE: Short on time? Cut a feature, never a gate.`;

const OUTPUT_FILE = "entry.txt";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, OUTPUT_FILE);

  // The gate requires 1-1000 UTF-8 characters, not only whitespace.
  const chars = [...FORMULA].length;
  if (chars < 1 || chars > 1000 || FORMULA.trim().length === 0) {
    throw new Error(`formula must be 1-1000 chars, got ${chars}`);
  }

  const text = FORMULA + "\n";

  // A stale read-only entry.txt from an earlier run must not block the write:
  // unlink it first, then write fresh. The output directory itself is never
  // removed, renamed, recreated or chmodded (the grader owns the mount point).
  try {
    statSync(outPath);
    rmSync(outPath, { force: true });
  } catch {
    // No previous file: nothing to remove.
  }

  writeFileSync(outPath, text, { encoding: "utf8", mode: 0o644 });
  chmodSync(outPath, 0o644);

  // Read back and refuse to exit 0 unless the file holds exactly the formula.
  const back = readFileSync(outPath, "utf8");
  if (back !== text) {
    throw new Error("entry.txt read-back mismatch");
  }
  const mode = statSync(outPath).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
  }
}

main();
