# anti-slop — router skill (always loaded)

Purpose: keep AI output free of "slop" — generic, derivative, low-effort
design and code. Routes to on-demand aspect references and runs the
deterministic detector. Follows three layers; never two tools in the same layer:
1) Direction (what good looks like) → 2) Filter (what to ban) → 3) Process (how to ship).

## Always
Before claiming any file done, run:

    node scripts/detect.mjs <path> [--json] [--quiet]

Exit 0 = clean, 1 = findings, 2 = usage error. No LLM, no network, pure regex.

## Aspect references (load on demand)
Design tokens: references/tokens.md
Typography: references/typography.md
Motion: references/motion.md
Copy & UX writing: references/copy.md
Color & contrast: references/color.md
Layout & grid: references/layout.md
Components: references/components.md
Accessibility (design): references/accessibility.md
Accessibility (code): references/a11y-code.md
Code quality: references/code-quality.md
Type discipline: references/type-discipline.md
Process: references/process.md
Shipping: references/shipping.md

## Ruleset
rules/anti-slop.merged.jsonl — 241 deterministic rules, one idea per rule,
tiered 0→2, grouped by aspect, sourced from 10 verified MIT/Apache-2.0 repos
(see SOURCES.md). No unlicensed source text merged.

## Attribution
Every rule carries source, id, license, commit SHA. CC-BY sources are
paraphrased with attribution. Full source table: SOURCES.md.

## Commands
- `node scripts/detect.mjs <path>`        — scan one path (file or dir)
- `opencode run commands/review.md`       — full review hook (detect + aspects)
