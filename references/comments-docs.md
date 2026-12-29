# Comments & docs

Comment the why not the what; docs kept in sync with code.

**1 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 1 — refocus (fix before review)

- Require a nearby non-empty invariant justification for each non-const assertion — dmmulroy:require-safety-comment-type-assertion [MIT, 63dbb09]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
