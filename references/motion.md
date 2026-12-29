# Motion

No bounce/elastic/pulse/marquee by default; animate only what the user must notice.

**14 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Every animation has a prefers-reduced-motion: reduce fallback — hallmark:floor-7 [MIT, 04977e1]
- Non-essential motion stops under prefers-reduced-motion; motion over 5 seconds has a pause control — miqdadbadjuber:r39 [MIT, 52d3fb0]
- Never use transition: all — hallmark:floor-2 [MIT, 04977e1]
- Never animate width, height, top or left — hallmark:floor-2 [MIT, 04977e1]
- Banned bounce-easing: animate-spin, animate-bounce, bounce/elastic/wobble/jiggle/spring easing — impeccable:D-g1-6 [Apache-2.0, 814eac1]
- Do not animate a blinking text cursor into a hero where nothing can be typed — frontend-slop-guard:t17-3 [MIT, 7bbcd0a]
- Avoid fade-and-slide-up entrances on each section and hover transitions on every card — anthropics-fd:fd7 [Apache-2.0, 719bc4d]

## Tier 1 — refocus (fix before review)

- Respect prefers-reduced-motion by disabling non-essential motion — check-fix-accessibility:a21 [MIT, ad09d33]
- Use only transform and opacity for motion — hallmark:F15 [MIT, 04977e1]
- One reveal at most, none where the theme keeps still, visible by default — hallmark:F16 [MIT, 04977e1]
- One authored motion moment, not scattered effects or identical section fades — impeccable:L5 [Apache-2.0, 814eac1]
- Motion uses exponential ease-out from a visible default — impeccable:L5 [Apache-2.0, 814eac1]
- Restrict pulsing animation to real-time state needing attention — frontend-slop-guard:t3-2 [MIT, 7bbcd0a]

## Tier 2 — craft (polish)

- Each element using Fade Up, Fade In, Floating, Scale, Bounce template animations — miqdadbadjuber:p1-12 [MIT, 52d3fb0]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
