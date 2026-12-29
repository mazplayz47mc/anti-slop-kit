# Type discipline

Type every boundary, no `any`, no silent assertions, unknowns handled at the edge.

**10 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 1 — refocus (fix before review)

- Question gratuitous any, unknown, optional and casts that paper over an unclear invariant — addyosmani:cr9 [MIT, 702dac3]
- Reject nested as or angle-bracket assertions that fabricate evidence — dmmulroy:no-chained-type-assertions [MIT, 63dbb09]
- Reject known expressions flowing into explicit unknown, object or open-dictionary targets — dmmulroy:no-known-value-widening [MIT, 63dbb09]
- Reject unknown and unions containing it on function inputs — dmmulroy:no-object-parameters [MIT, 63dbb09]
- Require boundary parsing instead of ad hoc typeof narrowing — dmmulroy:no-runtime-typeof [MIT, 63dbb09]
- Disallow functions whose explicit return contract is unknown or Promise of unknown — dmmulroy:no-unknown-returns [MIT, 63dbb09]
- Reject immutable local flows that widen known evidence and assert it back — dmmulroy:no-widen-then-assert [MIT, 63dbb09]
- Parse the value at its boundary and return a named domain type instead of unknown — dmmulroy:intent-unknown-returns [MIT, 63dbb09]
- Reject input as object as User chains that fabricate inferred evidence — dmmulroy:no-chained-type-assertions-ex [MIT, 63dbb09]
- Reject if typeof input equals string narrowing without boundary parsing — dmmulroy:no-runtime-typeof-ex [MIT, 63dbb09]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
