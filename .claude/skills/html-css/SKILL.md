---
name: html-css
description: Use when writing or reviewing HTML markup or CSS in this project — native CSS only (no Sass), class naming (c-/o-/t-/js- prefixes, BEM elements, dash modifiers), theme colour custom properties, layers, responsive layout, accessibility patterns.
---

# Dorien's HTML & CSS

Plain, native CSS only. No Sass, Less, PostCSS or other preprocessors: no
`$variables`, `@mixin`/`@include`, `@extend`, `@use`, `.scss` files or `//` comments.
Everything here must work as-is in current browsers.

## File structure (Eleventy)

The site is built with Eleventy (see the `eleventy` skill). Markup and CSS sit
side by side in the Eleventy source folder `src/`; Eleventy writes the site to
`_site/`. Never edit files in `_site/`.

```
src/
├── _includes/
│   ├── layouts/
│   │   └── base.njk          # <html>, <head>, skip link, header, <main>, footer
│   ├── partials/
│   │   ├── header.njk
│   │   └── footer.njk
│   ├── macros/
│   │   └── card.njk          # one macro per component: {% macro card(...) %}
│   └── icons/
│       └── icon-arrow.svg    # bare inline SVGs, included in templates
├── _data/
│   └── site.json             # site title, description, language
├── content/                  # pages (.njk / .md)
└── assets/
    ├── css/
    │   ├── main.css
    │   ├── settings.css
    │   ├── elements.css
    │   ├── objects.css
    │   ├── utilities.css
    │   └── components/
    │       ├── btn.css
    │       └── card.css
    ├── js/
    └── img/
```

- `src/assets/` is copied to the output as-is with
  `eleventyConfig.addPassthroughCopy("src/assets")` and watched with
  `eleventyConfig.addWatchTarget("src/assets/css/")`, so CSS files are served at
  `/assets/css/…`.
- `base.njk` loads a single stylesheet:
  `<link rel="stylesheet" href="/assets/css/main.css">`. Pages never add their own
  `<link>` or `<style>`.
- Component name matches across files: the `c-card` component has its markup in
  `src/_includes/macros/card.njk` (or `partials/card.njk` when it takes no
  arguments) and its styles in `src/assets/css/components/card.css`.
- Layout pieces used once per page (header, footer, main nav) are partials in
  `_includes/partials/`; reusable components with arguments are macros in
  `_includes/macros/`.

`main.css` declares the layer order and imports the rest:

```css
/* src/assets/css/main.css */
@layer settings, elements, objects, components, utilities;

@import url("settings.css") layer(settings);
@import url("elements.css") layer(elements);
@import url("objects.css") layer(objects);
@import url("components/btn.css") layer(components);
@import url("components/card.css") layer(components);
@import url("utilities.css") layer(utilities);
```

Import paths are relative to `main.css`, so they keep working after the
passthrough copy.

- `settings.css` — custom properties on `:root` (colours, spacing, fonts) and a
  comment listing the breakpoint values.
- `elements.css` — bare element styles (`html`, `body`, `a`, headings, typography).
- `objects.css` — `o-` layout objects.
- `components/<name>.css` — one file per component: everything for `.c-foo`
  lives in `components/foo.css`, next to `_includes/macros/foo.njk`.
- `utilities.css` — helpers like `.sr-only`, `.visually-hidden`.
- Use cascade layers instead of extra specificity or `!important` to win conflicts.

## Class naming

BEM-style names with a namespace prefix, and modifiers as separate dash classes:

```html
<article class="c-calendar-item -featured -unpublished">
    <h3 class="c-calendar-item__title">…</h3>
    <address class="c-calendar-item__address">…</address>
</article>
```

- `c-` component (`c-btn`, `c-calendar`, `c-main-nav`).
  Elements use `__`: `c-main-nav__toggle`, `c-calendar__divider`.
- `o-` layout object (`o-grid`, `o-main-container`, `o-page-content`).
- `t-` template/text helpers set on body or content (`t-text`, `t-intro`).
- `-modifier` — a standalone class starting with a dash. Not `c-block--modifier`.
  Examples: `-full`, `-prev`/`-next`, `-draft`, `-icon-before`, `-bg-white`.
- `js-` hooks are **only** for JavaScript (`js-search`, `js-keyword`). Never
  style a `js-` class, except validation state like `.js-invalid` set by the script.
- Button variants are separate classes combined with the base:
  `class="c-btn c-btn-primary"`, `c-btn c-btn-secondary`, `c-btn-small`.

### Native nesting

Use native CSS nesting for modifiers, states and pseudo-classes, but write element
selectors flat so they stay greppable (native CSS cannot concatenate `&__bar`
anyway):

```css
/* components/calendar-item.css */
.c-calendar-item {
    position: relative;
    padding: 2rem;

    &.-featured {
        background: var(--primaryColor);
    }

    &:hover,
    &:focus-within {
        background: color-mix(in srgb, var(--primaryColor), black 15%);
    }
}

.c-calendar-item__title {
    margin-block-end: 0.5em;
}
```

## Colours and theming

- Define theme colours as custom properties in `settings.css`, never raw hex in
  components:
  - `--primaryColor` — the current colour (backgrounds, buttons)
  - `--typographyColor`, `--bodyBg` — text and page background
