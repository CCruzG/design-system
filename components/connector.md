# connector

## Job

Join two points in a drawing with a line or an arrow. The line weight shows the hierarchy.

## Parts

One `<line>` or `<path>` with class `ds-connector`. Optional arrowhead from one shared `<marker id="ds-arrow">`. The marker fill is `context-stroke`, so the head takes the line colour.

## Variants

- datum
- outline
- secondary (default)
- hairline
- dashed
- accent, cyan
- accent, magenta
- accent, yellow (dark ground only) (not drawn on light grounds)
- arrow, secondary
- arrow, outline
- arrow, dashed
- arrow, accent magenta
- no arrow

## Rules

- **Lines (Provisional).** Datum 2–3 pt, outline 1–1.5 pt, secondary 0.5 pt, hairline 0.25 pt or ink at 30%, dashed 0.5 pt, accent route 1–1.5 pt. Each weight modifier maps to one line token. Secondary is the default, because connectors are secondary lines.
- **Principles 3 (Provisional).** "Line weight sets the hierarchy." Vary weight, not decoration.
- **Colour as line (Decided).** "On light grounds, cyan and magenta work as lines or marks. Yellow does not, and is fill only. On dark grounds, all three work as lines or marks." The yellow connector exists on dark grounds only. On light, `--ds-line-yellow` is `none` and the line does not draw.
- **Colour and meaning (Decided).** "Each colour in a view has one meaning." Give each accent colour one meaning per view.
- **Colour use (Provisional).** "Cyan lines on light fall below the usual 3:1, so meaning should not rest on the cyan line alone." Pair a cyan connector with a label.
- **Principles 4 (Provisional).** "Depth comes from drawing conventions, never from light effects." The arrowhead is a flat filled triangle, with no shadow or glow.

Requires `../style/tokens.css` and `components.css`. Class `ds-connector` styles SVG shapes only. Modifiers: weight `--datum`, `--outline`, `--secondary`, `--hairline`; `--dashed`; accent `--cyan`, `--magenta`, `--yellow`; `--arrow` (head at end), `--arrow-start` (head at start). A connector with no `--arrow*` modifier has no head. Add the shared marker once per HTML document (below). Each standalone SVG file carries its own copy.

## Markup HTML

Connectors are SVG. In HTML, place the SVG inline. Add this shared marker once per document, before the first arrow:

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    <marker id="ds-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="context-stroke"/>
    </marker>
  </defs>
</svg>
```

datum:

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--datum" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

outline:

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--outline" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

secondary (default):

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--secondary" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

hairline:

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--hairline" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

dashed:

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--dashed" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

accent, cyan:

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--cyan" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

accent, magenta:

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--magenta" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

accent, yellow (dark ground only):

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--yellow" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

arrow, secondary:

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--secondary ds-connector--arrow" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

arrow, outline:

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--outline ds-connector--arrow" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

arrow, dashed:

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--dashed ds-connector--arrow" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

arrow, accent magenta:

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--magenta ds-connector--arrow" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

no arrow:

```html
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--secondary" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

## Markup SVG

Fragments below sit inside a standalone SVG file. The wrapper links the tokens and the stylesheet and draws the ground:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80" width="320" height="80">
  <style>@import url("../assets/fonts/plex.css"); @import url("../style/tokens.css"); @import url("components.css");</style>
  <rect width="100%" height="100%" style="fill:var(--ds-ground)"/>
  <defs>
    <marker id="ds-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 z" fill="context-stroke"/>
    </marker>
  </defs>
  <line class="ds-connector ds-connector--datum" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

Inline fragments:

datum:

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--datum" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

outline:

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--outline" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

secondary (default):

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--secondary" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

hairline:

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--hairline" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

dashed:

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--dashed" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

accent, cyan:

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--cyan" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

accent, magenta:

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--magenta" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

accent, yellow (dark ground only):

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--yellow" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

arrow, secondary:

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--secondary ds-connector--arrow" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

arrow, outline:

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--outline ds-connector--arrow" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

arrow, dashed:

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--dashed ds-connector--arrow" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

arrow, accent magenta:

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--magenta ds-connector--arrow" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```

no arrow:

```svg
<svg viewBox="0 0 220 24" width="220" height="24" role="img">
  <line class="ds-connector ds-connector--secondary" x1="0" y1="12" x2="200" y2="12"/>
</svg>
```
