# Architecture — design-system package

**Last mapped:** 2026-12-14 (by hand)

## What it does
Holds the workspace design system in one place. Agents read the files. People inspect the same files through a local web viewer.

## The brain — domain logic
The design content. It runs without the viewer.
- `references/references.json` — what "good" and "bad" look like, with a note per image.
- `style/style-sheet.md` — draft style sheet, split into decided and provisional.
- `style/tokens.css` — the one source for tokens (CSS custom properties, `--ds-*`), light and dark. It also holds the ground-scope classes `.ds-ground-light` and `.ds-ground-dark`, which give one block a light or dark ground.
- `style/demo.html` — a page that renders the tokens, for checking by eye.
- `components/` — elements in use. HTML and SVG only; PNG export through a browser. Complex drawings are out of scope.
  - `components.css` — one stylesheet for all components. Requires `style/tokens.css`. Classes are prefixed `ds-`. Uses tokens only; no hard-coded values.
  - `<name>.md` — one spec per component: job, parts, variants, the style-sheet rules it follows, and copy-paste markup for HTML and for SVG. The markup in the spec is the reference.
  - `gallery.html` — renders every component on light and dark grounds, from the spec markup.
  - First batch: `label`, `caption`, `title`, `connector`.
- `blocks/` — not started. Page, slide and diagram compositions.
- `assets/` — fonts are bundled in `assets/fonts/` (`plex.css` + woff2, OFL). Icons and object drawings: not started.
- `AGENTS.md` — how an agent uses the package, and which parts are binding.

## The wiring — plumbing
- `index.html` — viewer page.
- `viewer/viewer.js` — reads the manifests and renders them. Holds no design content.
- `viewer/viewer.css` — deliberately neutral viewer look. It is not part of the design system.
- `serve.sh` — serves the package at `http://localhost:8090`.
- `tools/export-png.sh` — `<in.html|svg> <out.png> [--dark] [--scale 2]`. Renders in headless Chrome and saves a PNG.

## Entry point(s)
People: run `./serve.sh`. Agents: read `AGENTS.md`.

## Data & schemas
`references/references.json` is an array of entries:
- `id` — short slug.
- `file` — path relative to `references/`, normally `images/like/<name>` or `images/dislike/<name>`.
- `type` — `diagram` | `slide` | `document` | `graphic` | `data-figure`.
- `stance` — `good` | `bad`.
- `note` — what the image shows. This is the part an agent acts on.
- `source` — where it came from (optional).

## Main action, end to end
Image and note added to `references.json` → viewer fetches the manifest → page shows the image, note and coverage per type → an agent reads the same manifest.

## Boundaries / notes
- Components: the same `ds-` class styles HTML and SVG elements. Connector arrowheads use one shared SVG marker that takes the line colour.
- The gallery is not yet part of the viewer.
- One source: the viewer never holds a second copy of design content.
- No build step. The viewer needs a local server because browsers block `fetch` on `file://`.
- `references/_incoming/` is a drop folder. The viewer ignores it.
- Location is outside iCloud, so the package is not synced. It is on this machine only.
