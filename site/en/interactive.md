---
key: interactive
order: 7
title: Interactive elements
description: Sections that open and close, dialogs and popovers in plain HTML, plus loading states and reduced motion.
---

HTML can open and close things by itself. JPKCSS styles these elements and brings no script of its own.

## Sections that open

`<details>` hides its content until somebody opens it. The `<summary>` is the part that is always visible. Add `open` if the section should be open from the start.

{% example "interactive-details" %}

## Only one open at a time

Give several `<details>` the same `name`, and opening one closes the others.

{% example "interactive-exclusive" %}

This works from Chrome and Edge 120, Firefox 130 and Safari 17.2. Older browsers ignore the name, and each section opens on its own.

## Dialog

A modal dialog blocks the rest of the page until it is closed. Use it for questions that need an answer first. The button opens it without a script: `command` says what to do, `commandfor` names the dialog.

{% example "interactive-dialog" %}

- `aria-labelledby` gives the dialog its name.
- <kbd>Esc</kbd> closes it too, and the focus returns to the button that opened it.
- A form with `method="dialog"` closes the dialog and sends nothing. Your script can read the answer from `returnValue`.
- `autofocus` puts the focus on the harmless answer.

### Browsers without command

`command` and `commandfor` work from Chrome and Edge 135, Firefox 144 and Safari 26.2. In older browsers the button does nothing. If you support them, add these lines at the end of the page:

```js
if (!("commandForElement" in HTMLButtonElement.prototype)) {
	for (const button of document.querySelectorAll("button[commandfor]")) {
		button.addEventListener("click", () => {
			const dialog = document.getElementById(button.getAttribute("commandfor"));
			if (button.getAttribute("command") === "show-modal") dialog.showModal();
			else dialog.close();
		});
	}
}
```

## Popover

A popover is for extra information. The page behind it stays usable, and a click outside or <kbd>Esc</kbd> closes it. `popovertarget` on the button names the element with the `popover` attribute.

{% example "interactive-popover" %}

It opens in the middle of the window. If you want it elsewhere, position it with your own CSS. Popovers work from Chrome and Edge 114, Firefox 125 and Safari 17. Older browsers show the content all the time, as a box within the page.

## Loading

`aria-busy="true"` tells assistive technology that an area is still changing. JPKCSS only changes the mouse pointer there and draws no spinner, so say in words what is going on.

{% example "interactive-busy" %}

Remove the attribute when the content has arrived.

## Reduced motion

JPKCSS moves very little: grounds of buttons, summaries and navigation links fade in 0.15 seconds, and jumps within the page scroll smoothly. Both happen only if the visitor has not asked the system for less motion. Do the same for your own effects:

```css
@media (prefers-reduced-motion: no-preference) {
	.photo {
		transition: scale .3s;
	}
}
```
