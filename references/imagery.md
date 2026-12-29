# Imagery

Real photos/screenshots, meaningful alt text, no generic placeholder illustrations.

**12 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Unicode glyphs or emoji standing in for icons are banned — hallmark:floor-11 [MIT, 04977e1]
- Never a hand-drawn browser or OS window — hallmark:floor-11 [MIT, 04977e1]
- Geometric masks approximating an organic photographic contour are banned — impeccable:R14 [Apache-2.0, 814eac1]
- Use real illustration or none; no sketch-style SVG scenes or feTurbulence grain — impeccable:C3 [Apache-2.0, 814eac1]
- repeating-linear-gradient stripes and two-axis grids need a real canvas or measuring tool underneath — impeccable:C4 [Apache-2.0, 814eac1]
- Keep backgrounds as plain surfaces; grids only on a real canvas — frontend-slop-guard:t16-1 [MIT, 7bbcd0a]
- Do not use repeating diagonal or horizontal stripes as surface texture — frontend-slop-guard:t16-2 [MIT, 7bbcd0a]
- Use real artwork or a photograph for a hero-sized visual, not primitives — frontend-slop-guard:t19-1 [MIT, 7bbcd0a]
- Do not use sketch-style SVG doodles or feTurbulence grain — frontend-slop-guard:t19-2 [MIT, 7bbcd0a]

## Tier 1 — refocus (fix before review)

- When you need an icon use one consistent SVG or icon-font set with one stroke and weight — frontend-slop-guard:t5-2 [MIT, 7bbcd0a]
- A fake terminal window as the hero or feature visual is forbidden — miqdadbadjuber:r05 [MIT, 52d3fb0]

## Tier 2 — craft (polish)

- Generic AI icons Sparkle, Star, Magic, Lightning, Diamond, Cube, Robot, AI Orb — miqdadbadjuber:p1-21 [MIT, 52d3fb0]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
