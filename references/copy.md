# Copy & UX writing

Concrete words, no hype or passive voice, one idea per sentence, honest claims only.

**45 rules** across tiers 0 (hard ban) → 2 (craft). Source: merged ruleset (rules/anti-slop.merged.jsonl). One idea per rule.

## Tier 0 — hard bans (block ship)

- Banned marketing buzzwords: streamline your, empower your, supercharge your, unleash your, best-in-class, world-class, enterprise-grade — impeccable:D-g3-1 [Apache-2.0, 814eac1]
- Banned em-dash overuse above the em-dash floor in body text — impeccable:D-g3-3 [Apache-2.0, 814eac1]
- Banned aphoristic cadence of 3+ Not-X / Just constructions — impeccable:D-g3-4 [Apache-2.0, 814eac1]
- Never middle-dot-joined meta strings — hallmark:floor-10 [MIT, 04977e1]
- Never arrows glued to link text — hallmark:floor-10 [MIT, 04977e1]
- About 80 words on any one screen — hallmark:floor-13 [MIT, 04977e1]
- Em dash character is forbidden in any text the agent writes — miqdadbadjuber:r2 [MIT, 52d3fb0]
- FAQ containing template questions not specific to the product is forbidden — miqdadbadjuber:r28 [MIT, 52d3fb0]
- Do not use banned words Elevate, Seamless, Next-Generation, Supercharge, Unleash, Empower, Revolutionise — miqdadbadjuber:r16 [MIT, 52d3fb0]
- Do not use the middle dot (U+00B7) as an all-purpose decorative separator — frontend-slop-guard:t11-1 [MIT, 7bbcd0a]

## Tier 1 — refocus (fix before review)

- Copy uses the product's own language; controls name their action — impeccable:L8 [Apache-2.0, 814eac1]
- Errors name both problem and recovery — impeccable:L8 [Apache-2.0, 814eac1]
- Write only copy that helps the user decide what to do on the screen — frontend-slop-guard:t8-1 [MIT, 7bbcd0a]
- Cut filler phrases, throat-clearing openers, emphasis crutches and all adverbs — stop-slop:c1 [MIT, 8da1f03]
- Break formulaic structures like binary contrasts, negative listings and dramatic fragmentation — stop-slop:c2 [MIT, 8da1f03]
- Use active voice with a human subject doing something — stop-slop:c3 [MIT, 8da1f03]
- Avoid inanimate objects performing human actions — stop-slop:c3 [MIT, 8da1f03]
- Be specific; no vague declaratives or lazy extremes like every, always, never — stop-slop:c4 [MIT, 8da1f03]
- Put the reader in the room; you beats people, specifics beat abstractions — stop-slop:c5 [MIT, 8da1f03]
- Vary rhythm and mix sentence lengths; two items beat three — stop-slop:c6 [MIT, 8da1f03]
- Trust readers: state facts directly, skip softening and hand-holding — stop-slop:c7 [MIT, 8da1f03]
- Cut quotables; if it sounds like a pull-quote, rewrite it — stop-slop:c8 [MIT, 8da1f03]
- Paragraph ends with a punchy one-liner? vary it — stop-slop:q7 [MIT, 8da1f03]
- Vague declarative like the implications are significant? name the specific implication — stop-slop:q9 [MIT, 8da1f03]
- Meta-joiners like the rest of this essay? delete them — stop-slop:q11 [MIT, 8da1f03]
- Name things by what users understand, not by how the system is built — anthropics-fd:fd-write [Apache-2.0, 719bc4d]
- Use active voice with CTAs that say exactly what happens when used — anthropics-fd:fd-write [Apache-2.0, 719bc4d]
- Keep an action name the same through the whole flow — anthropics-fd:fd-write [Apache-2.0, 719bc4d]
- Headline of seven words or fewer (50 characters), one sentence of twelve words or fewer — hallmark:F16 [MIT, 04977e1]
- Use a rebuttal or contrast line at most once per page — frontend-slop-guard:t10-3 [MIT, 7bbcd0a]
- Do not append a right arrow to link and button text — anthropics-fd:fd-cal5 [Apache-2.0, 719bc4d]
- Get Started, Learn More, Try Now, Explore, Discover as default CTAs are forbidden — miqdadbadjuber:r15 [MIT, 52d3fb0]

## Tier 2 — craft (polish)

- Avoid the chatbot marker delve and deep dive — llegomark:delve [MIT, 0e5cb0e]
- Avoid the rich tapestry metaphor for diversity, culture or history — llegomark:tapestry [MIT, 0e5cb0e]
- Avoid harness the power of or potential — llegomark:harness [MIT, 0e5cb0e]
- Avoid game-changing and paradigm-shifting hype words — llegomark:game-changing [MIT, 0e5cb0e]
- Avoid revolutionary for normal iterations — llegomark:revolutionary [MIT, 0e5cb0e]
- Avoid ensure in trailing participial tails — llegomark:ensure [MIT, 0e5cb0e]
- Avoid underscore as a figurative reflex verb in analytical paragraphs — llegomark:underscore [MIT, 0e5cb0e]
- Avoid journey or odyssey as sentimental metaphors — llegomark:journey [MIT, 0e5cb0e]
- Avoid cultivate or foster as vague benevolent metaphors — llegomark:foster [MIT, 0e5cb0e]
- Avoid showcase in place of show or display — llegomark:showcase [MIT, 0e5cb0e]
- Avoid enhance as a generic positive verb applied indiscriminately — llegomark:enhance [MIT, 0e5cb0e]
- Avoid iconic as reflexive pop-culture puffery — llegomark:iconic [MIT, 0e5cb0e]
- Trusted By logo bar of generic company logos below the hero — miqdadbadjuber:p1-14 [MIT, 52d3fb0]

---
_Detect: run `node scripts/detect.mjs <path>`. Exit 0 = clean, exit 1 = findings._
