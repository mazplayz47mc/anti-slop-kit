# Product authenticity

Real data and screenshots, no invented metrics/testimonials/logo walls.

**6 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Claims and configuration come from supplied truth; label illustrative values honestly — impeccable:C5 [Apache-2.0, 814eac1]
- Fabricating content that looks realistic (fake testimonials, invented features, ghost links) is forbidden — hallmark:floor-8 [MIT, 04977e1]
- Numbers and statistics without a real source are forbidden — miqdadbadjuber:r17 [MIT, 52d3fb0]
- AI avatars, random names, random job titles and fictional reviews are forbidden — miqdadbadjuber:r18 [MIT, 52d3fb0]
- Inventing security, compliance or performance claims without real evidence is forbidden — miqdadbadjuber:r36 [MIT, 52d3fb0]

## Tier 1 — refocus (fix before review)

- Building a visual that mimics another product like Linear, Vercel or Stripe without being asked is forbidden — miqdadbadjuber:r30 [MIT, 52d3fb0]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
