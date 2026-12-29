# Typography

One typeface family, a clamped scale, readable line lengths, no eyebrows or display-face defaults.

**25 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Never one italic word inside a roman heading — hallmark:floor-3 [MIT, 04977e1]
- Display heads carry overflow-wrap: break-word and min-width: 0 — hallmark:floor-5 [MIT, 04977e1]
- Kicker or eyebrow above a heading is banned — hallmark:floor-9 [MIT, 04977e1]
- Labels, captions, table heads, tags and nav links are the body face, a step smaller, sentence case, untracked — hallmark:floor-9 [MIT, 04977e1]
- Banned gradient text via background-clip:text or bg-clip-text — impeccable:R6 [Apache-2.0, 814eac1]
- Banned overused display fonts including Inter, Roboto, Open Sans, Lato, Montserrat, Arial, Helvetica, Fraunces, Geist, Space Grotesk as defaults — impeccable:R12 [Apache-2.0, 814eac1]
- Never fill text with a gradient; emphasize it with weight or size — frontend-slop-guard:t1-2 [MIT, 7bbcd0a]
- Use the // decoration only in real code and comments, never as heading decoration — frontend-slop-guard:t7-5 [MIT, 7bbcd0a]
- Do not accent just a single word or phrase in a headline with italic, bold or color — anthropics-fd:fd5 [Apache-2.0, 719bc4d]
- Do not use all caps for labels — anthropics-fd:fd5 [Apache-2.0, 719bc4d]
- Do not add unnecessary typographic labels above content — anthropics-fd:fd5 [Apache-2.0, 719bc4d]

## Tier 1 — refocus (fix before review)

- Use two typeface families at most (three with one outlier role) — hallmark:F15 [MIT, 04977e1]
- Body type 16px or more — hallmark:F15 [MIT, 04977e1]
- Hero headline one colour and one weight — hallmark:F16 [MIT, 04977e1]
- Body measure 65-75ch, display max 6rem, tracking floor -0.04em — impeccable:L4 [Apache-2.0, 814eac1]
- Tracking stops at -0.04em, usually -0.02 to -0.03em reads better — impeccable:C1 [Apache-2.0, 814eac1]
- Use one typeface family or two clearly distinct families — anthropics-fd:fd2 [Apache-2.0, 719bc4d]
- Default to line lengths of less than 80 characters — anthropics-fd:fd4 [Apache-2.0, 719bc4d]
- Section numbers (01 / 02 / 03) unless sequence carries information — impeccable:R4 [Apache-2.0, 814eac1]
- Monospace as a technical costume rather than for code, data or measurement is refused — impeccable:R11 [Apache-2.0, 814eac1]
- Large monospace fonts for terminal aesthetics and uppercase labels with wide letter-spacing are forbidden by default — miqdadbadjuber:r06 [MIT, 52d3fb0]
- Choose a font deliberately to match context and mood, not the default Inter or system font — miqdadbadjuber:r06 [MIT, 52d3fb0]
- Set hero headlines in roman or a non-serif display face unless genuinely editorial — frontend-slop-guard:t7-2 [MIT, 7bbcd0a]
- Number sections only when the sequence itself is information — frontend-slop-guard:t15-2 [MIT, 7bbcd0a]
- Choose typefaces deliberately, not the default families you would reach for — anthropics-fd:fd3 [Apache-2.0, 719bc4d]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
