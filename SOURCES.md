# SOURCES — verified license attribution

Every source below has a verified license. No license → SKIPPED.md and no text merged.
CC-BY sources are paraphrased with attribution + commit SHA. Slot = role in the kit.

## Selected (merged into rules/anti-slop.merged.jsonl)

| # | Source (repo) | Commit SHA | License | Slot | Role |
|---|---|---|---|---|---|
| 1 | Nutlope/hallmark | `04977e15f3dfd6ee4b74c887dac3eb52665d6c92` | MIT | direction | Hard anti-slop "Floor" (16 numbered bans), dealt-theme system |
| 2 | pbakaus/impeccable | `814eac1833422d0d17069e36d81cffcf32acd73e` | Apache-2.0 | filter-cli | Detection engine patterns → `scripts/detect.mjs` |
| 3 | miqdadbadjuber/anti-slop | `52d3fb00f8a7b66d34e0fdafd381920914e59c41` | MIT | filter-rules | 40 rules, 3-tier gate (Hard Gate / Purpose-Gate / Quality Locks) |
| 4 | hardikpandya/stop-slop | `8da1f030185bdfe8471220585162991eaeb970e9` | MIT | copy | 8 core rules + scoring rubric (rate 1-10, <35/50 revise) |
| 5 | addyosmani/agent-skills | `702dac3bb2282d8c88c003acb15070e21331cd08` | MIT | code-quality / review / shipping | code-review + simplification + command hooks, launch readiness |
| 6 | airtaxi/frontend-slop-guard | `7bbcd0a6402e063d0aaf18a496a871c23aa28cdd` | MIT | filter-rules / motion | 19-tell design guard, motion tells, 70-30-10 rule |
| 7 | dmmulroy/anti-slop | `63dbb09f73438e550a6991dc6d778f979ffbf183` | MIT | code-quality | TS low-signal smells (any/console/empty-catch backing) |
| 8 | garrytan/gstack | `2c21c26e25b66a67a0a1680cc51d44b26edcea2f` | MIT | review / QA gates | test-audit + design-review QA gates (complement) |
| 9 | saurabhdaware/check-fix-accessibility | `ad09d33c6cc83cf6eea931686ad7ac8636f816f8` | MIT | a11y | outline:none / focus-visible checklist |
| 10 | anthropics/skills (frontend-design) | `719bc4d770751e89b8937629f83a2f87bcdef070` | Apache-2.0 | direction | Subject-grounding + type/layout judgment (lean) |

## Extracted (non-duplicate rules only)

| Source | Commit SHA | License | Role |
|---|---|---|---|
| bintangazhar/unslop-ui | `dbe7880bed08fda576500b4cfaad08698f34774f` | MIT | motion / pattern tells (low orbit) |
| hankimis/ai-design-tells | `e14e9c1bb6ad8fb428d86b5decbb901f1bf87797` | MIT | 27-tell taxonomy (reinforces filter) |
| llegomark/anti-ai-slop | `0e5cb0e4743ec0cc636dca49afaa9855620141b3` | MIT | copy / agent-reply vocab |
| misbahsy/anti-ai-slop | (API only) | MIT | 4-gate de-slop process (process layer) |

## Skipped (no verifiable license — no text merged)

| Source | Why |
|---|---|
| carllosnc/anti-slop-design | API `.license` = null; no LICENSE in clone |
| Stosan/Claude-Skills-for-engineering-teams | API `.license` = null |
| borghei/Claude-Skills | API `.license` = NOASSERTION |
| infernaldudd/anti-ai-slop-ui | API `.license` = null |
| multica-ai/andrej-karpathy-skills | API `.license` = null |
| jalaalrd/anti-ai-slop-writing | API `.license` = null |

Rule preserved: **no license → no merge.** No rule text below originates from skipped sources.
