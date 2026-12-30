/* JPKCSS — test server and page helper for the browser checks — © Jean Pierre Kolb — MIT License */

import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("../..", import.meta.url)));
/** The built docs; JPKCSS_SITE names another folder in this project. */
export const SITE = process.env.JPKCSS_SITE ?? "_site";
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".json": "application/json", ".txt": "text/plain", ".xml": "application/xml" };

const cells = (tag, row) => Array.from({ length: 12 }, (_, i) => `<${tag}${tag === "th" ? ' scope="col"' : ""}>${row} column ${i + 1}</${tag}>`).join("");
const WIDE = `<thead><tr>${cells("th", "Head")}</tr></thead><tbody><tr>${cells("td", "First")}</tr><tr>${cells("td", "Second")}</tr></tbody>`;

/**
 * Serves the repository. /page/<css>/<fixture> is a fixture with that stylesheet, also in place of the
 * simple.css link of the pandoc pages. /fallback/ is dist/ for a browser that does not know light-dark().
 * /jpkcss/ is the built docs site.
 */
export async function startServer() {
	const server = createServer(async (request, response) => {
		const path = normalize(decodeURIComponent(new URL(request.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
		try {
			let file = path;
			let edit = null;
			const page = path.match(/^\/page\/(fallback-)?([\w.-]+?)\/(.+)$/);
			if (page) {
				const css = `/${page[1] ? "fallback" : "dist"}/${page[2]}`;
				file = `/tests/fixtures/${page[3]}`;
				edit = (html) => html.replaceAll("{{css}}", css).replaceAll("{{wide}}", WIDE).replace(/https:\/\/cdnjs[^"]*simple\.min\.css/, css);
			} else if (path.startsWith("/fallback/")) {
				file = path.replace("/fallback/", "/dist/");
				if (file.endsWith(".css")) edit = (css) => css.replaceAll("light-dark(", "unknown-function(");
			} else if (path.startsWith("/jpkcss/")) {
				file = path.replace("/jpkcss/", `/${SITE}/`);
				if (file.endsWith("/")) file += "index.html";
			}
			let body = await readFile(join(ROOT, file));
			if (edit) body = edit(body.toString("utf8"));
			response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(body);
		} catch {
			response.writeHead(404).end("not found");
		}
	});
	await new Promise((done) => server.listen(0, "127.0.0.1", done));
	return { origin: `http://127.0.0.1:${server.address().port}`, close: () => server.close() };
}

/** open(fixture or path, options) for one check; closeAll() ends what it opened. */
export function opener(browser, origin) {
	const contexts = [];
	return {
		async open(target, { width = 1280, height = 900, scheme = "light", css = "jpkcss-brand.css", fallback = false, media = "screen", forcedColors = "none", contrast = "no-preference", reducedMotion = "no-preference", javaScript = true } = {}) {
			const context = await browser.newContext({ viewport: { width, height }, colorScheme: scheme, forcedColors, contrast, reducedMotion, javaScriptEnabled: javaScript, bypassCSP: true });
			contexts.push(context);
			const page = await context.newPage();
			page.setDefaultTimeout(10_000);
			const url = target.startsWith("/") ? target : `/page/${fallback ? "fallback-" : ""}${css}/${target}`;
			const answer = await page.goto(origin + url);
			if (answer.status() !== 200) throw new Error(`${answer.status()} for ${url}`);
			if (media === "print") await page.emulateMedia({ media });
			await page.evaluate(() => document.fonts.ready.then(() => null));
			return page;
		},
		closeAll: () => Promise.all(contexts.map((context) => context.close())),
	};
}

/** Functions for page.evaluate(): install them once per page with page.evaluate(TOOLS). */
export const TOOLS = `
window.rgb = (value) => {
	const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
	canvas.fillStyle = value;
	canvas.fillRect(0, 0, 1, 1);
	const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
	return { r, g, b, a: a / 255 };
};
window.ground = (element) => {
	for (let e = element; e; e = e.parentElement) {
		const c = rgb(getComputedStyle(e).backgroundColor);
		if (c.a > 0.99) return c;
	}
	return { r: 255, g: 255, b: 255, a: 1 };
};
window.ratio = (a, b) => {
	const l = ({ r, g, b }) => [r, g, b].map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
	const [x, y] = [l(a), l(b)].sort((p, q) => q - p);
	return (x + 0.05) / (y + 0.05);
};
window.textRatio = (element) => ratio(rgb(getComputedStyle(element).color), ground(element));
null`;
