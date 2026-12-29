# Interaction states

Loading, empty, error, focus and disabled states all designed.

**4 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Every data-displaying UI must have empty, loading and error states — miqdadbadjuber:r27 [MIT, 52d3fb0]
- Distinct hover, active and disabled states, never color alone — miqdadbadjuber:r39 [MIT, 52d3fb0]

## Tier 1 — refocus (fix before review)

- Check states: hover, disabled, loading, error, empty plus working controls and keyboard focus — impeccable:L6 [Apache-2.0, 814eac1]

## Tier 2 — craft (polish)

- Happy path only design with no empty, loading or error state — miqdadbadjuber:p1-29 [MIT, 52d3fb0]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
