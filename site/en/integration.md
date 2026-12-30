---
key: integration
order: 12
title: Integration
description: Addresses and versions, a Content Security Policy, JPKCSS next to your own CSS, with pandoc, and moving over from simple.css.
---

JPKCSS is one CSS file. This page says where to load it from and how it gets along with the CSS you already have. For a first page, [Get started]({{ "/start/" | url }}) is enough.

## Addresses

| Address | What it holds | Use it for |
|---|---|---|
| `/{{ release.major }}/` | the newest version with this major number | most pages |
| `/{{ release.version }}/` | exactly this version, it never changes | pages with an integrity hash |
| `/latest/` | the newest version of all, even if it breaks something | demos only |

All of them start with `{{ release.base }}`. The recommended line is:

```html
<link rel="stylesheet" href="{{ release.base }}/{{ release.major }}/jpkcss.min.css">
```

You get corrections without doing anything. Public tokens, classes and layers are only renamed or removed in a new major version, and that has an address of its own.

### An exact version

With an integrity hash the browser refuses the file if a single character differs. `crossorigin="anonymous"` is needed for that check.

```html
<link rel="stylesheet" href="{{ release.base }}/{{ release.version }}/jpkcss.min.css"
	integrity="{{ release.hashes["jpkcss.min.css"] }}"
	crossorigin="anonymous">
```

