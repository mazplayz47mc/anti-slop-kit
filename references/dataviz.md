# Data viz (gap)

No licensed source found; prefer real data, honest axes, one story per chart.

**5 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Hero-metric template of big number, small label, supporting stats and accent is refused — impeccable:R2 [Apache-2.0, 814eac1]
- Draw charts only from real data at a size where they can be read — frontend-slop-guard:t18-2 [MIT, 7bbcd0a]
- Never present illustrative numbers as if they were real — frontend-slop-guard:t18-3 [MIT, 7bbcd0a]

## Tier 1 — refocus (fix before review)

- Sparklines, progress rings and soft-shadowed rounded rectangles standing in for content are refused — impeccable:R10 [Apache-2.0, 814eac1]
- Avoid the default treatment of a big number with a small label, supporting stats and a gradient accent — anthropics-fd:fd1 [Apache-2.0, 719bc4d]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
