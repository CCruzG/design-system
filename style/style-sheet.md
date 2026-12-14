# Style sheet (draft)

**Status (2026-11-11):** Items under "Decided" were set by Camilo. Items under "Provisional" are drafted proposals, not yet tested or confirmed.

## Decided

- **Concept:** the working drawing. Every output is treated as a drawing someone can read and check. A drawing can also be a diagram.
- **Palette:** CMYK. Cyan, magenta and yellow, with ink as the key colour. Saturated colour is allowed.
- **Grounds:** a desaturated off-white, plus a dark mode. Both are in the system.
- **Typeface:** IBM Plex. Sans, Serif and Mono.
- **Ruled out:** glow and glass effects, and overcrowding. Saturation and dark grounds are not ruled out.
- **Complex drawings:** detailed drawings get their own production subsystem. It is not designed yet. Components and blocks do not cover complex drawings.
- **Component scope:** components work in HTML and SVG. Any component must export to PNG. PNG export renders the component in a browser (headless Chrome), so tokens, fonts and blends stay live.
- **Colour as line (tested 2026-11-11):** on light grounds, cyan and magenta work as lines or marks. Yellow does not, and is fill only. On dark grounds, all three work as lines or marks.
- **Yellow overlay on dark grounds:** normal blend at 30% alpha. At higher alpha, light lines under it disappear.
- **Overlaps on dark grounds:** lighten blend at 80%. Label overlaps that matter, because greyscale loses the mix.
- **Colour and meaning:** each colour in a view has one meaning. A view can use more than one colour if each has its own meaning. One colour never carries two meanings in the same view.
- **Red:** on light grounds, red appears only as the overlap of magenta and yellow. It is never an accent or a fill on its own. Dark grounds have no red.
- **Yellow in greyscale:** yellow does not survive as an accent in greyscale. In greyscale output, yellow is never the accent.
- **Titles:** a title names the subject in a few words, as a noun phrase. No verbs, no signposting, no summary of the content. Explanation goes in a plain caption under the title or under each element.
  - "Input coding", not "The input becomes three codes".
  - "User input + encodings", not "What the user gives, and three codes made from it".
  - "Tests", with a plain caption under each test, not "Four tests, each 0 to 1".
- **Slides and documents:** text density separates them. A slide carries a drawing with short labels and captions. Paragraphs and nested bullets belong in a document, not on a slide. A document can carry dense text on a grid.

## Provisional

### Values
Tokens: `tokens.css` holds these values. Change both together.

Tested in `../experiments/cmyk-test/` (outside this package). Screen approximations of process inks.

| Role | Light | Dark |
|---|---|---|
| Ground | `#F4F4F2` | `#161616` |
| Ink | `#161616` | `#EFEFED` |
| Cyan | `#00AEEF` | `#00AEEF` |
| Magenta | `#EC008C` | `#EC008C` |
| Yellow | `#FFF200` | `#FFF200` |

### Colour use
- **Accents.** An accent is cyan, magenta or yellow, never another hue. It sits on neutral ink, grey and ground. It can mark one item among equals, a single continuous element, or small repeated marks tied to one meaning. Repeated marks must share a meaning, not only a colour.
- Use all three colours only for categories or overlaps.
- Contrast against the ground: light — cyan 2.3:1, magenta 3.9:1; dark — cyan 7.2:1, magenta 4.3:1, yellow 15.5:1. Cyan lines on light fall below the usual 3:1, so meaning should not rest on the cyan line alone.
- Body text stays in ink.
- Labels stay in ink. A colour-coded label carries a small colour mark beside its text.
- Coloured fills always have an outline, because yellow nearly disappears in greyscale.
- A mixed colour means an overlap. Label overlaps that matter, because greyscale loses the mix.
- Overprint mixing works on light grounds.

### Voice
Measured and plain. Labels are short nouns. Text explains what the drawing cannot show. Title rules are under Decided.

### Principles
1. The drawing carries the argument, and text annotates it.
2. Every mark means something. A line connects real things, and a tone marks a real difference.
3. Line weight sets the hierarchy.
4. Depth comes from drawing conventions, never from light effects.
5. Colour has a job.
6. Show change as base plus difference, keeping the base constant.
7. Empty space is part of the composition, and nothing decorates the edges.

### Type roles
Plex Sans for titles and text. Plex Serif for long reading. Plex Mono for labels. Two weights at most. Tracked capitals for short labels only.

Sizes (tokens `--ds-size-*`): label 12 px, caption 14 px, text 16 px, title 24 px, statement 48 px. Fonts are bundled in `assets/fonts/`, so output needs no network.

### Lines (starting values at output size)

| Line | Weight | Means |
|---|---|---|
| Datum | 2–3 pt | Ground line, main axis, primary structure |
| Outline | 1–1.5 pt | The subject |
| Secondary | 0.5 pt | Internal edges, connectors, leaders |
| Hairline | 0.25 pt in print, at least 1 px on screen; ink at 30% | Context, ghosted geometry, grids |
| Dashed | 0.5 pt | Projection or hidden edges |
| Accent route | 1–1.5 pt, solid or dotted | The one path the reader should follow |

### Surface and depth
Grounds are flat by default. Faint grain or a tonal wash is for covers and large graphics, never behind small text. Shade is flat and hard-edged, with no blur. Solid black fill and hatching are allowed.

### Space
A modest base unit (8 px, for example), wide margins and one anchored subject per view.

### Statement register
Covers and section openers only. It uses the same tokens, with extreme scale contrast, split grounds and one focus. The working-drawing rules bind everything else.

### Photography
Allowed only when the photograph is the subject.

### Sheet layout
One dominant drawing with subordinate bordered panels. The panel cap is still to be set.

### Also ruled out (proposed)
Decoration at the edges, cartoon or emoji icons, rounded type, wide heavy titles, and fully gridded tables. Tables get horizontal rules, a distinct header weight and aligned numbers.

## Open
- Slide and document references are still being gathered. This draft is weakest there.
- No data-figure references exist. Y-axis rules are not set.
- Whether grain and tonal washes survive with a desaturated ground.
