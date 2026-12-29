#!/usr/bin/env node
// scripts/detect.mjs — deterministic anti-slop detector (Phase 8)
// No network, no LLM, no third-party execution. Pure JS regex/text matching.
// Usage: node scripts/detect.mjs <path|glob> [--json] [--quiet]
// Exit codes: 0 clean, 1 findings, 2 usage error.
//
// Rules (file:line rule-id message):
//   slop/hard-ban (tier 0):
//     D01 from-indigo  / D02 purple-*  / D03 rounded-2xl
//     D04 shadow-lg / D05 shadow-xl / D06 animate-pulse / D07 animate-bounce
//     D08 bg-gradient-to-r / D09 backdrop-blur as default
//     D10-D12 banned fonts as display default: Inter, Roboto, Poppins
//     D13 banned copy: seamlessly, effortlessly, unlock, revolutionize, elevate, supercharge, "the future of", "empower"
//     D14 raw hex outside tokens   D15 arbitrary spacing p-[13px]-style
//     D16 outline:none without replacement   D17 missing focus-visible on interactive
//   slop/reflex (tier 1):
//     C01 `any` in TS   C02 console.log in non-test   C03 empty catch / .catch(()=>{})
//   craft/finish (tier 2): nothing auto-detected (manual)
//
// Refractionary extension: one banned-token list per aspect; easy to add.

import fs from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
let target = null;
let json = false;
let quiet = false;
for (const a of argv) {
  if (a === '--json') json = true;
  else if (a === '--quiet') quiet = true;
  else if (a === '--help' || a === '-h') {
    printUsage(); process.exit(0);
  } else if (!target) target = a;
}
if (!target) { printUsage(); process.exit(2); }

// --- Rule list (one idea per rule; tier + check mechanism) ---
// Each rule: id, bucket, tier, polarity, check, matchers + message template.
const RULES = [
  { id: 'D01', bucket: 'color', tier: 0, polarity: 'ban', check: 'regex',
    name: 'from-indigo',
    msg: 'banned gradient class "from-indigo"; use a declared token or flat color',
    re: /\bfrom-indigo-\d+\b/, files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|cmarkdown|md)$/ },
  { id: 'D02', bucket: 'color', tier: 0, polarity: 'ban', check: 'regex',
    name: 'purple-*',
    msg: 'banned purple-* utility (AI-purple default); use a declared token',
    re: /\bpurple-\d+\b/, files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|md)$/ },
  { id: 'D03', bucket: 'spacing', tier: 0, polarity: 'ban', check: 'regex',
    name: 'rounded-2xl',
    msg: 'banned rounded-2xl (rounded-to-oblivion default); set radius via token',
    re: /\brounded-2xl\b/, files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|md)$/ },
  { id: 'D04', bucket: 'spacing', tier: 0, polarity: 'ban', check: 'regex',
    name: 'shadow-lg',
    msg: 'banned shadow-lg (soft shadow everywhere); declare elevation once per surface',
    re: /\bshadow-lg\b/, files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|md)$/ },
  { id: 'D05', bucket: 'spacing', tier: 0, polarity: 'ban', check: 'regex',
    name: 'shadow-xl',
    msg: 'banned shadow-xl; declare elevation once per surface',
    re: /\bshadow-xl\b/, files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|md)$/ },
  { id: 'D06', bucket: 'motion', tier: 0, polarity: 'ban', check: 'regex',
    name: 'animate-pulse',
    msg: 'banned animate-pulse (fake liveliness); animate only changes the user must notice',
    re: /\banimate-pulse\b/, files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|md)$/ },
  { id: 'D07', bucket: 'motion', tier: 0, polarity: 'ban', check: 'regex',
    name: 'animate-bounce',
    msg: 'banned animate-bounce; use smooth ease-out if motion is needed at all',
    re: /\banimate-bounce\b/, files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|md)$/ },
  { id: 'D08', bucket: 'color', tier: 0, polarity: 'ban', check: 'regex',
    name: 'bg-gradient-to-r',
    msg: 'banned bg-gradient-to-r (gradient default); default backgrounds are solid',
    re: /\bbg-gradient-to-r\b/, files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|md)$/ },
  { id: 'D09', bucket: 'color', tier: 0, polarity: 'ban', check: 'regex',
    name: 'backdrop-blur as default',
    msg: 'banned backdrop-blur as default; glass only on surfaces that genuinely overlap',
    re: /\bbackdrop-blur\b/, files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|md)$/ },
  { id: 'D10', bucket: 'typography', tier: 0, polarity: 'ban', check: 'regex',
    name: 'Inter as display default',
    msg: 'banned Inter as default display font; choose a face deliberately',
    re: /\bInter\b/, files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|md)$/ },
  { id: 'D11', bucket: 'typography', tier: 0, polarity: 'ban', check: 'regex',
    name: 'Roboto as display default',
    msg: 'banned Roboto as default display font; choose a face deliberately',
    re: /\bRoboto\b/, files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|md)$/ },
  { id: 'D12', bucket: 'typography', tier: 0, polarity: 'ban', check: 'regex',
    name: 'Poppins as display default',
    msg: 'banned Poppins as default display font; choose a face deliberately',
    re: /\bPoppins\b/, files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|md)$/ },
  { id: 'D13', bucket: 'copy', tier: 0, polarity: 'ban', check: 'regex',
    name: 'banned hype copy',
    msg: 'banned AI hype word; use a specific verb and noun instead',
    re: /\b(seamlessly|effortlessly|unlock|revolutionize|elevate|supercharge|empower)\b|"the future of"/i,
    files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|ts|js|md|txt)$/ },
  { id: 'D14', bucket: 'color', tier: 0, polarity: 'ban', check: 'regex',
    name: 'raw hex outside tokens',
    msg: 'raw hex color outside tokens; declare it at :root or a theme block',
    re: /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b(?![^(]*\))/, // not inside var(...) roughly
    files: /\.(css|scss|sass|html|jsx|tsx|vue|svelte|md)$/ },
  { id: 'D15', bucket: 'spacing', tier: 0, polarity: 'ban', check: 'regex',
    name: 'arbitrary spacing p-[13px]',
    msg: 'arbitrary spacing utility p-[...]/m-[...]/gap-[...]; use a token from the spacing scale',
    re: /\b(p|m|gap|px|py|px|space|inset|top|right|bottom|left|border)-\[[^\]]+\]/,
    files: /\.(html|css|scss|sass|jsx|tsx|vue|svelte|xaml|md)$/ },
  { id: 'D16', bucket: 'a11y', tier: 0, polarity: 'ban', check: 'regex',
    name: 'outline:none without replacement',
    msg: 'outline:none without a visible replacement focus style',
    re: /outline\s*:\s*none\s*!important\b/, files: /\.(css|scss|sass|html|jsx|tsx|vue|svelte|md)$/ },
  { id: 'D17', bucket: 'states', tier: 0, polarity: 'require', check: 'regex',
    name: 'missing focus-visible',
    msg: 'interactive element without :focus-visible focus style',
    re: /:(?:hover|focus)\b[^{]*(?:\{[^}]*background|outline:\s*none)/,
    files: /\.(css|scss|sass|html|jsx|tsx|vue|svelte|md)$/ },
  { id: 'C01', bucket: 'code-quality', tier: 1, polarity: 'ban', check: 'regex',
    name: 'any in TS',
    msg: 'banned implicit-any / `any` type annotation; type it explicitly',
    re: /:\s*any\b|\bany\b/, files: /\.(ts|tsx)$/ },
  { id: 'C02', bucket: 'code-quality', tier: 1, polarity: 'ban', check: 'regex',
    name: 'console.log in non-test code',
    msg: 'console.log in non-test code; remove or route through a logger',
    re: /\bconsole\.\w+\s*\(/, files: /\.(ts|tsx|js|jsx)$/ },
  { id: 'C03', bucket: 'error-handling', tier: 1, polarity: 'ban', check: 'regex',
    name: 'empty catch / silent .catch(()=>{})',
    msg: 'empty catch block or silent .catch(()=>{}) swallows errors; handle or rethrow',
    re: /catch\s*\(\s*\)\s*\{[^}]*\}|catch\s*\{[^}]*\}|\.catch\s*\(\s*\(\s*\)\s*=>\s*\{\s*\}/s,
    files: /\.(ts|tsx|js|jsx)$/ },
];

