---
key: code
order: 4
title: Code
description: Inline code, keys, program output, code blocks, directory trees and syntax colours.
---

Code is set in the monospaced font. Inside a sentence it sits on a small chip, as a block on a dark ground of its own.

## In a sentence

{% example "code-inline" %}

Use `<code>` for code, `<kbd>` for a key and `<samp>` for what a program prints. Give each key its own `<kbd>`.

## Code blocks

{% example "code-block" %}

Code blocks are dark in light mode as well. Long lines do not wrap, the block scrolls sideways. Set `--jpk-code-wrap: pre-wrap` if you would rather have them wrap. A `white-space` rule of your own has no effect there.

Always write `tabindex="0"` on the `<pre>`. It lets people reach the block with <kbd>Tab</kbd> and scroll it with the arrow keys. Safari does not do that by itself.

If you want a title bar above the block, use the [terminal window]({{ "/classes/" | url }}).

## Directory trees

{% example "code-tree" %}

Box drawing characters are as wide as letters, so the columns stay in line. The brand variant brings a small extra font for them. The variant with system fonts relies on the monospaced font of the device.

## Syntax colours

JPKCSS colours code, but it does not analyse it. A tool has to put the `<span>` elements around the words, at build time or on the server. The class names are the ones [pandoc](https://pandoc.org/) writes, so its code blocks get these colours without extra work.

{% example "code-syntax" %}

| Classes | Meaning | Token |
|---|---|---|
| `co` `an` `cv` `do` `in` `wa` | comments and notes in them | `--jpk-syntax-comment` |
| `kw` `cf` `im` `pp` `sc` | keywords, control flow, imports, preprocessor, special characters | `--jpk-syntax-keyword` |
| `st` `ch` `ss` `vs` | strings and characters | `--jpk-syntax-string` |
| `dv` `bn` `fl` `cn` | numbers and constants | `--jpk-syntax-number` |
| `fu` `ex` `at` | functions, extensions, attributes | `--jpk-syntax-function` |
| `dt` `bu` `ot` | types, built-ins, others | `--jpk-syntax-type` |
| `va` | variables | `--jpk-syntax-variable` |
| `op` | operators | `--jpk-syntax-operator` |
| `er` `al` | errors and alerts | `--jpk-syntax-error` |

The classes only work on a `<span>` inside `<code>`.

### Change the colours

Change the token, not the class. These rules carry `!important`, because pandoc writes colours of its own into the page and they would win otherwise. That is why a rule such as `code span.kw { color: … }` in your CSS has no effect.

```css
@supports (color: light-dark(red, red)) {
	:root {
		--jpk-syntax-keyword: light-dark(#8a1c5f, #ffb3da);
	}
}
```

The first value is for print, the second for the screen. The [theming page]({{ "/theming/" | url }}) lists all values.

### Use another highlighter

Leave out the theme of the highlighter and connect its classes to the tokens. This is a start for [Prism](https://prismjs.com/):

```css
.token.comment { color: var(--jpk-syntax-comment); }
.token:is(.keyword, .tag, .atrule) { color: var(--jpk-syntax-keyword); }
.token:is(.string, .attr-value) { color: var(--jpk-syntax-string); }
.token:is(.number, .boolean, .constant) { color: var(--jpk-syntax-number); }
.token:is(.function, .attr-name) { color: var(--jpk-syntax-function); }
.token:is(.class-name, .builtin) { color: var(--jpk-syntax-type); }
.token.variable { color: var(--jpk-syntax-variable); }
.token.operator { color: var(--jpk-syntax-operator); }
```

The same works for every tool that writes classes. A tool that writes colours into `style` attributes ignores the tokens. Choose a dark theme there.

## In print

On paper, code blocks turn light, and the syntax colours change to darker ones. Long lines wrap, so nothing is cut off.
