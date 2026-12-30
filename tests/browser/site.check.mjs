/* JPKCSS — every page of the docs: axe, overflow, theme switch — © Jean Pierre Kolb — MIT License
 *
 * Reads _site/, so run "npm run docs" first.
 */

import { readdir } from "node:fs/promises";
import { runAxe } from "./axe.check.mjs";
import { SITE } from "./helpers.mjs";

const site = new URL(`../../${SITE}/`, import.meta.url);
const files = (await readdir(site, { recursive: true }).catch(() => [])).filter((name) => name.endsWith("index.html"));
const urls = files.map((name) => `/jpkcss/${name.replace("index.html", "")}`).sort();
const checks = {
	async "theme switch: stored, survives a reload, goes back to automatic"({ open, assert }) {
		const page = await open("/jpkcss/", { scheme: "light" });
		const theme = () => page.evaluate(() => [document.documentElement.dataset.theme ?? "", getComputedStyle(document.documentElement).backgroundColor]);
		await page.selectOption("#theme", "dark");
		assert.deepEqual(await theme(), ["dark", "rgb(40, 42, 54)"]);
		await page.reload();
		assert.deepEqual(await theme(), ["dark", "rgb(40, 42, 54)"]);
		assert.equal(await page.inputValue("#theme"), "dark");
		await page.selectOption("#theme", "");
		await page.reload();
		assert.deepEqual(await theme(), ["", "rgb(245, 245, 247)"]);
	},
	async "without JavaScript the switch stays hidden"({ open, assert }) {
		const page = await open("/jpkcss/", { javaScript: false });
		assert.equal(await page.locator("#theme").isVisible(), false);
		assert.equal(await page.locator("main h1").isVisible(), true);
	},
};

for (const url of urls) {
	checks[url] = async ({ open, assert }) => {
		const page = await open(url, { width: 320, reducedMotion: "reduce" });
		const wide = await page.evaluate(() => {
			const limit = document.documentElement.clientWidth;
			return { over: document.documentElement.scrollWidth - limit, limit };
		});
		assert.equal(wide.over, 0, "scrolls sideways at 320 px");
		await page.setViewportSize({ width: 1280, height: 900 });
		for (const colorScheme of ["light", "dark"]) {
			await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
			assert.deepEqual(await runAxe(page), [], colorScheme);
		}
	};
}
export default checks;
