/* JPKCSS — axe-core on the test pages — © Jean Pierre Kolb — MIT License */

import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const axe = await readFile(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");

export async function runAxe(page, options = {}) {
	await page.evaluate(axe);
	const { violations } = await page.evaluate((o) => window.axe.run(document, o), options);
	return violations.map((v) => `${v.id}: ${v.nodes.slice(0, 4).map((n) => `${n.target} (${(n.any[0] ?? n.all[0] ?? n.none[0])?.message ?? ""})`).join("; ")}`);
}

export default {
	async "every element, light and dark"({ open, assert }) {
		for (const scheme of ["light", "dark"]) {
			const page = await open("elements.html", { scheme, reducedMotion: "reduce" });
			// The page nests the sidebar layout with a second <main>, and shows bare wide tables on purpose:
			// the docs recommend the named region for them, because Safari needs its tabindex.
			const off = { enabled: false };
			const rules = { "landmark-no-duplicate-main": off, "landmark-main-is-top-level": off, "landmark-unique": off };
			await page.evaluate(() => document.querySelectorAll("#wide, #card-table, #sidebar-table").forEach((t) => t.setAttribute("tabindex", "0")));
			assert.deepEqual(await runAxe(page, { rules }), [], scheme);
		}
	},
	async "contrast on a pandoc page, light and dark"({ open, assert }) {
		for (const scheme of ["light", "dark"]) {
			const page = await open("pandoc/post-filter.html", { scheme });
			assert.deepEqual(await runAxe(page, { runOnly: ["color-contrast"] }), [], scheme);
		}
	},
};
