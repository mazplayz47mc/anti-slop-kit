# Code review

Severity-labelled findings, review the tests, business-day turnaround.

**3 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 1 — refocus (fix before review)

- Every change gets reviewed before merge with no exceptions — addyosmani:cr1 [MIT, 702dac3]
- Approve a change when it definitely improves overall code health even if not perfect — addyosmani:cr2 [MIT, 702dac3]
- Do not rubber-stamp; LGTM without evidence of review helps no one — addyosmani:cr16 [MIT, 702dac3]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
