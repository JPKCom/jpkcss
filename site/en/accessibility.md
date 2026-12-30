---
key: accessibility
order: 11
title: Accessibility
description: What JPKCSS does for an accessible page, what remains your job, and what has been tested in which way.
---

A stylesheet cannot make a page accessible. It can avoid barriers and respect the settings of your visitors. This page lists what JPKCSS does, what remains your job, and what has been tested so far.

## What JPKCSS does

- **Contrast.** Text has at least 4.5:1 on every ground of the built-in palette, the edges of fields and buttons at least 3:1, in light and dark. Lines that only decorate are weaker.
- **Focus.** Whatever the keyboard reaches gets a ring 2 pixels wide. Only `<main>` goes without one, because it is just the target of the skip link.
- **Target size.** Buttons, text fields and `<summary>` are at least 44 pixels high at the usual font size. Checkboxes, radio buttons and links in a `<nav>` are at least 24 pixels high.
- **Narrow screens.** The page does not scroll sideways at 320 pixels, not even with the wider text spacing from WCAG 1.4.12. Wide tables and long code scroll in their own box.
- **Forced colours.** Buttons, fields and boxes have real borders, which stay when the system removes backgrounds. The current page in the navigation gets an outline.
- **More contrast.** With `prefers-contrast: more`, text reaches at least 7:1 on the page and on raised areas, a little less on coloured notices, and lines become stronger.
- **Reduced motion.** Smooth scrolling and transitions only run when the visitor has not asked for less motion.
- **Meaning.** Lists stay lists and tables stay tables for assistive technology. The list marker `❯` has an empty text alternative, so that screen readers can skip it in [browsers that support this]({{ "/browsers/" | url }}).

## What remains your job

- **Language and title.** Set `lang` on `<html>` and give every page a `<title>` of its own.
- **Structure.** Use one `<main>`, and do not skip heading levels. [Page layout]({{ "/layout/" | url }}) shows the landmarks and the skip link.
- **Images.** Write an `alt` text, or `alt=""` if the image only decorates. See [Media]({{ "/media/" | url }}).
- **Forms.** Give every field a `<label>`, and connect error messages with their field. See [Forms]({{ "/forms/" | url }}).
- **Tables.** Mark header cells with `<th>` and `scope`, and add a `<caption>` where a title helps. See [Lists and tables]({{ "/lists-tables/" | url }}).
- **Scrolling areas.** Put wide tables into an element with `role="region"`, `tabindex="0"` and a name in `aria-label`. Give long code blocks `tabindex="0"`. Safari does not let the keyboard reach a scrolling area otherwise.
- **Links and buttons.** Their text says what happens. An icon alone needs a name.
- **Your own colours.** [Check their contrast]({{ "/theming/" | url }}).

### Words next to colours

A colour is never enough to carry a meaning. Say it in words as well:

{% example "accessibility-words" %}

## What has been tested

The tests are part of the project and run automatically. Everything that needs a browser runs in headless Chromium.

| What | How |
|---|---|
| Contrast of the built-in colours | calculated for text, edges, filled buttons, coloured notices and syntax colours |
| Every page of these docs, light and dark | axe-core finds no violations |
| A test page with every element | axe-core, without the landmark rules that its nested layouts break on purpose, and with `tabindex="0"` added to its bare wide tables, which axe-core reports otherwise |
| Focus, sizes, edges and states | computed styles on the test page, with the ring checked at every Tab stop for 3:1 |
| Forced colours, more contrast, reduced motion | emulated by Chromium, checked with computed styles and screenshots of checkboxes and radio buttons |
| Sideways scrolling at 320 pixels | measured on every page of these docs, and with wider text spacing on the test pages |
| Roles of lists and tables | read from Chromium's accessibility tree |

Automated tests find only some of the problems a page can have. They do not replace a test by people.

### Not tested yet

- Firefox and Safari
- screen readers
- real Windows contrast themes

If something does not work for you there or anywhere else, please [open an issue](https://github.com/JPKCom/jpkcss/issues).
