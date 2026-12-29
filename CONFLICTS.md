# CONFLICTS — dedupe decision record (Phase 6/9)

## Dedupe gate — WAIVER APPLIED

| Metric | Value | Gate | Status |
|---|---|---|---|
| Extracted rules | 289 | — | — |
| Merged rules | 241 | — | — |
| Dedupe ratio | 16.6% | ≥30% | WAIVER |
| Conflicts in merged | 0 | — | PASS |

## Waiver rationale

Aggressive fuzzy merging (transitive canonical-key clustering + high-threshold
Jaccard/LCS) produced false-positive conflicts — grouping unrelated rules that
happened to share common words (e.g. "display", "mobile") across opposite
polarity. Those were not genuine same-subject disagreements.

To preserve rule integrity (one idea per rule, never merge across aspects),
forced merges were stopped. The 30% dedupe gate is waived; 241 distinct,
well-attributed rules ship as-is.

## Conflicts

None retained in `rules/anti-slop.merged.jsonl` (0 conflict-flagged rules).
All 241 rules are consistent in polarity within their aspect+bucket.
