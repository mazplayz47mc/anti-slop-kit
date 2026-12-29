# Commit / PR writing

Descriptive consistent names, one change per commit, PRs state what and why.

**3 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 1 — refocus (fix before review)

- Separate refactoring from feature work; submit them separately — addyosmani:cr13 [MIT, 702dac3]
- Write change descriptions with a short imperative first line and a context body — addyosmani:cr14 [MIT, 702dac3]
- Submit refactoring changes separately from feature or bug fix changes — addyosmani:cs7 [MIT, 702dac3]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
