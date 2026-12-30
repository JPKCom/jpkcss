---
key: browsers
order: 13
title: Browsers and versions
description: Which browsers show the full design, what older ones show instead, and what a new version of JPKCSS may change.
---

Current versions of the large browsers know everything the full design needs. Older ones get a simpler page that stays readable.

## Which browser shows what

| Browser | Full design | Light fallback | Plain HTML |
|---|---|---|---|
| Chrome, Edge | from 123 | 99 to 122 | up to 98 |
| Firefox | from 120 | 97 to 119 | up to 96 |
| Safari on macOS and iOS | from 17.5 | 15.4 to 17.4 | up to 15.3 |

The numbers follow from two CSS features, cascade layers and `light-dark()`, and come from [MDN's compatibility data](https://github.com/mdn/browser-compat-data). Only Chromium has been tested so far, see [Accessibility]({{ "/accessibility/" | url }}).

### The light fallback

Browsers without `light-dark()` always get the light palette, even when the system is dark. Code blocks, the page header and terminal windows stay dark, and `data-theme="dark"` still works. The stronger colours for `prefers-contrast: more` are missing. If you change colours, [wrap them in `@supports`]({{ "/theming/" | url }}).

### Plain HTML

Browsers without cascade layers skip every rule. The page then looks as if it had no stylesheet, with all of its content.

## Smaller differences

Some details need a newer browser. The page works without them.

| Detail | Chrome, Edge | Firefox | Safari | Without it |
|---|---|---|---|---|
| Tables fill the column (container units) | 105 | 110 | 16 | They are only as wide as their content. |
| Tinted notices and hover on filled buttons (`color-mix()`) | 111 | 113 | 16.2 | The notice has a plain ground, the button keeps its colour. |
| Hidden skip link, bold labels above their field (`:has()`) | 105 | 121 | 15.4 | The skip link is always visible, a label can sit beside its field. |
| Red edge after a wrong entry (`:user-invalid`) | 119 | 88 | 16.5 | Only `aria-invalid="true"` shows the red edge. |
| `popover` | 114 | 125 | 17 | The content is always visible. |
| Only one open `<details>` per `name` | 120 | 130 | 17.2 | Several can be open at once. |
| Silent list marker (`content` on `::marker`) | 99 | 128 | 27.3 | Screen readers may read out the `❯`. |
| Thin scrollbars (`scrollbar-width`) | 121 | 64 | 18.2 | Scrollbars look as usual. |
| Even lines in headings (`text-wrap: balance`) | 114 | 121 | 17.5 | Lines break as usual. |
| No short last lines (`text-wrap: pretty`) | 117 | not yet | 26 | Lines break as usual. |

## Versions

JPKCSS follows [semantic versioning](https://semver.org/). These names are public:

- tokens, `--jpk-…`
- classes, `jpk-…`
- layers, `jpkcss.…`

Renaming or removing one of them needs a new major version. Names that start with `--_` are internal and can change at any time. The values behind the names, such as a shade or a distance, are not part of this promise.

### Which address to use

| Address | What you get |
|---|---|
| `{{ release.base }}/{{ release.major }}/` | the newest version with this major number, the usual choice |
| `{{ release.base }}/{{ release.version }}/` | exactly this version, it never changes |
| `{{ release.base }}/latest/` | the newest version, also across major versions, only for demos |

Because an exact version never changes, you can secure it with a hash. The browser then refuses a file that differs:

```html
<link rel="stylesheet"
	href="{{ release.base }}/{{ release.version }}/jpkcss.min.css"
	integrity="{{ release.hashes["jpkcss.min.css"] }}"
	crossorigin="anonymous">
```

Do not use `integrity` with `/{{ release.major }}/` or `/latest/`. The next version would no longer match, and the page would lose its design.

The hashes of all files are in [releases.json](https://github.com/JPKCom/jpkcss/blob/main/releases.json), the changes of each version in the [changelog](https://github.com/JPKCom/jpkcss/blob/main/CHANGELOG.md).
