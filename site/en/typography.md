---
key: typography
order: 2
title: Typography
description: Headings, paragraphs, links, quotes and all the small elements inside running text.
---

Lines of text stay short enough to read, even when the page column is wider. They end at `--jpk-measure`, which is about 75 to 90 characters, depending on the font. Sizes are in `rem`, so they follow the font size a visitor has set.

## Headings

All six levels are set in the monospaced font. The two largest shrink on small screens. Long words break instead of widening the page, with hyphens if the page has a `lang` attribute.

{% example "headings" %}

Choose the level by the structure of the page, not by its size. If a heading looks too large, [change the token]({{ "/theming/" | url }}).

## Text

{% example "text" %}

Links in running text always keep their underline, because colour alone is not a sign everybody can see. Only links in a `<nav>` go without it.

## Marked, inserted and removed

{% example "edits" %}

Links and code inside these elements take on their text colour, so that they stay readable on the coloured ground.

## Quotes

{% example "quote" %}

## Dividers and addresses

{% example "address" %}
