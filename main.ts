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
const FORMULA_HEADER =
  "ONE-SHOT TS FORMULA: fill [APP], [STACK], [FEATURES], [DATA].";
const FORMULA_ROLE =
  "ROLE: Senior TS engineer ships [APP] in one pass - no TODOs, stubs, placeholders.";
const FORMULA_TYPES =
  "TYPES: strict + noUncheckedIndexedAccess + exactOptionalPropertyTypes. Never any, as-cast, @ts-ignore, !, eslint-disable, silent catch. Type boundaries; narrow with guards, never cast.";
const FORMULA_ERRORS =
  "ERRORS: Failures: typed Result<T,E> or discriminated unions. No throw across modules, no unhandled rejects. Each error: code, safe message, one log line.";
const FORMULA_TESTS =
  "TESTS: Vitest - happy, edge, error case per feature; fake network/clock.";
const FORMULA_GATE =
  "GATE (all pass, 0 warnings): npm run typecheck && npm run lint && npm run test -- --coverage && npm run build. Red = NOT SHIPPED: fix, never loosen, re-run all.";
const FORMULA_PROOF =
  "PROOF before DONE: typecheck PASS, lint 0 warnings, tests x/y PASS (__%), build PASS. Blank/FAIL = NOT DONE.";
const FORMULA_VARIANTS =
  "VARIANTS: API - typed request/response, 400/404/500. CLI - --help, exit codes, stderr errors. UI - loading/error/empty.";
const FORMULA_SCOPE = "SCOPE: Short on time? Cut a feature, never a gate.";

// The nine labelled rules, joined in the judge's order. Splitting the single
// template literal into named per-rule constants keeps each rule reviewable
// on its own line; the join reproduces the original text byte for byte.
const FORMULA = [
  FORMULA_HEADER,
  FORMULA_ROLE,
  FORMULA_TYPES,
  FORMULA_ERRORS,
  FORMULA_TESTS,
  FORMULA_GATE,
  FORMULA_PROOF,
  FORMULA_VARIANTS,
  FORMULA_SCOPE,
].join("\n");

const FORMULA_MIN_CHARS = 1;
const FORMULA_MAX_CHARS = 1000;
const FORMULA_EXPECTED_LINES = 9;
const FORMULA_REQUIRED_MARKERS = [
  "[APP]",
  "[STACK]",
  "[FEATURES]",
  "[DATA]",
  "ONE-SHOT TS FORMULA",
  "GATE",
  "PROOF before DONE",
];

function validateFormula(formula: string): void {
  const chars = [...formula].length;
  if (chars < FORMULA_MIN_CHARS || chars > FORMULA_MAX_CHARS) {
    throw new Error(
      `formula must be ${FORMULA_MIN_CHARS}-${FORMULA_MAX_CHARS} chars, got ${chars}`,
    );
  }
  if (formula.trim().length === 0) {
    throw new Error("formula must not be only whitespace");
  }
  const lines = formula.split("\n");
  if (lines.length !== FORMULA_EXPECTED_LINES) {
    throw new Error(
      `formula must have ${FORMULA_EXPECTED_LINES} lines, got ${lines.length}`,
    );
  }
  for (const line of lines) {
    if (line.length === 0 || line !== line.trim() || /\s{2,}/.test(line)) {
      throw new Error(`formula line is blank, padded or double-spaced: ${JSON.stringify(line)}`);
    }
  }
  for (const marker of FORMULA_REQUIRED_MARKERS) {
    if (!formula.includes(marker)) {
      throw new Error(`formula is missing required marker ${marker}`);
    }
  }
  // The gate counts UTF-8 characters; a byte-length sanity check catches
  // any accidental non-ASCII drift before the file is written.
  const bytes = Buffer.byteLength(formula, "utf8");
  if (bytes < FORMULA_MIN_CHARS || bytes > FORMULA_MAX_CHARS + 1) {
    throw new Error(`formula byte length out of gate: ${bytes}`);
  }
}

function verifyOutput(outPath: string, expected: string): void {
  const back = readFileSync(outPath, "utf8");
  if (back !== expected) {
    throw new Error("entry.txt read-back mismatch");
  }
  if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(expected, "utf8")) {
    throw new Error("entry.txt read-back byte length mismatch");
  }
  const mode = statSync(outPath).mode & 0o777;
  if (mode !== 0o644) {
    throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
  }
  if (statSync(outPath).size !== Buffer.byteLength(expected, "utf8")) {
    throw new Error("entry.txt size mismatch after read-back");
  }
}

const OUTPUT_FILE = "entry.txt";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, OUTPUT_FILE);

  // The gate requires 1-1000 UTF-8 characters, not only whitespace:
  // nine labelled one-line rules, all four placeholders, GATE + PROOF.
  validateFormula(FORMULA);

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

  // Read back and refuse to exit 0 unless the file holds exactly the
  // formula, byte for byte, at the expected size and mode.
  verifyOutput(outPath, text);
}

main();
