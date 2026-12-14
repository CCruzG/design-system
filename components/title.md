# title

## Job

Name the subject of a drawing, slide or section in a few words. An optional caption goes beneath.

## Parts

One title element (Plex Sans, strong weight). Optional `ds-caption` beneath. `ds-title-group` groups both in HTML.

## Variants

- title only
- title with caption

## Rules

- **Titles (Decided).** "A title names the subject in a few words, as a noun phrase. No verbs, no signposting, no summary of the content. Explanation goes in a plain caption under the title or under each element." Write a noun phrase. Move any explanation to the caption. Examples: "Input coding", not "The input becomes three codes"; "User input + encodings", not "What the user gives, and three codes made from it"; "Tests", with a plain caption under each test, not "Four tests, each 0 to 1".
- **Type roles (Provisional).** "Plex Sans for titles and text." "Two weights at most." The title uses the strong weight.
- **Also ruled out (Provisional).** "Wide heavy titles" are out. The title uses one strong weight at a modest size, with no tracking and no caps.

Requires `../style/tokens.css` and `components.css`. Class `ds-title` styles `<h1>`–`<h6>` (HTML) and `<text>` (SVG).

## Markup HTML

title only:

```html
<h2 class="ds-title">Input coding</h2>
```

title with caption:

```html
<header class="ds-title-group">
  <h2 class="ds-title">Input coding</h2>
  <p class="ds-caption">Each input has one code per channel.</p>
</header>
```

## Markup SVG

Fragments below sit inside a standalone SVG file. The wrapper links the tokens and the stylesheet and draws the ground:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80" width="320" height="80">
  <style>@import url("../assets/fonts/plex.css"); @import url("../style/tokens.css"); @import url("components.css");</style>
  <rect width="100%" height="100%" style="fill:var(--ds-ground)"/>
  <text class="ds-title" x="0" y="28">Input coding</text>
</svg>
```

Inline fragments:

title only:

```svg
<svg viewBox="0 0 320 40" width="320" height="40" role="img">
  <text class="ds-title" x="0" y="28">Input coding</text>
</svg>
```

title with caption:

```svg
<svg viewBox="0 0 380 64" width="380" height="64" role="img">
  <text class="ds-title" x="0" y="28">Input coding</text>
  <text class="ds-caption" x="0" y="52">Each input has one code per channel.</text>
</svg>
```
