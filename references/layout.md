# Layout & grid

Capped centred containers, minmax tracks, no horizontal overflow, no card-in-card.

**14 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Image-bearing grid tracks use minmax(0, 1fr) — hallmark:floor-5 [MIT, 04977e1]
- Never nest a card inside a card — hallmark:floor-11 [MIT, 04977e1]
- Hero headline, one sentence and primary action all visible at 1280x800 without scrolling — hallmark:floor-12 [MIT, 04977e1]
- Container is capped and centred: at 1920 gutters grow, measure and grids do not — hallmark:floor-14 [MIT, 04977e1]
- Same-size icon+heading+text card grids as page structure are a refused default — impeccable:R1 [Apache-2.0, 814eac1]
- Nested cards are always wrong — impeccable:R1 [Apache-2.0, 814eac1]

## Tier 1 — refocus (fix before review)

- One primary button style, one container width, one column gap below the hero, one radius per nesting level — hallmark:F14 [MIT, 04977e1]
- Never more centred heading groups than left-aligned ones — hallmark:F14 [MIT, 04977e1]
- Align every element to a grid or flex baseline — frontend-slop-guard:t6-1 [MIT, 7bbcd0a]
- AI template layouts like Hero + 3 cards or Hero + 6 features are forbidden — miqdadbadjuber:r05 [MIT, 52d3fb0]
- How It Works always in 3 steps with round icons and numbers is forbidden — miqdadbadjuber:r05 [MIT, 52d3fb0]
- Bento-grid mosaic as the default section layout is forbidden — miqdadbadjuber:r05 [MIT, 52d3fb0]

## Tier 2 — craft (polish)

- Monotonous layout of hero, subtitle, 2 CTAs, screenshot, feature grid, testimonials, FAQ, CTA, footer — miqdadbadjuber:p1-7 [MIT, 52d3fb0]
- Nested boxes stacking three or four containers for one title and one line — miqdadbadjuber:p1-9 [MIT, 52d3fb0]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