Do not put a hash on `/{{ release.major }}/` or `/latest/`: the next version would no longer match, and the page would lose its styles. The hashes of all files are in [`releases.json`](https://github.com/JPKCom/jpkcss/blob/main/releases.json). A hash covers the CSS file, not the fonts it loads.

### Another server

jsDelivr serves the same files from the repository:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/JPKCom/jpkcss@{{ release.version }}/dist/jpkcss.min.css">
```

### Privacy

If you load JPKCSS from GitHub Pages, the browser of every visitor contacts GitHub and passes on their IP address. [Hosting it yourself]({{ "/start/" | url }}) avoids that.

## Content Security Policy

JPKCSS needs permission for its stylesheet and, in the brand variant, for its fonts. It loads no scripts and no images.

```html
<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' {{ release.base }}/; font-src 'self' {{ release.base }}/">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>A page with a policy</title>
	<link rel="stylesheet" href="{{ release.base }}/{{ release.major }}/jpkcss-brand.min.css">
</head>
<body>
	<main>
		<h1>A page with a policy</h1>
	</main>
</body>
</html>
```

If you can set HTTP headers, send the same text as a `Content-Security-Policy` header. If you host JPKCSS yourself, `default-src 'self'` covers it.

## Next to your own CSS

All rules of JPKCSS are in one cascade layer called `jpkcss`. Only the `@font-face` rules of the brand variant are outside.

### Rules without a layer win

Whatever you write without a layer is stronger than the normal rules of JPKCSS. Neither the order of the files nor the specificity of the selectors matters.

```css
h2 {
	border-block-end: 0;
}
```

This also applies to CSS you did not have in mind:

- A reset such as `* { margin: 0; padding: 0 }` removes all the spacing of JPKCSS, and the page column with it. Take it out, or put it in a layer before `jpkcss`.
- If your CSS sets a fixed background or a fixed text colour, but not both, dark mode can make the text unreadable. Use the [tokens]({{ "/theming/" | url }}) for both, or fix the page to one mode with `<html data-theme="light">`.
- If your CSS gives an area a dark ground and light text, headings and bold text in it keep their own colour. Put `data-theme="dark"` on that area, or `data-theme="light"` on a light one. Your background stays.

Two things do not follow this rule. Code blocks are changed with tokens, see [Code]({{ "/code/" | url }}). And `list-style` works only on lists that have a class of their own, see [Lists and tables]({{ "/lists-tables/" | url }}).

### Layers of your own

Between layers, the one named last wins. State the order before any stylesheet is loaded:

```html
<style>
	@layer jpkcss, site;
</style>
<link rel="stylesheet" href="{{ release.base }}/{{ release.major }}/jpkcss.min.css">
<link rel="stylesheet" href="/css/site.css">
```

```css
@layer site {
	h2 {
		border-block-end: 0;
	}
}
```

You can leave out the `@layer` line if JPKCSS is loaded before your own layers. A Content Security Policy like the one above blocks the `<style>` element. In that case put it at the top of a CSS file that is loaded first.

### Only in one area

Tokens are inherited. Set them on an element, and most of them apply to everything in it:

```css
.release-notes {
	--jpk-space-3: .75rem;
}

@supports (color: light-dark(red, red)) {
	.release-notes {
		--jpk-link: light-dark(#0b5d3b, #7ee2b0);
	}
}

.release-notes h2 {
	border-block-end: 0;
}
```

Give colours as a pair for light and dark, otherwise one of the two modes gets the wrong one. The [theming page]({{ "/theming/" | url }}) explains the `@supports` line.

Five tokens are read only once, at the top of the page: `--jpk-body`, `--jpk-font-text`, `--jpk-text-base`, `--jpk-leading` and `--jpk-focus-color`. For running text in an area, set `color`, `font-family`, `font-size` or `line-height` on the element itself. For the focus ring, set `--jpk-focus-color` there as well.

There is no build that styles only part of a page: JPKCSS always applies to the whole document.

## Work with an AI assistant

A language model does not know JPKCSS and has to read about it first. The docs work for that, but they are spread over many pages. For tools such as Claude Code there is [one text file with everything they need]({{ "/llms.txt" | url }}): rules, page skeleton, patterns, all classes and all tokens. The names in it are compared with the stylesheet on every build.

Copy this into the `CLAUDE.md` or `AGENTS.md` of your project:

```text
## Styles: JPKCSS

This project uses JPKCSS, a classless CSS framework. Before you write or change HTML or CSS, read the
whole file, not a summary: curl -s {{ release.base }}/llms.txt
Use only the jpk- classes and --jpk- tokens listed there, and write CSS only for what JPKCSS does not cover.
```

The words about the summary matter: some tools shorten a web page before the model sees it, and names get lost.

## Pandoc

One command turns a Markdown file into a finished page:

```sh
pandoc -s -M lang=en -o notes.html \
	--css {{ release.base }}/{{ release.major }}/jpkcss-brand.min.css \
	notes.md
```

With `-s`, pandoc writes a `<style>` element of its own into the page. Its syntax colours are made for a white ground and have no layer, so they would win and be hard to read on the dark code blocks. JPKCSS therefore has a layer for pandoc that sets these colours, the scrolling and the line breaks of code with `!important`. To change the colours, set the `--jpk-syntax-…` tokens. They are listed under [Theming]({{ "/theming/" | url }}).

### A template of your own

CSS cannot repair the HTML. Pandoc's own template has no `<main>`, and it leaves `lang` empty if you do not set it. This short template solves both and has no `<style>` element:

```html
<!DOCTYPE html>
<html lang="$lang$">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>$pagetitle$</title>
$for(css)$
	<link rel="stylesheet" href="$css$">
$endfor$
</head>
<body>
<main>
<h1>$title$</h1>
$body$
</main>
</body>
</html>
```

Save it as `page.html`. The title comes from the metadata of your file, so start your own headings at the second level. Not every browser lets the keyboard reach a scrolling code block without `tabindex="0"`. Add it to each `<pre>` after pandoc has run:

```sh
pandoc --template page.html -M lang=en --css /css/jpkcss.min.css notes.md \
	| sed 's/<pre/<pre tabindex="0"/g' > notes.html
```

A wide table needs a named region around it, so that the keyboard reaches it too. You can write the region in Markdown:

```html
::: {role="region" tabindex="0" aria-label="Prices"}

| Size  | Price |
|-------|-------|
| Small | 4.50  |
| Large | 6.00  |

:::
```

## Moving over from simple.css

Exchange the address in the `<link>`. Most pages need no more than that, because both style plain HTML. What remains are the few classes and your own CSS.

| simple.css | JPKCSS |
|---|---|
| `class="notice"` | `class="jpk-notice"` |
| `class="button"` | `class="jpk-button"`, filled with `class="jpk-button jpk-primary"` |
| `class="current"` in the navigation | `aria-current="page"` |

The variables have these counterparts:

| simple.css | JPKCSS |
|---|---|
| `--bg` | `--jpk-page` |
| `--accent-bg` | `--jpk-surface`, for table heads `--jpk-hover`, for code blocks `--jpk-terminal` |
| `--text` | `--jpk-body`, for headings `--jpk-fg` |
| `--text-light` | `--jpk-muted` |
| `--border` | `--jpk-line`, for fields and buttons `--jpk-line-strong` |
| `--accent` | `--jpk-link` for links, `--jpk-value` for submit buttons, `--jpk-accent` for the current page, checkboxes and quotes |
| `--accent-text` | `--jpk-ink` |
| `--code` | `--jpk-value` |
| `--marked` | `--jpk-mark` |
| `--sans-font` | `--jpk-font-text` |
| `--mono-font` | `--jpk-font-mono`, also for headings and buttons |
| `--standard-border-radius` | `--jpk-radius-s` to `--jpk-radius-xl` |

`--serif-font`, `--border-width`, `--accent-hover`, `--preformatted` and `--disabled` have none. If your own CSS still reads the old names, define them once:

```css
:root {
	--bg: var(--jpk-page);
	--text: var(--jpk-body);
	--border: var(--jpk-line);
	--accent: var(--jpk-link);
}
```

Some things look different on purpose:

- Text is a little smaller and the column wider. `--jpk-text-base` and `--jpk-width` change that.
- Only buttons with `type="submit"` are filled, all others have an outline.
- `<aside>` does not float next to the text. For a side column there is an [optional class]({{ "/classes/" | url }}).
- `<article>` has no frame, and `<section>` has no lines.
- The header is dark in both modes and is not centred.
- Images are not dimmed in dark mode.
- In print, navigation and footer stay, and link addresses are not added.
