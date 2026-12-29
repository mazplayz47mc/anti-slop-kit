# Spacing

Use the spacing scale; no arbitrary p-[13px]-style utilities.

**2 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 1 — refocus (fix before review)

- Spacing gives tight groups and generous separation, more space above a heading than below it — impeccable:L3 [Apache-2.0, 814eac1]
- Banned monotonous-spacing: a single padding/margin/gap value used over 60% of the time with three or fewer unique values — impeccable:D-g6-4 [Apache-2.0, 814eac1]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
