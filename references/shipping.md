# Shipping / launch

Launch checklist, readiness review, observability before ship.

**4 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 1 — refocus (fix before review)

- Every launch should be reversible, observable and incremental — addyosmani:sh3 [MIT, 702dac3]
- Ship behind feature flags to decouple deployment from release — addyosmani:sh4 [MIT, 702dac3]
- Roll back immediately if error rate increases more than 2x baseline — addyosmani:sh6 [MIT, 702dac3]
- Do not deploy without a rollback plan — addyosmani:sh9 [MIT, 702dac3]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
