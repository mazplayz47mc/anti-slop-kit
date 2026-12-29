# Responsive / mobile

Tap targets ≥44px, no horizontal overflow, perfect mobile layout.

**5 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Button sizes meet the minimum tap target of 44px — miqdadbadjuber:r3 [MIT, 52d3fb0]
- Use overflow-x: clip on both html and body, never hidden or 100vw — hallmark:floor-4 [MIT, 04977e1]
- Mobile layout must be perfect with no horizontal overflow — miqdadbadjuber:r3 [MIT, 52d3fb0]

## Tier 1 — refocus (fix before review)

- Layout works at 200 percent zoom with no horizontal scrolling at 320px — check-fix-accessibility:a22 [MIT, ad09d33]
- Test real copy at every breakpoint and fix overflow — impeccable:L4 [Apache-2.0, 814eac1]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
