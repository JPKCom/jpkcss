---
key: index
order: 0
nav: Home
title: "JPKCSS: plain HTML, a finished page"
description: A small classless CSS framework. Write semantic HTML, add one line, get an accessible page with light and dark mode.
---

You write semantic HTML. JPKCSS styles it: type, tables, forms, code and page layout, in a light and a dark mode. There are no classes to learn and there is no build step.

```html
<link rel="stylesheet" href="{{ release.base }}/{{ release.major }}/jpkcss-brand.min.css">
```

That line is the whole installation. [Get started]({{ "/start/" | url }}) shows a complete page.

## What you get

{% live "features" %}

## A look at it

The box shows the result, the block below it the HTML that makes it. This is how every example in these docs works.

{% example "teaser" %}

## Two variants

| File | Fonts | Good for |
|---|---|---|
| `jpkcss-brand.min.css` | Martian Mono and Instrument Sans, hosted next to the CSS | the look of this page |
| `jpkcss.min.css` | the fonts of the system | the smallest page, no font files |

Both share the same rules and the same [design tokens]({{ "/theming/" | url }}).

## Where the idea comes from

[simple.css](https://simplecss.org/) showed how far plain HTML can go with one stylesheet. JPKCSS follows the same idea with code of its own. It adds cascade layers, so that your CSS wins, and design tokens for every colour. It also takes care of wide tables, long code and high contrast modes.
