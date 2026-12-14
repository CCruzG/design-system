# caption

## Job

Explain in one plain sentence what the drawing or element above it cannot show.

## Parts

One text element under a drawing, under a title, or under an element. Plex Sans, regular weight, ink.

## Variants

- under an element

## Rules

- **Titles (Decided).** "Explanation goes in a plain caption under the title or under each element." Put the explanation in a caption.
- **Colour use (Provisional).** "Body text stays in ink." The caption is always ink. It has no colour variant.
- **Principles 1 (Provisional).** "The drawing carries the argument, and text annotates it." Keep the caption short.
- **Type roles (Provisional).** Plex Sans for text, two weights at most. The caption uses regular weight.

Requires `../style/tokens.css` and `components.css`. Class `ds-caption` styles `<p>`, `<figcaption>` (HTML) and `<text>` (SVG). Wrap HTML figures in `ds-figure` for spacing.

## Markup HTML

under an element:

```html
<figure class="ds-figure">
  <svg viewBox="0 0 160 48" width="160" height="48" role="img">
    <rect class="ds-connector ds-connector--outline" x="1" y="1" width="158" height="46"/>
  </svg>
  <figcaption class="ds-caption">Plain sentence under the element.</figcaption>
</figure>
```

## Markup SVG

Fragments below sit inside a standalone SVG file. The wrapper links the tokens and the stylesheet and draws the ground:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80" width="320" height="80">
  <style>@import url("../assets/fonts/plex.css"); @import url("../style/tokens.css"); @import url("components.css");</style>
  <rect width="100%" height="100%" style="fill:var(--ds-ground)"/>
  <rect class="ds-connector ds-connector--outline" x="1" y="1" width="158" height="46"/>
  <text class="ds-caption" x="0" y="68">Plain sentence under the element.</text>
</svg>
```

Inline fragments:

under an element:

```svg
<svg viewBox="0 0 280 80" width="280" height="80" role="img">
  <rect class="ds-connector ds-connector--outline" x="1" y="1" width="158" height="46"/>
  <text class="ds-caption" x="0" y="68">Plain sentence under the element.</text>
</svg>
```
