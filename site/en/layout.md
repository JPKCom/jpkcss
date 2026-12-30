---
key: layout
order: 8
title: Page layout
description: How header, navigation, main area and footer become a page, how wide the column is, and what happens in print.
---

Write the landmarks of HTML and you have a page: a header bar, a centred column and a footer. The same elements tell screen readers where the parts of the page are.

## A page skeleton

{% code "layout-skeleton" %}

Use one `<main>` per page. As soon as there is more than one `<nav>`, give each an `aria-label` of its own.

## The page column

The column is centred and at most `--jpk-width` wide. On narrow screens `--jpk-gutter` stays free on both sides. Change both on the root element:

```css
:root {
	--jpk-width: 72rem;
	--jpk-gutter: 1.5rem;
}
```

The space at the sides is padding on the `<body>`. If your own CSS sets `padding` on the `<body>`, the column is gone.

Text lines end earlier than a wide column, at `--jpk-measure`. Tables, code and [cards]({{ "/classes/" | url }}) fill it. All tokens are listed under [Theming]({{ "/theming/" | url }}).

## Header and footer

A `<header>` or `<footer>` directly inside the `<body>` spans the window, and its content lines up with the column. The header is dark in both modes. Everywhere else, for example in an `<article>` or in a wrapper `<div>`, both elements stay plain.

## Navigation

Lists in a `<nav>` have no markers, and their links have no underline. Mark the current page with `aria-current="page"`: screen readers announce it, and JPKCSS fills the link. Any other value except `false` looks the same.

{% example "layout-nav" %}

Inside a `<header>` or `<footer>` the list becomes a row that wraps when it runs out of room. The skeleton above has one of each.

## Skip link

A skip link takes keyboard users past the navigation. It needs no class. JPKCSS hides it until it has the focus if all of this is true:

- It is the first element in the `<body>`.
- It points to a place on the same page, such as `#content`. A bare `#` does not count.
- The next element is a `<header>`, a `<nav>`, a `<main>` or a `<div>` with the `<main>` in it.

If one of these is missing, the link stays visible like any other. Give the `<main>` the matching `id` and `tabindex="-1"`, so that it can take the focus.

## Articles and asides

An `<aside>` is a box for a remark next to the text. `<article>` and `<section>` have no look of their own, they only give structure and keep `--jpk-space-5` distance to what stands before them. If you put them side by side in a grid or flex row of your own, set their `margin` to `0`.

{% example "layout-article" %}

For an aside in a column of its own, see the [side column]({{ "/classes/" | url }}).

## A header that stays in view

The header scrolls away with the page. If you want it to stay, add this to your CSS:

```css
@media screen and (min-width: 48em) and (min-height: 40em) {
	:root {
		--jpk-sticky-offset: 7rem;
	}

	body > header {
		position: sticky;
		inset-block-start: 0;
	}
}
```

Set `--jpk-sticky-offset` to the height of your header; `7rem` suits the skeleton above. Links to an anchor then stop below it. The media query lets the header scroll away on small windows, where it would cover too much.

Leave out `z-index` if you can. From `1` upwards the header covers the skip link.

## A page without landmarks

{% code "layout-bare" %}

Content right in the `<body>` gets the same column, and so does a page in a single wrapper `<div>`. That helps with generated pages you cannot change. In your own pages, add at least a `<main>`.

## Print

Pages print in the light colours, code blocks and the header included. The skip link is left out, long code wraps, and wide tables no longer scroll. Everything else is printed. To leave out the navigation, add:

```css
@media print {
	nav {
		display: none;
	}
}
```
