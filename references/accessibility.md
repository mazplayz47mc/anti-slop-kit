# Accessibility (design)

Visible focus states, meaningful alt text, skip links, no colour-alone state.

**15 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Body and placeholder text contrast at least 4.5:1, large text at least 3:1 — impeccable:L1 [Apache-2.0, 814eac1]
- Light grey text on grey background is forbidden — miqdadbadjuber:r25 [MIT, 52d3fb0]
- All interactive elements must be reachable and operable by keyboard — miqdadbadjuber:r32 [MIT, 52d3fb0]
- Meaningful images have alt; decorative images use alt equal empty — miqdadbadjuber:r39 [MIT, 52d3fb0]
- user-scalable=no or maximum-scale=1 in the viewport meta is forbidden — miqdadbadjuber:r39 [MIT, 52d3fb0]

## Tier 1 — refocus (fix before review)

- One descriptive and unique page title per page — check-fix-accessibility:a1 [MIT, ad09d33]
- Use main, nav, header, footer, aside landmarks with one main per page — check-fix-accessibility:a2 [MIT, ad09d33]
- Headings in logical order h1 to h3 with no skips — check-fix-accessibility:a3 [MIT, ad09d33]
- Use button for actions and a href for navigation, not div or span — check-fix-accessibility:a5 [MIT, ad09d33]
- Every mouse action has a keyboard path — check-fix-accessibility:a8 [MIT, ad09d33]
- Modals and dialogs trap focus inside until closed and return focus to trigger — check-fix-accessibility:a9 [MIT, ad09d33]
- Provide a skip link to main content that is visible on focus — check-fix-accessibility:a10 [MIT, ad09d33]
- Every form control has an associated label; placeholder is not the label — check-fix-accessibility:a11 [MIT, ad09d33]
- Do not convey information or state by color alone — check-fix-accessibility:a20 [MIT, ad09d33]
- Touch targets at least 44 by 44 CSS pixels — check-fix-accessibility:a23 [MIT, ad09d33]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
