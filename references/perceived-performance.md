# Perceived performance

No fake liveliness, honest loading states, no fake cursor.

**5 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Content is visible with scripting off — hallmark:floor-7 [MIT, 04977e1]
- Every img, video and iframe has width and height or aspect-ratio — miqdadbadjuber:r40 [MIT, 52d3fb0]
- Hero image is an img in HTML, never loading=lazy, with fetchpriority=high — miqdadbadjuber:r40 [MIT, 52d3fb0]
- No render-blocking third-party script in head; non-critical scripts defer or async — miqdadbadjuber:r40 [MIT, 52d3fb0]
- Never report a Lighthouse score or Web Vitals number that was not measured — miqdadbadjuber:r40 [MIT, 52d3fb0]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
