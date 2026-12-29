# Code quality

No implicit any, no console.log in production, no empty catches, explicit types.

**13 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- No console.log debugging statements in production code — addyosmani:sh1 [MIT, 702dac3]

## Tier 1 — refocus (fix before review)

- Existing stylesheets are append-only, imports after the last @import, never below a rule or @tailwind directive — hallmark:F17 [MIT, 04977e1]
- Names must be descriptive and consistent; no temp, data or result without context — addyosmani:cr3 [MIT, 702dac3]
- Could this be done in fewer lines; 1000 lines where 100 suffice is a failure — addyosmani:cr4 [MIT, 702dac3]
- Don't silently delete dead code you are not sure about; ask first — addyosmani:cr21 [MIT, 702dac3]
- Preserve behavior exactly; do not change what the code does — addyosmani:cs1 [MIT, 702dac3]
- Follow project conventions; simplification that breaks consistency is churn — addyosmani:cs2 [MIT, 702dac3]
- Prefer clarity over cleverness when the compact version needs a mental pause — addyosmani:cs3 [MIT, 702dac3]
- Rename generic names like data, result, temp, val to describe the content — addyosmani:cs4 [MIT, 702dac3]
- Reject adjacent eager array filter and map passes, allow lazy iterator pipelines — dmmulroy:no-array-filter-map [MIT, 63dbb09]
- Reject non-spread accumulator copies inside reducers — dmmulroy:no-reduce-accumulator-copy [MIT, 63dbb09]
- Autofix missing blank lines between top-level declarations and around multiline bindings — dmmulroy:require-readable-spacing [MIT, 63dbb09]
- Apply Chesterton's Fence: understand why code exists before removing it — addyosmani:cs6 [MIT, 702dac3]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
