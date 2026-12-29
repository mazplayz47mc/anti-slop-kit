# AGENTS.md — anti-slop-kit

Project: deterministic anti-"AI slop" kit (router skill + aspect references +
CLI detector) for Claude Code, OpenCode, Codex, Cursor.

## Repo layout
- `skills/anti-slop/SKILL.md` — always-loaded router (≤120 lines, <8KB)
- `references/*.md` — on-demand aspect references (28 aspects, 241 rules)
- `rules/anti-slop.merged.jsonl` — canonical merged ruleset (JSONL)
- `scripts/detect.mjs` — deterministic CLI detector (no LLM, no network)
- `commands/*.md` — command hooks (detect, review)
- `docs/*.md` — install + validation + agent guidance
- `SOURCES.md` — verified license attribution (repo + SHA + license + slot)
- `LICENSE` — MIT (kit code)

## Three layers (never two tools in the same layer)
1. Direction — `skills/anti-slop/SKILL.md`, `references/*`
2. Filter — `rules/anti-slop.merged.jsonl`, `scripts/detect.mjs`
3. Process — `references/process.md`, `references/shipping.md`, `commands/review.md`

## How to run detection
```
node scripts/detect.mjs <path|glob> [--json] [--quiet]
```
Exit 0 = clean, 1 = findings, 2 = usage error.

## Attribution
Every rule carries `source`, `id`, `license`, `commit`. All sources verified
MIT or Apache-2.0. See `SOURCES.md`. No unlicensed source text merged.
