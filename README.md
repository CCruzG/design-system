# design-system

A design system for research slides, documents and diagrams. Agents read the files directly. People inspect the same files through a small local viewer.

## What it looks like

A sample slide built only from the tokens: ink outlines on a light ground, a datum line, dashed links, cyan for a route and magenta for a state.

![Sample slide: four plan diagrams from base to assign, with a cyan circulation route and one magenta room](docs/sample-slide.png)

The palette, line weights and overlap rules. Colour is cyan, magenta and yellow over ink, and red appears only where magenta and yellow overlap.

![Token sheet: colour swatches, five line weights with accent lines, and a three-circle CMY overlap diagram](docs/tokens.png)

Both images are taken from `style/demo.html`, which also has a dark-ground version.

## Contents

- `style/style-sheet.md` — the style sheet, split into decided and provisional rules.
- `style/tokens.css` — design tokens as CSS custom properties (`--ds-*`), light and dark.
- `style/demo.html` — renders the tokens for checking by eye.
- `references/references.json` — reference examples marked good or bad, each with a note on what it shows and where it came from.
- `AGENTS.md` — how an AI agent should use the package, and which parts are binding.
- `ARCHITECTURE.md` — how the package is structured.
- `components/`, `blocks/`, `assets/` — not started yet.

## How to use

The package is written to be read by an LLM. The style sheet holds the rules, the tokens hold the values, and the reference notes describe what good and bad look like. `AGENTS.md` tells the model how to combine them.

**With a coding agent** (Claude Code, Codex, Cursor and similar), clone the repository and point the agent at `AGENTS.md`:

    Read AGENTS.md in ./design-system and follow it.
    Make an SVG diagram of [subject]: [what it must show].
    Use only the tokens in style/tokens.css. Tell me where you relied on a provisional rule.

The agent reads the reference notes, the style sheet and the tokens in that order, and works from them.

**With a chat model** (no file access), paste three things at the start of the conversation:

1. The "Decided" section of `style/style-sheet.md`, plus "Provisional" if you want the full draft.
2. The contents of `style/tokens.css`.
3. The `note` fields from `references/references.json` that match the kind of graphic you want.

Then describe the graphic. Ask for HTML or SVG that links `tokens.css` or uses its values, not a raster image. Code output can be checked against the rules. An image model ignores most of them.

**Check the result** against the style sheet, not by eye alone. Ask the model which rules it applied and which it could not meet. If it reports a missing rule, that gap belongs in the style sheet, not in the prompt.

## Run the viewer

    ./serve.sh

Then open http://localhost:8090. It needs Python 3. There is no build step.

## Reference images

The reference images are not in this repository. Most are third-party slides and graphics. The notes and sources in `references.json` are included, so the viewer will show broken images. To use your own set, put images under `references/images/like/` and `references/images/dislike/`, with matching entries in `references.json`.

## Status

Work in progress. The style sheet is a draft, and components have not started.

## License

MIT. See `LICENSE`. The licence covers the files in this repository. It does not cover the third-party works named in `references.json`.