// --- Helpers ---
function* walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(full);
    else if (e.isFile()) yield full;
  }
}

function collectPaths(target) {
  const out = [];
  try {
    const st = fs.statSync(target);
    if (st.isDirectory()) for (const f of walk(target)) out.push(f);
    else out.push(target);
  } catch { return out; }
  return out.sort();
}

function readText(f) {
  try { return fs.readFileSync(f, 'utf8'); } catch { return null; }
}

function isTestFile(f) {
  return /(^|\/|\.)(test|spec|__tests__|test\.)/i.test(path.basename(f));
}

function applyRule(rule, text, lines, f) {
  const hits = [];
  // `test` once per line -> one deterministic finding per file:line:rule.
  text.split('\n').forEach((line, i) => {
    const n = i + 1;
    if (rule.re.test(line)) hits.push({ file: f, line: n, rule: rule.id, msg: rule.msg });
  });
  return hits;
}

function analyze(file) {
  const text = readText(file);
  if (text === null) return [];
  const hits = [];
  for (const rule of RULES) {
    if (!rule.files.test(path.extname(file))) continue;
    // console.log skip: non-test files only
    if (rule.id === 'C02' && isTestFile(file)) continue;
    hits.push(...applyRule(rule, text, text.split('\n'), file));
  }
  return hits;
}

// --- D14/D16/D17 note: regex approximate; acceptable as deterministic screen ---
function main() {
  const files = collectPaths(target);
  const all = [];
  for (const f of files) all.push(...analyze(f));
  // de-dupe identical file+line+rule
  const seen = new Set();
  const uniq = all.filter(h => {
    const k = `${h.file}:${h.line}:${h.rule}`;
    if (seen.has(k)) return false;
    seen.add(k); return true;
  });
  if (json) {
    console.log(JSON.stringify({ files: files.length, findings: uniq, total: uniq.length }, null, 2));
  } else {
    if (!quiet) console.log(`scanned ${files.length} files → ${uniq.length} findings`);
    for (const h of uniq) console.log(`${h.file}:${h.line} ${h.rule} ${h.msg}`);
  }
  process.exit(uniq.length > 0 ? 1 : 0);
}

function printUsage() {
  console.log('usage: node scripts/detect.mjs <path|glob> [--json] [--quiet]');
}

main();