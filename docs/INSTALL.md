# INSTALL.md — anti-slop-kit install

Prerequisites: Node.js (for `scripts/detect.mjs`). No `npm install`, no `npx`,
no third-party scripts.

## OpenCode
```bash
mkdir -p .opencode/skills
cp -r <kit>/skills/anti-slop .opencode/skills/anti-slop
# Load on demand:
opencode run .opencode/skills/anti-slop/SKILL.md
# Always-loaded: reference in your project AGENTS.md / ~/.opencode config
```

## Claude Code
```bash
mkdir -p ~/.claude/skills
cp -r <kit>/skills/anti-slop ~/.claude/skills/anti-slop
# Add to ~/.claude/CLAUDE.md:
#   - Always load: skills/anti-slop/SKILL.md
```

## Codex
```bash
mkdir -p ~/.codex/skills
cp -r <kit>/skills/anti-slop ~/.codex/skills/anti-slop
# Reference in AGENTS.md
```

## Cursor
```bash
mkdir -p .cursor/rules
cp <kit>/skills/anti-slop/SKILL.md .cursor/rules/anti-slop.md
```

## Verify
```bash
node <kit>/scripts/detect.mjs <kit>/scripts/detect.mjs   # self-scan, expect 0
node <kit>/scripts/detect.mjs --help                     # usage, exit 0
```
