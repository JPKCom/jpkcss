/* JPKCSS — overflow, tables, skip link, columns — © Jean Pierre Kolb — MIT License */

const PANDOC = ["harden-trim", "post-filter", "hide-login", "rank-math-options", "acf-references"].map((n) => `pandoc/${n}.html`);
const PAGES = ["elements.html", "plain.html", "layers.html", "details.html", ...PANDOC];
const SPACING = "* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important } p { margin-bottom: 2em !important }";
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

export default {
	async "no page scrolls sideways at 320, 800 and 1280 px"({ open, assert }) {
		for (const file of PAGES) {
			const page = await open(file);
			for (const width of [320, 800, 1280]) {
				await page.setViewportSize({ width, height: 900 });
				assert.equal(await overflow(page), 0, `${file} at ${width}`);
			}
			await page.setViewportSize({ width: 320, height: 900 });
			await page.addStyleTag({ content: SPACING });
			assert.equal(await overflow(page), 0, `${file} at 320 with WCAG 1.4.12 text spacing`);
		}
	},
	async "the same with system fonts"({ open, assert }) {
		for (const file of PAGES) assert.equal(await overflow(await open(file, { width: 320, css: "jpkcss.min.css" })), 0, file);
	},
	async "tables scroll inside, fill their row and keep pandoc's column widths"({ open, assert }) {
		const page = await open("elements.html");
		const sizes = await page.evaluate(() => Object.fromEntries(["small", "wide", "card-table", "sidebar-table"].map((id) => {
			const t = document.getElementById(id);
			return [id, { box: t.clientWidth, inner: t.scrollWidth, row: t.rows[0].getBoundingClientRect().width }];
		})));
		assert.ok(Math.abs(sizes.small.box - sizes.small.row) <= 1, `a small table fills its row: ${JSON.stringify(sizes.small)}`);
		for (const id of ["wide", "card-table", "sidebar-table"]) assert.ok(sizes[id].inner > sizes[id].box, `${id} scrolls`);

		const doc = await open("pandoc/harden-trim.html");
		const off = await doc.evaluate(() => [...document.querySelectorAll("table")].flatMap((t) => {
			const total = t.rows[0].getBoundingClientRect().width;
			return [...t.querySelectorAll("col")].map((col, i) => Math.abs(parseFloat(col.style.width) - (100 * t.rows[0].cells[i].getBoundingClientRect().width) / total));
		}));
		assert.ok(off.length > 0 && Math.max(...off) <= 2, `column widths off by up to ${Math.max(...off).toFixed(1)} points`);
	},
	async "a named region scrolls instead of its table"({ open, assert }) {
		const page = await open("elements.html", { width: 320 });
		const [region, table] = await page.evaluate(() => {
			const r = document.getElementById("region");
			return [r, r.firstElementChild].map((e) => ({ scroll: e.scrollWidth, client: e.clientWidth, overflow: getComputedStyle(e).overflowX }));
		});
		assert.ok(region.scroll > region.client);
		assert.equal(table.overflow, "visible");
		await page.focus("#region");
		await page.keyboard.press("ArrowRight");
		await page.waitForFunction(() => document.getElementById("region").scrollLeft > 0);
	},
	async "skip link: hidden, shown on the first Tab, ordinary first links stay visible"({ open, assert }) {
		const page = await open("elements.html");
		const box = () => page.evaluate(() => document.body.firstElementChild.getBoundingClientRect().width);
		assert.ok((await box()) <= 1);
		await page.keyboard.press("Tab");
		assert.ok((await box()) > 80);
		assert.equal(await page.evaluate(() => document.activeElement.getAttribute("href")), "#content");
		const plain = await open("plain.html");
		assert.ok(await plain.evaluate(() => document.getElementById("loose").getBoundingClientRect().width > 40));
	},
	async "header and footer span the window, their content lines up with the column"({ open, assert }) {
		const page = await open("elements.html");
		const x = await page.evaluate(() => ["body > header h1", "main > h2", "body > footer p"].map((s) => document.querySelector(s).getBoundingClientRect().left));
		assert.deepEqual(x, [x[0], x[0], x[0]]);
		const shot = await page.screenshot({ clip: { x: 0, y: 20, width: 1, height: 1 } });
		const colour = await page.evaluate(async (data) => {
			const image = new Image();
			image.src = `data:image/png;base64,${data}`;
			await image.decode();
			const c = document.createElement("canvas").getContext("2d");
			c.drawImage(image, 0, 0);
			return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3);
		}, shot.toString("base64"));
		assert.deepEqual(colour, [0x19, 0x1a, 0x21], "header bar reaches the left edge of the window");
	},
	async "sidebar: beside main on wide views, one column on narrow ones"({ open, assert }) {
		const page = await open("elements.html");
		const tops = () => page.evaluate(() => [...document.getElementById("sidebar").children].map((e) => Math.round(e.getBoundingClientRect().top)));
		let [nav, main] = await tops();
		assert.equal(nav, main);
		await page.setViewportSize({ width: 400, height: 900 });
		[nav, main] = await tops();
		assert.ok(main > nav);
	},
	async "box drawing characters are as wide as letters"({ open, assert }) {
		const page = await open("elements.html");
		const [letters, lines] = await page.evaluate(() => [...document.querySelectorAll("#ruler span")].map((e) => e.getBoundingClientRect().width));
		assert.ok(Math.abs(letters - lines) < 0.5, `${letters} and ${lines}`);
	},
};
