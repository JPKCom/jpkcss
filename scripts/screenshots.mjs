/* JPKCSS — screenshots for the READMEs, taken from the built docs — © Jean Pierre Kolb — MIT License */

import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { startServer } from "../tests/browser/helpers.mjs";

const DESKTOP = { width: 1280, height: 800 };
const SHOTS = [
	{ name: "home-light", path: "" },
	{ name: "home-dark", path: "", scheme: "dark" },
	{ name: "forms", path: "elements/", target: "main > form" },
	{ name: "code", path: "classes/", target: ".docs-example:has(.jpk-terminal)", scheme: "dark" },
	{ name: "mobile", path: "", size: { width: 390, height: 800 } },
];
const server = await startServer();
const browser = await chromium.launch();
try {
	await Promise.all(["en", "de"].map(async (lang) => {
		const folder = fileURLToPath(new URL(`../docs/screenshots/${lang}/`, import.meta.url));
		await mkdir(folder, { recursive: true });
		for (const { name, path, target, scheme = "light", size = DESKTOP } of SHOTS) {
			const context = await browser.newContext({ viewport: size, colorScheme: scheme, reducedMotion: "reduce", locale: lang });
			const page = await context.newPage();
			await page.goto(`${server.origin}/jpkcss/${lang === "de" ? "de/" : ""}${path}`);
			await page.evaluate(() => document.fonts.ready.then(() => null));
			if (target) await page.locator(target).first().evaluate((element) => window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY - 24));
			await page.screenshot({ path: `${folder}${name}.png` });
			await context.close();
		}
	}));
} finally {
	await browser.close();
	server.close();
}
