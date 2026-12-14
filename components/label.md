# label

## Job

Name one thing in a drawing with a short noun. Sits next to the thing it names.

## Parts

One text element. Plex Mono, regular weight. Optional tracked capitals. Optional colour mark: a small square before the text. The text stays in ink.

## Variants

- plain
- tracked capitals
- colour mark, cyan
- colour mark, magenta
- colour mark, yellow (dark ground only) (not drawn on light grounds)

## Rules

- **Type roles.** "Plex Sans for titles and text. Plex Serif for long reading. Plex Mono for labels. Two weights at most. Tracked capitals for short labels only." The label uses Plex Mono at regular weight only; caps are for short labels only.
- **Voice.** "Labels are short nouns." Write a label as a short noun.
- **Colour as line (Decided).** "On light grounds, cyan and magenta work as lines or marks. Yellow does not, and is fill only. On dark grounds, all three work as lines or marks." The yellow mark exists on dark grounds only. On a light ground `--ds-line-yellow` is `none`, so no yellow mark is painted.
- **Labels stay in ink (Provisional).** "Labels stay in ink. A colour-coded label carries a small colour mark beside its text." The text colour is always ink. The mark is a square of 0.6 em, set before the text with a gap of half a space unit.
- **Outline (Provisional).** "Coloured fills always have an outline." The mark carries an ink-hairline outline.
- **Colour and meaning (Decided).** "Each colour in a view has one meaning." Give one meaning to each colour code in a view.
- **Colour use (Provisional).** "Body text stays in ink." Use colour codes on labels only, never on running text. A cyan mark on light is 2.3:1 against the ground, so meaning must not rest on the colour alone.

Requires `../style/tokens.css` and `components.css`. Class `ds-label` styles `<span>` (HTML) and `<text>` (SVG). Modifiers: `ds-label--caps`, `ds-label--cyan`, `ds-label--magenta`, `ds-label--yellow`. In HTML the modifier draws the mark with `::before`. In SVG, put a `<rect class="ds-label-mark ds-label-mark--cyan">` (or `--magenta`, `--yellow`) before the `<text>`, and move the text right by the mark width plus the gap (x="12" at the label size).

## Markup HTML

plain:

```html
<span class="ds-label">Beam</span>
```

tracked capitals:

```html
<span class="ds-label ds-label--caps">Beam</span>
```

colour mark, cyan:

```html
<span class="ds-label ds-label--cyan">Beam</span>
```

colour mark, magenta:

```html
<span class="ds-label ds-label--magenta">Beam</span>
```

colour mark, yellow (dark ground only):

```html
<span class="ds-label ds-label--yellow">Beam</span>
```

## Markup SVG

Fragments below sit inside a standalone SVG file. The wrapper links the tokens and the stylesheet and draws the ground:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80" width="320" height="80">
  <style>@import url("../assets/fonts/plex.css"); @import url("../style/tokens.css"); @import url("components.css");</style>
  <rect width="100%" height="100%" style="fill:var(--ds-ground)"/>
  <text class="ds-label" x="0" y="16">Beam</text>
</svg>
```

Inline fragments:

plain:

```svg
<svg viewBox="0 0 200 24" width="200" height="24" role="img">
  <text class="ds-label" x="0" y="16">Beam</text>
</svg>
```

tracked capitals:

```svg
<svg viewBox="0 0 200 24" width="200" height="24" role="img">
  <text class="ds-label ds-label--caps" x="0" y="16">Beam</text>
</svg>
```

colour mark, cyan:

```svg
<svg viewBox="0 0 200 24" width="200" height="24" role="img">
  <rect class="ds-label-mark ds-label-mark--cyan" x="0.5" y="8.5"/>
  <text class="ds-label ds-label--cyan" x="12" y="16">Beam</text>
</svg>
```

colour mark, magenta:

```svg
<svg viewBox="0 0 200 24" width="200" height="24" role="img">
  <rect class="ds-label-mark ds-label-mark--magenta" x="0.5" y="8.5"/>
  <text class="ds-label ds-label--magenta" x="12" y="16">Beam</text>
</svg>
```

colour mark, yellow (dark ground only):

```svg
<svg viewBox="0 0 200 24" width="200" height="24" role="img">
  <rect class="ds-label-mark ds-label-mark--yellow" x="0.5" y="8.5"/>
  <text class="ds-label ds-label--yellow" x="12" y="16">Beam</text>
</svg>
```
