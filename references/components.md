# Components

Consistent, labelled controls; no identical three-card grids, no fingernail bars.

**15 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Every enabled interactive element shows cursor:pointer; disabled shows cursor:not-allowed — miqdadbadjuber:r39 [MIT, 52d3fb0]
- Actions are button, navigation is a href; no clickable div or span — miqdadbadjuber:r39 [MIT, 52d3fb0]
- Never decorative status dots — hallmark:floor-10 [MIT, 04977e1]
- A bar down one side of a rounded box (side stripe) is banned in any color or state — impeccable:R8 [Apache-2.0, 814eac1]
- Every interactive element must have a real behavior or be removed — miqdadbadjuber:r26 [MIT, 52d3fb0]
- Buttons and links that do nothing are forbidden — miqdadbadjuber:r26 [MIT, 52d3fb0]
- Placebo controls that only fire a toast without performing the promised action are forbidden — miqdadbadjuber:r26 [MIT, 52d3fb0]
- Do not use a small rounded-square icon tile stacked above every heading — frontend-slop-guard:t12-2 [MIT, 7bbcd0a]
- Do not put both a 1px hairline border and a wide diffuse shadow on every card — frontend-slop-guard:t14-1 [MIT, 7bbcd0a]

## Tier 1 — refocus (fix before review)

- Card radii 12-16px; pills for small controls — impeccable:C2 [Apache-2.0, 814eac1]
- Modals for tasks needing neither interruption nor protected focus are refused — impeccable:R5 [Apache-2.0, 814eac1]
- Glass and blur as decoration rather than a specific effect are refused — impeccable:R7 [Apache-2.0, 814eac1]
- Avoid the SaaS-card kit of identical rounded cards with one radius and the same soft grey shadow — miqdadbadjuber:r11 [MIT, 52d3fb0]
- Add a status badge only when the value actually changes — frontend-slop-guard:t3-1 [MIT, 7bbcd0a]

## Tier 2 — craft (polish)

- Copy-paste feature cards identical in size, height, icon, layout and padding — miqdadbadjuber:p1-8 [MIT, 52d3fb0]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
