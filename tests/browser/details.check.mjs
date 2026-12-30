/* JPKCSS — cases that went wrong once — © Jean Pierre Kolb — MIT License */

import { TOOLS } from "./helpers.mjs";

const css = (page, selector, ...names) => page.evaluate(([s, n]) => { const c = getComputedStyle(document.querySelector(s)); return n.map((x) => c.getPropertyValue(x)); }, [selector, names]);

export default {
	async "link buttons stay readable on hover, in both themes"({ open, assert }) {
		for (const scheme of ["light", "dark"]) {
			const page = await open("details.html", { scheme, reducedMotion: "reduce" });
			await page.evaluate(TOOLS);
			for (const button of await page.locator("a.jpk-button").all()) {
				await button.hover();
				const ratio = await button.evaluate((e) => textRatio(e));
				assert.ok(ratio >= 4.5, `${scheme}, ${await button.getAttribute("class")}: ${ratio.toFixed(2)}`);
			}
			assert.ok((await page.locator("#nav-button").boundingBox()).height >= 44);
		}
	},
	async "dialog and popover open in the middle, also as last child"({ open, assert }) {
		const page = await open("details.html");
		for (const [id, show, hide] of [["dialog", "showModal", "close"], ["pop", "showPopover", "hidePopover"]]) {
			const off = await page.evaluate(([i, s, h]) => {
				const e = document.getElementById(i);
				e[s]();
				const r = e.getBoundingClientRect();
				e[h]();
				return Math.abs(r.top - (innerHeight - r.bottom));
			}, [id, show, hide]);
			assert.ok(off <= 2, `${id} is ${off} px off`);
		}
	},
	async "forced colours: focus differs from pressed and current, no bar behind the header"({ open, assert }) {
		const page = await open("details.html", { forcedColors: "active", reducedMotion: "reduce" });
		for (const id of ["current", "pressed"]) {
			const outline = () => css(page, `#${id}`, "outline-offset", "outline-color", "outline-width");
			const before = await outline();
			await page.evaluate((i) => document.getElementById(i).focus({ focusVisible: true }), id);
			assert.notDeepEqual(await outline(), before, id);
		}
		assert.deepEqual(await css(page, "#footer", "border-image-source"), ["none"]);
	},
	async "print: no bar behind the footer"({ open, assert }) {
		assert.deepEqual(await css(await open("details.html", { media: "print" }), "#footer", "border-image-source"), ["none"]);
	},
	async "dark areas: accent colour, and the focus ring also without light-dark()"({ open, assert }) {
		assert.deepEqual(await css(await open("details.html"), "#dark-check", "accent-color"), ["rgb(189, 147, 249)"]);
		const page = await open("details.html", { fallback: true });
		await page.evaluate(() => document.getElementById("dark-button").focus({ focusVisible: true }));
		assert.deepEqual(await css(page, "#dark-button", "outline-color"), ["rgb(255, 121, 198)"]);
	},
	async "lists: a class decides about the marker, loose tasks have only the checkbox"({ open, assert }) {
		const page = await open("details.html");
		const marker = (selector) => page.evaluate((s) => [getComputedStyle(document.querySelector(s), "::marker").content, getComputedStyle(document.querySelector(s)).listStyleType], selector);
		assert.deepEqual(await marker("#plain li"), ["normal", "none"]);
		assert.deepEqual(await marker("#disc li"), ["normal", "disc"]);
		assert.deepEqual((await marker("#loose > li"))[1], '""');
	},
	async "long code beside text breaks in a named region too"({ open, assert }) {
		const page = await open("details.html");
		assert.ok(await page.evaluate(() => { const r = document.getElementById("region"); return r.scrollWidth <= r.clientWidth; }));
	},
	async "forms: space between fields, a missing required choice is marked"({ open, assert }) {
		const page = await open("details.html");
		const gap = await page.evaluate(() => document.getElementById("label-b").getBoundingClientRect().top - document.getElementById("a").getBoundingClientRect().bottom);
		assert.ok(gap >= 12, `${gap} px`);
		await page.click("#send");
		await page.evaluate(() => document.activeElement.blur());
		assert.deepEqual(await css(page, "#must", "outline-style", "outline-color"), ["solid", "rgb(196, 16, 24)"]);
	},
	async "the footer bar reaches the end of the page when a script follows"({ open, assert }) {
		const page = await open("details.html", { height: 300 });
		assert.ok(await page.evaluate(() => Math.abs(document.documentElement.scrollHeight - (document.getElementById("footer").getBoundingClientRect().bottom + scrollY)) <= 1));
	},
	async "a closed popover in the header is hidden, an open one shows"({ open, assert }) {
		const page = await open("details.html");
		assert.deepEqual(await css(page, "#menu", "display"), ["none"]);
		await page.click("#menu-open");
		assert.deepEqual(await css(page, "#menu", "display"), ["flex"]);
	},
	async "text on filled colours keeps 4.5:1, whatever element it is in"({ open, assert }) {
		for (const scheme of ["light", "dark"]) {
			const page = await open("details.html", { scheme, reducedMotion: "reduce" });
			await page.evaluate(TOOLS);
			const low = () => page.evaluate(() => [...document.querySelectorAll("#filled *, nav a *, #marked *")].map((e) => [textRatio(e).toFixed(2), e.outerHTML]).filter(([r]) => r < 4.5));
			assert.deepEqual(await low(), [], scheme);
			await page.hover("#marked a");
			assert.deepEqual(await low(), [], `${scheme}, hover`);
			assert.ok(parseFloat((await page.evaluate(() => { const a = document.querySelector("#marked a"); a.focus({ focusVisible: true }); return getComputedStyle(a).outlineOffset; }))) < 0, "the ring lies inside the mark");
		}
	},
	async "the label of a checkbox stays beside it, wrapped fields have space"({ open, assert }) {
		const page = await open("details.html");
		assert.deepEqual(await css(page, "#agree-label", "display", "font-weight"), ["inline", "400"]);
		const gap = await page.evaluate(() => document.getElementById("field-2").getBoundingClientRect().top - document.getElementById("field-1").getBoundingClientRect().bottom);
		assert.ok(gap >= 12, `${gap} px`);
	},
	async "the header starts at the top of the page, sections keep their distance"({ open, assert }) {
		const page = await open("details.html");
		assert.equal(await page.evaluate(() => document.getElementById("header").getBoundingClientRect().top + scrollY), 0);
		const gap = await page.evaluate(() => { const s = document.getElementById("second-section"); return s.getBoundingClientRect().top - s.previousElementSibling.lastElementChild.getBoundingClientRect().bottom; });
		assert.ok(gap >= 32, `${gap} px`);
	},
	async "terminal sessions keep their line breaks, a lone height its effect"({ open, assert }) {
		const page = await open("details.html");
		assert.deepEqual(await css(page, "#session kbd", "white-space", "display"), ["pre", "inline"]);
		assert.equal(await page.evaluate(() => document.getElementById("logo").getBoundingClientRect().height), 40);
	},
	async "read-only differs from editable in forced colours"({ open, assert }) {
		const page = await open("details.html", { forcedColors: "active" });
		assert.notDeepEqual(await css(page, "#readonly", "border-top-style"), await css(page, "#editable", "border-top-style"));
	},
	async "a table in a dialog gets the width it needs"({ open, assert }) {
		const page = await open("details.html");
		assert.ok(await page.evaluate(() => { document.getElementById("table-dialog").showModal(); const t = document.getElementById("dialog-table"); return t.scrollWidth <= t.clientWidth; }));
	},
	async "line numbers of pandoc stay inside the box"({ open, assert }) {
		const page = await open("numbered.html");
		const [box, number] = await page.evaluate(() => {
			const pre = document.querySelector("pre");
			const code = document.querySelector("pre a").getBoundingClientRect();
			return [pre.getBoundingClientRect().left, code.left];
		});
		assert.ok(number >= box, `${number} and ${box}`);
	},
	async "code alone in a table cell stays in one piece, text beside it stays readable"({ open, assert }) {
		const page = await open("details.html");
		for (const width of [1280, 640, 320]) {
			await page.setViewportSize({ width, height: 800 });
			assert.equal(await page.evaluate(() => document.querySelector("#constants code").getClientRects().length), 1, `${width} px`);
			assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `no overflow at ${width} px`);
		}
		await page.setViewportSize({ width: 1280, height: 800 });
		assert.ok(await page.evaluate(() => { const t = document.getElementById("constants"); return t.scrollWidth <= t.clientWidth; }), "a wide page shows the whole table");
	},
	async "search form: field and button end on the same line"({ open, assert }) {
		const page = await open("details.html");
		const rows = await page.evaluate(() => [...document.querySelectorAll(".row")].flatMap((form) => [...form.querySelectorAll("button, .jpk-button")].map((button) => form.querySelector("input").getBoundingClientRect().bottom - button.getBoundingClientRect().bottom)));
		assert.equal(rows.length, 3);
		for (const difference of rows) assert.ok(Math.abs(difference) < 1, `${difference} px`);
	},
	async "sections have the same space above them after every element, none when they come first"({ open, assert }) {
		const page = await open("details.html");
		const gaps = await page.evaluate(() => [...document.querySelectorAll("#before-section > div")].map((box) => {
			const heading = box.querySelector("h2");
			const before = [...box.children].filter((e) => e.getClientRects().length && e !== heading.parentElement).at(-1);
			return Math.round(heading.getBoundingClientRect().top - (before ? before.getBoundingClientRect().bottom : box.getBoundingClientRect().top));
		}));
		assert.deepEqual(gaps, [32, 32, 32, 32, 0]);
	},
};
