# Architecture

Clear boundaries, no duplication, no conditionals bolted on, typed models.

**3 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Implementing or altering UI features via an external script that rewrites source or CSS is forbidden — miqdadbadjuber:r33 [MIT, 52d3fb0]

## Tier 1 — refocus (fix before review)

- A new conditional bolted onto an unrelated flow is a design smell, not a nit — addyosmani:cr6 [MIT, 702dac3]
- Repeated conditionals on the same shape signal a missing model or dispatcher — addyosmani:cr7 [MIT, 702dac3]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
