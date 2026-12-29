# command: detect

Run the deterministic anti-slop detector on a path.

Usage:
  opencode run commands/detect.md --path <file|dir> [--json] [--quiet]

Behavior:
  - node scripts/detect.mjs <path> [--json] [--quiet]
  - Exit 0 = clean, 1 = findings, 2 = usage error
  - No LLM, no network, pure regex/static text matching

Rules (tier 0 hard bans): D01-D17 (gradients, colors, fonts, motion, shadow,
hype copy, raw hex, arbitrary spacing, outline:none, focus-visible).
Rules (tier 1 code): C01-C03 (`any`, console.log, empty catch).

Example:
  opencode run commands/detect.md --path src/ --json
