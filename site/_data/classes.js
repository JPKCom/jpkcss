/* What each optional class is for, for llms.txt. A test compares the names with the stylesheet. */
const role = (word) => ({ on: "a notice, a `<button>` or a `jpk-button`", does: `gives it the colour for ${word}` });

export default {
	"jpk-notice": { on: "a block such as `<div>` or `<aside>`", does: "a box for a message" },
	"jpk-button": { on: "`<a>`", does: "makes a link look like a button" },
	"jpk-primary": role("the main action"),
	"jpk-info": role("information"),
	"jpk-success": role("success"),
	"jpk-warn": role("a warning"),
	"jpk-danger": role("an error or a deletion"),
	"jpk-cards": { on: "the parent of the cards, best a `<ul>`", does: "puts its children side by side in boxes, as many as fit" },
	"jpk-terminal": { on: "`<figure>` around a `<pre>`, with an optional `<figcaption>` as its title bar", does: "draws a terminal window" },
	"jpk-sidebar": { on: "the parent of `<main>` and one `<nav>` or `<aside>`, also the `<body>`", does: "puts them next to each other, in the order of the HTML" },
};
