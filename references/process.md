# Process

Tests first, review before merge, one idea per commit, ship only when ready.

**7 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- First non-empty line of CSS source is the Hallmark stamp, then critique line, then waivers — hallmark:floor-15 [MIT, 04977e1]
- Run sloplint --render before handing back and fix every FAIL — hallmark:floor-16 [MIT, 04977e1]
- Before creating any asset without explicit instructions, ask or use a clear placeholder — miqdadbadjuber:r23 [MIT, 52d3fb0]
- Run or build the app and click through every interactive element before declaring done — miqdadbadjuber:r35 [MIT, 52d3fb0]
- Load style direction from DESIGN.md or explicit brand guidance before building UI — miqdadbadjuber:r37 [MIT, 52d3fb0]

## Tier 1 — refocus (fix before review)

- Every brief requirement present and findable within seconds — impeccable:L9 [Apache-2.0, 814eac1]
- Write a one-line reason for every major visual decision or revisit it — miqdadbadjuber:r31 [MIT, 52d3fb0]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
