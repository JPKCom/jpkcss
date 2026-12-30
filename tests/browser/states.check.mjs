/* JPKCSS — focus, form states, themes, modes, pandoc, roles — © Jean Pierre Kolb — MIT License */

import { TOOLS } from "./helpers.mjs";

const PANDOC = ["harden-trim", "post-filter", "hide-login", "rank-math-options", "acf-references"].map((n) => `pandoc/${n}.html`);

export default {
	async "every Tab stop has a visible ring with 3:1"({ open, assert }) {
		for (const scheme of ["light", "dark"]) {
			const page = await open("elements.html", { scheme, reducedMotion: "reduce" });
			await page.evaluate(TOOLS);
			let stops = 0;
			let seenDate = 0;
			for (let i = 0; i < 90; i++) {
				await page.keyboard.press("Tab");
				const stop = await page.evaluate(() => {
					const e = document.activeElement;
					if (!e || e === document.body) return null;
					const s = getComputedStyle(e);
					const inside = parseFloat(s.outlineOffset) < 0;
					return { what: e.outerHTML.slice(0, 80), style: s.outlineStyle, width: parseFloat(s.outlineWidth), ratio: ratio(rgb(s.outlineColor), ground(inside ? e : e.parentElement)) };
				});
				if (!stop) break;
				// Inside a date field the browser moves on to its picker button and draws that ring itself.
				if (stop.what.includes('type="date"') && seenDate++) continue;
				stops++;
				assert.ok(stop.style !== "none" && stop.width >= 2 && stop.ratio >= 3, `${scheme}: ${JSON.stringify(stop)}`);
			}
			assert.ok(stops > 35, `${stops} stops`);
		}
	},
	async "form states differ, also in forced colours"({ open, assert }) {
		for (const forcedColors of ["none", "active"]) {
			const page = await open("elements.html", { forcedColors });
			await page.evaluate(() => { document.getElementById("c-mixed").indeterminate = true; });
			const shot = async (id) => (await page.locator(`#${id}`).screenshot()).toString("base64");
			const [off, on, mixed, rOff, rOn] = await Promise.all(["c-off", "c-on", "c-mixed", "r-off", "r-on"].map(shot));
			assert.ok(new Set([off, on, mixed]).size === 3, `checkbox states, forced colours ${forcedColors}`);
			assert.notEqual(rOff, rOn, `radio states, forced colours ${forcedColors}`);
		}
		const page = await open("elements.html");
		const style = (selector, ...names) => page.evaluate(([s, n]) => { const c = getComputedStyle(document.querySelector(s)); return n.map((x) => c.getPropertyValue(x)); }, [selector, names]);
		assert.deepEqual(await style("#disabled input", "border-top-style", "opacity"), ["dashed", "1"]);
		assert.deepEqual(await style("#disabled button", "border-top-style", "opacity"), ["dashed", "1"]);
		assert.deepEqual(await style("#mail", "border-top-width"), ["2px"]);
		assert.notDeepEqual(await style("#readonly", "background-color"), await style("#form input[name=name]", "background-color"));
	},
	async "hidden wins over every display rule"({ open, assert }) {
		const page = await open("elements.html");
		for (const id of ["hidden-input", "hidden-button", "hidden-cards", "pop", "dialog"]) {
			assert.equal(await page.evaluate((i) => getComputedStyle(document.getElementById(i)).display, id), "none", id);
		}
	},
	async "targets are at least 24 px high, control edges reach 3:1"({ open, assert }) {
		for (const scheme of ["light", "dark"]) {
			const page = await open("elements.html", { width: 320, scheme });
			await page.evaluate(TOOLS);
			const small = await page.evaluate(() => [...document.querySelectorAll("button, input, select, textarea, summary, nav a, .jpk-button")]
				.filter((e) => e.checkVisibility())
				.filter((e) => { const r = e.getBoundingClientRect(); return r.height < 24 || r.width < 24; })
				.map((e) => e.outerHTML.slice(0, 80)));
			assert.deepEqual(small, []);
			const weak = await page.evaluate(() => [...document.querySelectorAll("input:not([type=checkbox], [type=radio], [type=range], [type=file]), select, textarea, button, .jpk-button")]
				.filter((e) => e.checkVisibility())
				.filter((e) => ratio(rgb(getComputedStyle(e).borderTopColor), ground(e.parentElement)) < 3)
				.map((e) => e.outerHTML.slice(0, 80)));
			assert.deepEqual(weak, []);
		}
	},
	async "themes: system, forced, nested, code always dark"({ open, assert }) {
		const DARK = "rgb(25, 26, 33)";
		for (const fallback of [false, true]) {
			for (const scheme of ["light", "dark"]) {
				const page = await open("elements.html", { scheme, fallback, reducedMotion: "reduce" });
				const label = `fallback ${fallback}, system ${scheme}`;
				const bg = (selector) => page.evaluate((s) => getComputedStyle(document.querySelector(s)).backgroundColor, selector);
				const light = "rgb(245, 245, 247)";
				const dark = "rgb(40, 42, 54)";
				assert.equal(await bg(":root"), scheme === "dark" && !fallback ? dark : light, label);
				for (const s of ["#code + pre", "body > header", ".jpk-terminal", "#nested-light pre"]) assert.equal(await bg(s), DARK, `${label}: ${s}`);
				assert.equal(await bg("#nested-dark"), dark, label);
				assert.equal(await bg("#nested-light"), light, label);
				for (const theme of ["light", "dark"]) {
					await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, theme);
					assert.equal(await bg(":root"), theme === "dark" ? dark : light, `${label}, forced ${theme}`);
				}
				await page.evaluate(TOOLS);
				const low = await page.evaluate(() => [...document.querySelectorAll("p, a, code, li, td, th, label, summary, h1, h2, h3, h6, figcaption, dt, dd, button:not(:disabled), cite, small, legend, caption")]
					.filter((e) => e.checkVisibility() && !e.closest("[hidden]"))
					.map((e) => [Math.round(textRatio(e) * 100) / 100, e.outerHTML.slice(0, 90)])
					.filter(([r]) => r < 4.5));
				assert.deepEqual(low, [], label);
			}
		}
	},
	async "a page with its own layers and rules wins"({ open, assert }) {
		const page = await open("layers.html");
		const css = (selector, name) => page.evaluate(([s, n]) => getComputedStyle(document.querySelector(s)).getPropertyValue(n), [selector, name]);
		assert.equal(await css("#b", "padding-top"), "0px");
		assert.equal(await css("#b", "background-color"), "rgb(1, 2, 3)");
		assert.equal(await css("#h2", "color"), "rgb(10, 11, 12)");
		assert.equal(await css("#q", "border-left-color"), "rgb(4, 5, 6)");
		assert.equal(await css("#kw", "color"), "rgb(7, 8, 9)");
	},
	async "pandoc: every syntax colour is readable, on screen and in print"({ open, assert }) {
		for (const file of PANDOC) {
			for (const media of ["screen", "print"]) {
				const page = await open(file, { media, scheme: "dark" });
				await page.evaluate(TOOLS);
				const low = await page.evaluate(() => [...document.querySelectorAll("pre code span[class], pre code")].map((e) => [textRatio(e), e.className, e.textContent.slice(0, 30)]).filter(([r]) => r < 4.5));
				assert.deepEqual(low, [], `${file}, ${media}`);
			}
		}
	},
	async "print: light, code wraps, nothing sticks out"({ open, assert }) {
		for (const file of ["elements.html", "pandoc/post-filter.html"]) {
			const page = await open(file, { media: "print", scheme: "dark", width: 720 });
			const result = await page.evaluate(() => ({
				over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
				code: [...new Set([...document.querySelectorAll("pre, pre > code")].map((e) => getComputedStyle(e).whiteSpace))],
				ground: [...new Set([...document.querySelectorAll("pre")].map((e) => getComputedStyle(e).backgroundColor))],
			}));
			assert.deepEqual(result.code, ["pre-wrap"], file);
			assert.deepEqual(result.ground, ["rgb(255, 255, 255)"], file);
			if (file !== "elements.html") assert.equal(result.over, 0, file);
		}
	},
	async "forced colours: shapes keep an edge"({ open, assert }) {
		const page = await open("elements.html", { forcedColors: "active" });
		const bare = await page.evaluate(() => ["#submit", "#plain", ".jpk-button", ".jpk-notice", "#cards > li", ".jpk-terminal", "details", "aside", "#code + pre", "#mail", "body > header", "body > footer"].filter((s) => {
			const c = getComputedStyle(document.querySelector(s));
			return !["Top", "Bottom"].some((side) => parseFloat(c[`border${side}Width`]) >= 1 && c[`border${side}Style`] !== "none");
		}));
		assert.deepEqual(bare, []);
		assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector("nav a[aria-current]")).outlineStyle), "solid");
	},
	async "more contrast and reduced motion are respected"({ open, assert }) {
		const page = await open("elements.html", { contrast: "more", reducedMotion: "reduce" });
		assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector("#form ::placeholder, h6")).color), "rgb(77, 83, 102)");
		assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), "auto");
		assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector("nav a")).transitionDuration), "0s");
	},
	async "lists and tables keep their roles, the prompt marker is silent"({ open, assert }) {
		const page = await open("elements.html");
		const main = await page.locator("#lists + ul").ariaSnapshot();
		assert.match(main, /- list:/);
		assert.match(main, /- listitem/);
		assert.doesNotMatch(main, /❯/);
		const table = await page.locator("#small").ariaSnapshot();
		for (const role of ["table", "row", "columnheader", "rowheader", "cell"]) assert.match(table, new RegExp(`- ${role}`), role);
		const session = await page.context().newCDPSession(page);
		const { nodes } = await session.send("Accessibility.getFullAXTree");
		for (const [role, selector] of [["table", "table"], ["row", "tr"], ["list", "ul, ol"], ["listitem", "li"]]) {
			const expected = await page.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => e.checkVisibility()).length, selector);
			assert.equal(nodes.filter((n) => !n.ignored && n.role?.value === role).length, expected, role);
		}
		assert.deepEqual(nodes.filter((n) => !n.ignored && String(n.name?.value).includes("❯")).map((n) => n.role?.value), []);
	},
};
