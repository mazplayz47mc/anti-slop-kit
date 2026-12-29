# Testing

Tests exist and pass; review the tests before reviewing the code.

**1 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 1 — refocus (fix before review)

- Reject Vitest and Jest mock, doMock and unstable_mockModule calls — dmmulroy:no-module-mocking [MIT, 63dbb09]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
