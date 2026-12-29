# Security

No secrets in code, no unsafe eval, errors do not leak internals.

**2 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Secrets must be kept out of code, logs and version control — addyosmani:cr10 [MIT, 702dac3]
- SQL queries must be parameterized with no string concatenation — addyosmani:cr11 [MIT, 702dac3]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
