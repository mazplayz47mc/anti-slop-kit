# Accessibility (code)

focus-visible on interactive elements, outline never removed without replacement, ARIA labels.

**4 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Every interactive element has :focus-visible appearing instantly — hallmark:floor-6 [MIT, 04977e1]
- Removing the focus outline with outline:none or outline:0 without a replacement is forbidden — miqdadbadjuber:r32 [MIT, 52d3fb0]
- Never remove the focus outline without replacing it with a clear custom style — check-fix-accessibility:a6 [MIT, ad09d33]

## Tier 1 — refocus (fix before review)

- Build to a quality floor: responsive to mobile, visible keyboard focus, reduced motion respected — anthropics-fd:fd-build [Apache-2.0, 719bc4d]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
