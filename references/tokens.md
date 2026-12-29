# Design tokens

All colour, font, radius and spacing values go through declared tokens.

**4 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Every colour and font goes through a token declared at :root — hallmark:floor-1 [MIT, 04977e1]

## Tier 1 — refocus (fix before review)

- Theme text selection, caret, scrollbars, focus rings, underline offset and tabular numerals from the palette — impeccable:L7 [Apache-2.0, 814eac1]
- Banned hex/rgb/hsl/oklch color not in the DESIGN.md allowed palette (design-system-color) — impeccable:D-g6-1 [Apache-2.0, 814eac1]
- Banned arbitrary font-size or clamp endpoint off the DESIGN.md scale — impeccable:D-g6-2 [Apache-2.0, 814eac1]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
