# JPKCSS

**English** | [Deutsch](README.de.md)

**A small classless CSS framework: semantic HTML in, a finished and accessible page out.**

**[Docs and demo](https://jpkcom.github.io/jpkcss/)** ·
**[Get started](https://jpkcom.github.io/jpkcss/start/)** ·
**[Every element](https://jpkcom.github.io/jpkcss/elements/)**

You write plain HTML with tags and landmarks. JPKCSS styles type, tables, forms, code and page layout, in a
light and a dark mode. No classes to learn, no build step, no JavaScript.

![The JPKCSS docs in the light theme: a dark header bar, code in a terminal look, cards and a page list](docs/screenshots/en/home-light.png)

## Quick start

```html
<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>My project</title>
	<link rel="stylesheet" href="https://jpkcom.github.io/jpkcss/v1/jpkcss-brand.min.css">
</head>
<body>
	<header><h1>My project</h1></header>
	<main><p>Hello.</p></main>
	<footer><p>Made by me.</p></footer>
</body>
</html>
```

| File | Fonts |
|---|---|
| `jpkcss.min.css` | the fonts of the system |
| `jpkcss-brand.min.css` | Martian Mono and Instrument Sans, hosted next to the CSS |

| Address | What it is |
|---|---|
| `https://jpkcom.github.io/jpkcss/v1/` | the newest 1.x, recommended |
| `https://jpkcom.github.io/jpkcss/1.0.0/` | exactly this version, never changes, with an integrity hash |
| `https://jpkcom.github.io/jpkcss/latest/` | the newest version, for demos only |

To host it yourself, copy the files from [`dist/`](dist/). The brand variant needs the `fonts/` folder next to it.

## Features

- **Classless.** Tags, landmarks and ARIA attributes are enough. A few optional classes cover notices, buttons,
  cards, a terminal window and a side column.
- **Light and dark.** Follows the system. `data-theme="light"` or `data-theme="dark"` sets a mode for the page or
  for one area of it.
- **Your CSS wins.** Every rule sits in a cascade layer, so a rule you write without a layer is stronger. The one
  exception is code blocks, which you change with tokens.
- **Design tokens.** Colours, type, space and shape are custom properties with public names, `--jpk-…`.
- **Accessible.** Tested contrast, a visible focus ring, large targets, real list markers, forced colours,
  more contrast, reduced motion, no sideways scrolling at 320 pixels.
- **Made for docs.** Wide tables and long code scroll in their own box. Pages from `pandoc -s` get readable
  syntax colours without any change.
- **Small.** The stylesheet is about 6 KB compressed.

## For AI agents

[`llms.txt`](https://jpkcom.github.io/jpkcss/llms.txt) holds the rules, patterns, classes and tokens in one file. A
paragraph for your `CLAUDE.md` or `AGENTS.md` is in the
[docs](https://jpkcom.github.io/jpkcss/integration/#work-with-an-ai-assistant).

## Screenshots

| Dark theme | Forms |
|---|---|
| ![The same page in the dark theme](docs/screenshots/en/home-dark.png) | ![Form with text fields, an error message, a checkbox, radio buttons and a slider](docs/screenshots/en/forms.png) |

| Terminal window | Narrow screen |
|---|---|
| ![A terminal window in the dark theme, and the HTML that makes it](docs/screenshots/en/code.png) | ![The start page on a phone, everything in one column](docs/screenshots/en/mobile.png) |

## Browsers

The full design needs Chrome or Edge 123, Firefox 120 or Safari 17.5. Browsers that know cascade layers but not
`light-dark()` get the light palette with dark code blocks. Older ones show the plain HTML.

The automated tests run in Chromium. Firefox, Safari, screen readers and real Windows contrast themes have not been
tested yet. [Reports are welcome](https://github.com/JPKCom/jpkcss/issues).

## Development

Node.js 24 or newer. Put [Socket Firewall Free](https://github.com/SocketDev/sfw-free) (`sfw`) in front of every npm
command.

```sh
sfw npm ci                 # development tools, exactly as in the lockfile
sfw npm run build          # src/ → dist/
sfw npm run docs           # site/ → _site/
sfw npm test               # contrast, layers, docs, releases
sfw npm run test:browser   # layout, states, axe-core in headless Chromium
```

More in [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits and licence

- **Licence:** [MIT](LICENSE) © 2026 Jean Pierre Kolb. It does not cover the `fonts/` folders: the fonts are under
  the [SIL Open Font License 1.1](CREDITS.md#fonts-not-mit).
- **Inspiration:** [simple.css](https://simplecss.org/) by Kev Quirk. JPKCSS contains no code from it.
- **Author:** Jean Pierre Kolb, JPKCom · <https://www.jpkc.com/> · GitHub [@JPKCom](https://github.com/JPKCom)
