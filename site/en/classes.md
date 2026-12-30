---
key: classes
order: 9
title: Optional classes
description: The few classes of JPKCSS for notices, buttons, cards, terminal windows and a side column.
---

A page looks finished without any class. These few cover what HTML has no element for. All names start with `jpk-`, so that they stay apart from your own.

## All classes

| Class | Goes on | What it does |
|---|---|---|
| `jpk-notice` | a block such as `<div>` or `<aside>` | a box for a message |
| `jpk-button` | `<a>` | makes a link look like a button |
| `jpk-info`, `jpk-success`, `jpk-warn`, `jpk-danger`, `jpk-primary` | a notice or a button | gives it the colour of a role |
| `jpk-cards` | the parent of the cards, such as `<ul>` | puts its children side by side in boxes |
| `jpk-terminal` | `<figure>` around a `<pre>` | draws a terminal window |
| `jpk-sidebar` | the element around `<main>` and one `<nav>` or `<aside>` | puts them next to each other |

## Notices

{% example "classes-notices" %}

Not everybody sees the colour, and a screen reader does not announce it. So start each notice with a word that says what it is.

## Buttons

{% example "classes-buttons" %}

A link leads somewhere, a button does something. Choose the element first: `jpk-button` changes only the look. A real `<button>` needs no class.

The role classes work on both. A button with `type="submit"` already looks like `jpk-primary`, and a role class changes its colour. More about buttons is under [Forms]({{ "/forms/" | url }}).

## Cards

{% example "classes-cards" %}

Each direct child becomes a card. A card is at least `16rem` wide, and there are as many in a row as fit. On a narrow screen they stand one below the other.

A list tells screen readers how many cards there are. A `<div>` with `<article>` elements works as well.

## Terminal window

{% example "classes-terminal" %}

The `<figcaption>` becomes the title bar. The three dots come from the stylesheet. Like every [code block]({{ "/code/" | url }}), the window is dark in both modes and light in print.

## Side column

{% code "classes-sidebar" %}

This site is built that way. `<main>` and one `<nav>` or `<aside>` are direct children of the element with the class.

The order in the HTML decides what you see. If the side column comes after `<main>`, it stands on the right, and on narrow screens below the content. If it comes first, it stands on the left, and on narrow screens above the content. The keyboard and screen readers follow the same order.

The two stand next to each other as long as `<main>` gets at least 55 % of the width. With the default sizes that takes about `36rem`.

The class also works on the `<body>`. Header and footer then keep a row of their own. The rest of the page is explained under [Page layout]({{ "/layout/" | url }}).
