/* JPKCSS — runs the browser checks in headless Chromium — © Jean Pierre Kolb — MIT License
 *
 * node tests/browser/run.mjs [name …]   all checks, or only those whose file name contains a name
 */

import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import { chromium } from "playwright-core";
import { opener, startServer } from "./helpers.mjs";

const wanted = process.argv.slice(2);
const names = (await readdir(new URL(".", import.meta.url)))
	.filter((name) => name.endsWith(".check.mjs") && (!wanted.length || wanted.some((w) => name.includes(w))))
	.sort();
if (!names.length) throw new Error(`no check file matches: ${wanted.join(", ")}`);
const server = await startServer();
const browser = await chromium.launch();
let failed = 0;

try {
	const queue = [];
	for (const name of names) {
		const checks = (await import(`./${name}`)).default;
		for (const [title, run] of Object.entries(checks)) queue.push({ title: `${name.replace(".check.mjs", "")}: ${title}`, run });
	}
	const total = queue.length;
	const worker = async () => {
		for (let job = queue.shift(); job; job = queue.shift()) {
			const tab = opener(browser, server.origin);
			const start = performance.now();
			try {
				await job.run({ open: tab.open, assert });
				console.log(`ok    ${job.title} (${Math.round(performance.now() - start)} ms)`);
			} catch (error) {
				failed++;
				console.log(`FAIL  ${job.title}\n      ${String(error.message).split("\n").slice(0, 25).join("\n      ")}`);
			} finally {
				await tab.closeAll();
			}
		}
	};
	await Promise.all(Array.from({ length: 4 }, worker));
	console.log(`${total - failed} of ${total} checks passed`);
} finally {
	await browser.close();
	server.close();
}
process.exit(failed ? 1 : 0);
