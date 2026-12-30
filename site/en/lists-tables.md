---
key: lists-tables
order: 3
title: Lists and tables
description: Bulleted, numbered, task and description lists, and tables that stay readable on small screens.
---

Lists and tables need nothing but their own elements. A table that is too wide scrolls in itself, so the page never does.

## Bulleted lists

{% example "lists-unordered" %}

The prompt sign is a real list marker with an empty text alternative. The list stays a list for screen readers. For a different marker, give the list a class and set `list-style` in your own CSS. From then on you decide about the marker of that list.

## Numbered lists

{% example "lists-ordered" %}

The attributes `start`, `reversed` and `type` work as usual. From ten items on, or with a `start` value, the list moves in a little further to make room for two digits.

## Task lists

{% example "lists-tasks" %}

The checkbox takes the place of the marker. This happens when the checkbox, or the `<label>` around it, is the first element in the `<li>`. Prefer the version with a label: it gives the checkbox a name, and a click on the text works too.

## Description lists

{% example "lists-description" %}

## Tables

{% example "tables-basic" %}

The `<caption>` names the table. `scope` tells screen readers whether a header cell belongs to its column or to its row. Digits all have the same width, so numbers line up.

## Alignment

Many Markdown tools write the `align` attribute into the cells. It keeps working, in header cells too.

{% example "tables-align" %}

In HTML you write by hand, `align` is obsolete. Use `text-align` in your own CSS instead.

## Wide tables

A bare `<table>` is never wider than its column. If the content needs more room, the table scrolls sideways in itself. You do not have to do anything for that. Only in a flex row of your own does the table need `flex: 1`, because it cannot tell the row how wide it would like to be.

For a table that can get wide, there is a better form. Put it in a region with a name:

{% example "tables-wide" %}

Now the region scrolls instead of the table. This is better for two reasons:

- **Keyboard:** to scroll with the arrow keys, you first have to reach the box with <kbd>Tab</kbd>. Safari does not make scrolling boxes focusable by itself, `tabindex="0"` does.
- **Screen readers:** the name says what the box is about before anybody enters it.

All three attributes are needed: `role="region"`, `tabindex="0"` and a name. Without the name, the table goes back to scrolling in itself. If the table has a caption, give the caption an `id` and use `aria-labelledby` in place of `aria-label`. Give every region on a page a name of its own.

A table that always fits does not need a region. It would only add a stop for the <kbd>Tab</kbd> key.
