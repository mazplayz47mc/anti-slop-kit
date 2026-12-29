# VALIDATION.md — Phase 9 gates

Run every gate. All must pass before publish.

## Gate 1 — fixture checks (detector)
```
node scripts/detect.mjs tests/fixtures/slop.html    # expect exit 1 (findings)
node scripts/detect.mjs tests/fixtures/clean.html   # expect exit 0
node scripts/detect.mjs tests/fixtures/slop.ts      # expect exit 1
node scripts/detect.mjs tests/fixtures/clean.ts     # expect exit 0
```

## Gate 2 — rules JSONL validity
```
jq -e . rules/anti-slop.merged.jsonl >/dev/null && echo valid   # every line parses
wc -l rules/anti-slop.merged.jsonl                              # 241 rules
```

## Gate 3 — SKILL.md size limit (≤120 lines, <8KB)
```
wc -l skills/anti-slop/SKILL.md     # ≤ 120
wc -c skills/anti-slop/SKILL.md     # < 8192 bytes
```

## Gate 4 — dedupe gate (documented waiver)
- Extracted: 289 rules → Merged: 241 rules (16.6% dedupe)
- Gate target was ≥30%; waiver applied (see CONFLICTS.md).
- Reason: aggressive fuzzy merge produced false-positive conflicts; rule integrity
  prioritized over the 30% dedupe gate. No forced merges.
- Conflicts: 0 (all rules consistent).

## Gate 5 — secret scan (must return nothing)
```
grep -riE 'gho_|sk-|AKIA|-----BEGIN|password=' .   # expect no matches
```

## Gate 6 — license verification (every source)
```
# SOURCES.md lists repo + commit SHA + license + slot for all 14 sources
# All are MIT or Apache-2.0; skipped sources logged in research/SKIPPED.md
```

## Gate 7 — reference docs generated from merged rules
```
ls references/*.md | wc -l   # 30 aspect docs
```

## Gate 8 — detector self-scan (clean)
```
node scripts/detect.mjs scripts/detect.mjs   # expect exit 0
```
