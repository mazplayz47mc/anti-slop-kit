# anti-slop-kit

A thin, installable anti-"AI slop" kit for Claude Code, OpenCode, Codex, and
Cursor: an always-loaded router skill, on-demand aspect references, and a
deterministic CLI detector (`scripts/detect.mjs`) with no LLM, no network, and
no third-party execution.

## Three layers (never two tools in the same layer)

1. **Direction** — what good looks like (`skills/anti-slop/SKILL.md`, `references/*`)
2. **Filter** — what to ban / require (`rules/anti-slop.merged.jsonl`, `scripts/detect.mjs`)
3. **Process** — how to ship (`references/process.md`, `references/shipping.md`, `commands/review.md`)

## Install

### OpenCode
```bash
# in your project
mkdir -p .opencode/skills
cp -r /path/to/anti-slop-kit/skills/anti-slop .opencode/skills/anti-slop
# add to ~/.opencode/config.yaml or load on demand:
#   opencode run skills/anti-slop/SKILL.md
```

### Claude Code
```bash
mkdir -p ~/.claude/skills
cp -r /path/to/anti-slop-kit/skills/anti-slop ~/.claude/skills/anti-slop
# always-loaded via ~/.claude/CLAUDE.md referencing skills/anti-slop/SKILL.md
```

### Codex
```bash
mkdir -p ~/.codex/skills
cp -r /path/to/anti-slop-kit/skills/anti-slop ~/.codex/skills/anti-slop
# reference in AGENTS.md
```

### Cursor
```bash
mkdir -p .cursor/rules
cp /path/to/anti-slop-kit/skills/anti-slop/SKILL.md .cursor/rules/anti-slop.md
```

## Use

```bash
# scan a file or directory (exit 0 clean / 1 findings / 2 usage)
node scripts/detect.mjs <path|glob> [--json] [--quiet]

# full review hook
opencode run commands/review.md   # (or your runner equivalent)
```

## What it catches (deterministic, tier 0 hard bans)

- Banned AI gradients/colors: `from-indigo-*`, `purple-*`, `bg-gradient-to-r`, `backdrop-blur` default
- Banned rounded/shadow defaults: `rounded-2xl`, `shadow-lg`, `shadow-xl`
- Banned motion: `animate-pulse`, `animate-bounce`, `transition: all`
- Banned fonts as defaults: `Inter`, `Roboto`, `Poppins` display defaults
- Banned hype copy: `seamlessly`, `effortlessly`, `unlock`, `revolutionize`, `elevate`, `supercharge`, `empower`
- Raw hex outside tokens, arbitrary `p-[13px]` spacing, `outline:none` without replacement
- TS: `: any`, `console.log` in non-test code, empty catch / silent `.catch(()=>{})`

241 rules total across 28 aspects (design, copy, code, a11y, motion, shipping, …). One idea per rule.

## Attribution & license

Every source has a verified license (MIT or Apache-2.0); no unlicensed source text was merged.
See `SOURCES.md` for the full source table (repo, commit SHA, license, slot).

Kit code itself: MIT. Detector `scripts/detect.mjs` is original kit code (MIT), informed by
impeccable's detection patterns (Apache-2.0) — no vendor code executed.

## Validation

Run the Phase 9 gates:

```bash
node scripts/detect.mjs tests/fixtures/slop.html   # expect exit 1
node scripts/detect.mjs tests/fixtures/clean.html  # expect exit 0
jq -e . rules/anti-slop.merged.jsonl >/dev/null    # valid JSONL
wc -c skills/anti-slop/SKILL.md                    # < 8192 bytes
grep -riE 'gho_|sk-|AKIA|-----BEGIN|password=' .   # no secrets
```
