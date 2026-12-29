# command: review

Full anti-slop review hook: detect → aspects → process.

Steps:
  1. Filter: `node scripts/detect.mjs <path>` (exit 1 = findings, fix before review)
  2. Direction: load `skills/anti-slop/SKILL.md` + relevant `references/<aspect>.md`
  3. Process: one idea per commit, tests pass, review before merge, ship when ready

Usage:
  opencode run commands/review.md --path <file|dir>

Exit codes: 0 clean / 1 findings / 2 usage error.

Never two tools in the same layer: Direction → Filter → Process, in order.
