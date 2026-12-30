---
key: start
order: 1
title: Get started
description: A complete small page to copy, what its parts do, which variant to choose and what you need to host JPKCSS yourself.
---

Copy the page below into a file called `index.html`, open it in your browser and replace the texts with your own. There is nothing to install.

## A complete page

```html
<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Allotment diary</title>
	<link rel="stylesheet" href="{{ release.base }}/{{ release.major }}/jpkcss-brand.min.css">
</head>
<body>
	<a href="#content">Skip to content</a>
	<header>
		<nav aria-label="Main">
			<ul>
				<li><a href="/" aria-current="page">Diary</a></li>
				<li><a href="/plants/">Plants</a></li>
				<li><a href="/contact/">Contact</a></li>
			</ul>
		</nav>
	</header>
	<main id="content" tabindex="-1">
		<h1>Allotment diary</h1>
		<p>What grows, what does not, and what the snails think of it.</p>
		<h2>First week of May</h2>
		<p>The beans are in. The tomatoes stay indoors until the nights are warmer.</p>
	</main>
	<footer>
		<p>Written by Ada Example</p>
	</footer>
</body>
</html>
```

## What the parts do

- `<!DOCTYPE html>` makes the browser follow the current standards.
- `lang` names the language of the page. Screen readers choose their pronunciation by it, and browsers hyphenate by it.
- The `viewport` line makes phones use their real width instead of shrinking the page.
- `<title>` is the text on the tab and in bookmarks. Give every page its own.
- `<link rel="stylesheet">` loads JPKCSS.
- The first link in the `<body>` lets keyboard users jump over the navigation. It stays out of sight until it has the focus. Its `href` is the `id` of `<main>`, and `tabindex="-1"` there lets `<main>` take the focus.
- `<header>` becomes the dark bar at the top. `<nav>` holds the links in a list, and `aria-current="page"` marks the page you are on.
- `<main>` holds the content. Use it once per page.
- `<footer>` closes the page.

[Page layout]({{ "/layout/" | url }}) shows more, for example a second column.

## Choose a variant

`jpkcss-brand.min.css` brings two typefaces of its own, Martian Mono and Instrument Sans. An English page usually loads about 96 KB of fonts for it. `jpkcss.min.css` uses the fonts of the visitor's system and loads nothing else.

Everything apart from the fonts is the same. Link one of the two files, never both. To change your mind later, change the file name.

## Host it yourself

You need the files from the [`dist/` folder of the repository](https://github.com/JPKCom/jpkcss/tree/v{{ release.version }}/dist):

- For the system fonts, `jpkcss.min.css` is enough.
- For the brand variant, take `jpkcss-brand.min.css` and the folder `fonts/`. Keep the folder next to the CSS file, because the CSS looks for the fonts there. Leave the licence texts in it.

Then link your own copy:

```html
<link rel="stylesheet" href="/css/jpkcss-brand.min.css">
```

The files without `.min` have the same rules in a form that is easy to read. Exact versions, integrity hashes and other addresses are described under [Integration]({{ "/integration/" | url }}).

## Where to go next

- [Typography]({{ "/typography/" | url }}), [lists and tables]({{ "/lists-tables/" | url }}) and [forms]({{ "/forms/" | url }}) show the elements you will need first.
- [Every element]({{ "/elements/" | url }}) has all of them on one page.
- [Theming]({{ "/theming/" | url }}) changes colours, fonts and widths.
- [Accessibility]({{ "/accessibility/" | url }}) says what the CSS takes care of and what is left to you.
