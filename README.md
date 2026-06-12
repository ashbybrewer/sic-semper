# Sic Semper — An Alternate History

*Wing V · Playable Histories · The War Room Atlas · April 1865*

**[▶ Open the live visualization](https://ashbybrewer.github.io/sic-semper/)**

An interactive study of John Wilkes Booth — the closing of a mind, structured like the tragedies he performed.

## What you're looking at

An alternate-history narrative instrument about Lincoln's assassin: the other life on the playbills, the family that still held him, the conspiracy he bankrolled, the twelve-day manhunt — and the branch points where it could have gone differently. Structured like a nineteenth-century tragedy, Argument first; played as choices.

## How to explore

Read, choose, and branch. Keyboard navigation is supported; each branch point documents what is recorded history and what is counterfactual.

## Sourced vs. modeled

Every figure on the board is labeled for what it is. Archival and census-derived numbers carry **SOURCED**; constructed indices, interpolations, and forecasts carry **MODELED**. The line is never blurred.

## Build

The entire piece is one self-contained `index.html` — React 18 and all data inlined, only fonts load from a CDN. No servers, no API keys, no install. Open it anywhere, it runs forever.

The original JSX source lives in `src/`. To rebuild from source, use the esbuild pipeline in [war-room-atlas](https://github.com/ashbybrewer/war-room-atlas):

```
node build/build.mjs src/<file>.jsx
```

## Authorship

Designed and directed by **William Brewer** (Nashville, Tennessee). Built in collaboration with AI (Anthropic's Claude). The research direction, historical judgment, error-catching, and product decisions are the human contribution — the framing says so honestly, because that honesty is the point.

Part of [**The War Room Atlas**](https://github.com/ashbybrewer/war-room-atlas) — interactive instruments for reading power.

Licensed MIT — free to use, adapt, and teach with.
