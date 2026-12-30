---
key: theming
order: 10
title: Theming
description: Change colours, fonts, sizes and distances with design tokens, set light or dark mode, and add a theme switch.
---

Colours, fonts, sizes and distances come from custom properties that start with `--jpk-`, the design tokens. Change one in your own CSS, and every place that uses it follows.

## Change a token

```css
:root {
	--jpk-width: 64rem;
	--jpk-radius-l: 2px;
}
```

Outside of cascade layers your value always wins, no matter which file is loaded first. If your CSS has layers of its own, name `jpkcss` before them:

```css
@layer jpkcss, site;

@layer site {
	:root {
		--jpk-width: 64rem;
	}
}
```

[Integration]({{ "/integration/" | url }}) explains layers in more detail.

## Change a colour

Almost every colour is a pair, `light-dark(light, dark)`. The mode of the page or area decides which half counts, so always give both. This example turns the current page in the navigation, checkboxes, submit buttons, inline code and the focus ring blue:

```css
@supports (color: light-dark(red, red)) {
	:root {
		--jpk-accent: light-dark(#1e40af, #93c5fd);
		--jpk-value: light-dark(#1e40af, #93c5fd);
	}
}
```

Keep the `@supports` line. [Older browsers]({{ "/browsers/" | url }}) do not know `light-dark()`. With the line they stay with the built-in colours, without it their submit buttons would lose the background.

### Check the contrast

The built-in colours are checked against each other. Once you change one, check both of its values:

| Token | On | At least |
|---|---|---|
| Text and role colours, from `--jpk-fg` to `--jpk-danger` | `--jpk-page`, `--jpk-surface`, `--jpk-hover`, `--jpk-code-chip` and coloured notices | 4.5:1 |
| `--jpk-ink` | every role colour | 4.5:1 |
| `--jpk-mark-ink` | `--jpk-mark` | 4.5:1 |
| `--jpk-syntax-…` | `--jpk-terminal` | 4.5:1 |
| `--jpk-line-strong` and `--jpk-focus-color` | `--jpk-page`, `--jpk-surface` and `--jpk-hover` | 3:1 |

Check the dark values on `--jpk-terminal` as well, because code blocks and the page header use them even on a light page.

For visitors who ask for more contrast, JPKCSS has stronger values with 7:1 on `--jpk-page` and `--jpk-surface`. Your own value replaces those too. Choose one that reaches 7:1, like the blue above, or set a stronger one inside `@media (prefers-contrast: more)`.

### Do not register colours

Do not register the colour tokens with `@property` as `<color>`. The browser would then choose between light and dark once, on `<html>`, and hand down that fixed colour. A dark area on a light page would keep the light colours.

## Light and dark

The page follows the system. To set one mode, write it on `<html>`:

```html
<html lang="en" data-theme="light">
```

You need this when your own CSS sets a fixed background or a fixed text colour, but not both. Otherwise the other one changes with the system and the text can become unreadable.

### One area

`data-theme` also works on a part of the page.

{% example "theming-areas" %}

The area gets its own background and text colour, but no padding. The notices here bring their own. For a plain `<section>`, add the padding in your CSS.

### Always dark

Code blocks (`<pre>`), the page header (a `<header>` directly in the `<body>`) and the [terminal window]({{ "/classes/" | url }}) `.jpk-terminal` are dark in both modes. They use the dark half of every token. In print, everything is light.

## A theme switch

The switch at the top of this page is a `<select>` and a few lines of JavaScript. Take it over if you like:

{% code "theming-switch" %}

```js
const root = document.documentElement;
const saved = localStorage.getItem("my-theme");
if (saved) root.dataset.theme = saved;

document.addEventListener("DOMContentLoaded", () => {
	const select = document.getElementById("theme");
	select.value = saved ?? "";
	select.closest("label").hidden = false;
	select.addEventListener("change", () => {
		if (select.value) {
			root.dataset.theme = select.value;
			localStorage.setItem("my-theme", select.value);
		} else {
			delete root.dataset.theme;
			localStorage.removeItem("my-theme");
		}
	});
});
```

Load the script in the `<head>` without `defer`, so that the saved mode applies before the page appears. Without JavaScript the switch stays hidden and the system decides. The [complete file](https://github.com/JPKCom/jpkcss/blob/main/site/assets/theme.js) also copes with blocked storage.

## Fonts

```css
:root {
	--jpk-font-text: Georgia, serif;
	--jpk-font-mono: "Courier New", monospace;
}
```

`--jpk-font-mono` is not only for code. Headings, buttons and captions use it too. If you want headings in the text font, add one rule:

```css
h1, h2, h3, h4, h5, h6 {
	font-family: var(--jpk-font-text);
}
```

Start from `jpkcss.min.css` when you bring your own fonts. The brand variant sets code and buttons to 87.5 % width, which suits Martian Mono and also narrows other fonts that have a variable width.

## All tokens

The values are those of `jpkcss.min.css`. The brand variant differs only in the two font tokens.

### Grounds and lines

{% tokens "ground" %}

### Text and roles

{% tokens "text" %}

### Text on filled colours

{% tokens "fill" %}

### Syntax colours

{% tokens "syntax" %}

### Type

{% tokens "type" %}

### Space, corners and page

{% tokens "space" %}