- Derive shades with `color-mix(in srgb, var(--primaryColor), black 15%)` rather
  than adding new variables.
- Dark mode: set `color-scheme: light dark` on `:root` and use `light-dark()` for
  the base colours.

## Units, layout and responsive

- `html { font-size: 10px }`, so `1rem = 10px`: use `rem` for fixed sizes
  (`4.5rem` is the standard control/button height, `1rem`/`2rem` spacing).
  Use `em` for spacing that should scale with the text (`margin-bottom: 2em`,
  `padding: 0 1.3em`). Text measure: `ch` (`p { max-width: 70ch }`).
- Prefer logical properties: `margin-inline`, `padding-block`, `inset-inline-start`.
- Mobile first: base styles for small screens, then `@media (width >= …)` to
  enhance. Custom properties don't work inside media queries, so use the fixed
  breakpoint values listed in the comment in `settings.css`; don't invent new ones.
- Prefer intrinsic layouts and container queries (`container-type: inline-size` +
  `@container (width >= …)`) for components, so they adapt to their slot rather
  than the viewport.
- Layout with flex (`flex-flow: column`, `gap`) or grid
  (`repeat(auto-fill, minmax(min(100%, 50rem), 1fr))`). Use `gap`, not margins
  between items.
- Modern CSS is welcome: nesting, `@layer`, `:has()`, `:is()`/`:where()`,
  `color-mix()`, `light-dark()`, container queries,
  `@container scroll-state(stuck: top)`, `@view-transition`, `lh` units.
  Add an `@supports` fallback when the feature carries content or contrast.

## HTML

- Semantic elements first: `<header>`, `<main id="main-content">`, `<footer>`,
  `<nav aria-label>`, `<article>` for cards, `<address>` for locations, `<ol>` for
  ordered lists, `<fieldset>` + `<legend>` for form sections, `<dialog>` for
  modals, `<button type="button">` for JS actions and `<a href>` for navigation.
  Never a clickable `<div>`/`<span>`.
- Heading levels: one `<h1>` per page, no skipped levels. Use the `.h1`–`.h4`
  classes when the look must differ from the level.
- Forms: every input has a `<label for>`; extra help text gets an `id` and the
  input references it with `aria-describedby`. Error slots are
  `<div id="…-error" role="alert"></div>`; counters use `aria-live="polite"`.
  Use `inputmode`, `type="date"`/`email`, `required`, `min` instead of JS-only
  validation. Mark optional fields in the label text ("(optional)").
- Show/hide with the `hidden` attribute, not `style="display:none"`. Components
  that set their own `display` add `&[hidden] { display: none; }` inside their block.
- Toggle buttons carry `aria-expanded` and `aria-controls`; JS updates them.
- Decorative icons: keep each SVG in `src/_includes/icons/` with
  `fill="currentColor"`, and include it inline wrapped so screen readers skip it:
  `<span aria-hidden="true">{% include "icons/icon-arrow.svg" %}</span>`.
  Icons that carry meaning get visible text or a `.sr-only` label next to them.
- Screen-reader-only text: `.sr-only` (plus `.sr-only-focusable` for skip links).
  The skip link lives in `layouts/base.njk` and must stay the first element in `<body>`.
- `<html lang="{{ site.lang }}">` and the page `<title>` come from
  `_data/site.json` and front matter in `base.njk`; don't hard-code them in pages.
- Whole-card links: put `.c-cover-link` on the main link inside a
  `position: relative` card (its `::after` covers the card), instead of wrapping
  the card in `<a>`.
- External links (`target="_blank"`) get `rel="noopener"`.
- No inline styles except dynamic values that can only come from front matter or
  data, like `style="--theme: var(--{{ theme }})"`.
- Output escaping: Nunjucks escapes `{{ }}` by default; only use `| safe` on
  trusted HTML such as `{{ content | safe }}` in layouts.

## Motion

- Wrap animation, smooth scroll and view transitions in
  `@media (prefers-reduced-motion: no-preference) { … }`.
- Keep transitions short (`0.2s`–`0.3s ease-out`) on `color`, `background-color`,
  `border-color`, `opacity`, `translate`.

## Print

- Add `@media print` rules for new UI: hide navigation, buttons and decorative
  elements; make sure text is dark on white.

## Checklist before finishing

1. Plain CSS only: no Sass syntax, no `.scss` files, `/* */` comments.
2. Class names use the right prefix, modifiers are `-dash` classes, no styling on `js-`.
3. New component has a macro or partial in `src/_includes/` and a matching CSS file in
   `src/assets/css/components/`, imported in `main.css` in the `components` layer.
4. Nothing edited in `_site/`; the build (`npx @11ty/eleventy`) succeeds and the CSS loads from `/assets/css/main.css`.
5. Colours come from custom properties; shades via `color-mix()`.
6. Layout is mobile first, using the documented breakpoints or container queries.
7. Labels, `aria-describedby`, `role="alert"` and `hidden` are in place; icons are hidden from screen readers.
8. Motion is wrapped in `prefers-reduced-motion`; new UI is handled in print.
