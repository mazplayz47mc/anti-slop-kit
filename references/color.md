# Color & contrast

WCAG AA contrast, no raw hex outside tokens, no meaning by colour alone.

**15 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- On colored surfaces tint secondary text from that hue; never gray — impeccable:L1 [Apache-2.0, 814eac1]
- Do not reach for purple, violet or cyan-on-dark unless the brand owns them — hallmark:floor-11 [MIT, 04977e1]
- Declare elevation once: border or shadow, not a 1px border under a wide soft shadow — impeccable:L2 [Apache-2.0, 814eac1]
- Give shadows a vertical offset and a soft blur and keep them neutral — frontend-slop-guard:t13-1 [MIT, 7bbcd0a]
- Banned gray text (text-gray/slate/zinc/neutral/stone) paired with chromatic background — impeccable:D-g1-4 [Apache-2.0, 814eac1]
- Do not use a saturated radial gradient fading to transparent behind a hero — frontend-slop-guard:t13-2 [MIT, 7bbcd0a]

## Tier 1 — refocus (fix before review)

- Follow the 70-30-10 color rule of neutral, secondary and accent — frontend-slop-guard:t2-1 [MIT, 7bbcd0a]
- Hard offset shadows (box-shadow 4px 4px 0) outside a neobrutalist world are refused — impeccable:R9 [Apache-2.0, 814eac1]
- Shadow must support visual hierarchy, not make every element float — miqdadbadjuber:r12 [MIT, 52d3fb0]
- Light or dark image picked by category instead of the physical use scene is refused — impeccable:R16 [Apache-2.0, 814eac1]
- Blue-to-purple, cyan, purple-to-pink gradients as primary colors are forbidden as default without purpose — miqdadbadjuber:r01 [MIT, 52d3fb0]
- Dark mode must be chosen by brand identity, not because dark looks tech — miqdadbadjuber:r21 [MIT, 52d3fb0]
- Avoid the warm cream background with high-contrast serif and terracotta accent cluster — anthropics-fd:fd-cal1 [Apache-2.0, 719bc4d]
- Avoid near-black background with a single bright acid-green or vermilion accent — anthropics-fd:fd-cal2 [Apache-2.0, 719bc4d]
- Limit the active palette to 2-3 core colors plus 1 accent — miqdadbadjuber:r29 [MIT, 52d3fb0]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
