/* JPKCSS — what the built files must contain — © Jean Pierre Kolb — MIT License */

import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { test } from "node:test";
import { gzipSync } from "node:zlib";
import { transform } from "lightningcss";
import { buildCss, compareDist } from "../scripts/build.mjs";

const files = await buildCss();
const text = (name) => files.get(name).toString("utf8");
const LAYERS = ["reset", "tokens", "base", "layout", "components", "pandoc", "modes"];
const CSS = ["jpkcss.css", "jpkcss.min.css", "jpkcss-brand.css", "jpkcss-brand.min.css"];

test("all variants and the font licences are built", () => {
	for (const name of [...CSS, "fonts/OFL-InstrumentSans.txt", "fonts/OFL-MartianMono.txt", "fonts/OFL-JetBrainsMono.txt"]) {
		assert.ok(files.has(name), name);
	}
});

test("dist/ is what src/ gives", async () => {
	assert.deepEqual(await compareDist(files), []);
});

test("light-dark() stays native, older syntax for the fallback browsers", () => {
	for (const name of CSS) {
		const css = text(name);
		assert.match(css, /light-dark\(/, name);
		assert.doesNotMatch(css, /--lightningcss-/, name);
		assert.doesNotMatch(css, /@media[^{]*[<>]=?/, `${name}: range syntax in a media query`);
		assert.doesNotMatch(css, /[{};,]\s*&/, `${name}: nesting`);
		assert.match(css, /@supports not \(color: ?light-dark\(red, ?red\)\)/, name);
	}
});

test("the built files carry both fallback palettes", () => {
	for (const name of CSS) {
		const css = text(name).split("@supports not")[1];
		assert.match(css, /--jpk-page: ?#f5f5f7/, name);
		assert.match(css, /--jpk-page: ?#282a36/, name);
		assert.doesNotMatch(text(name), /@fallback/, name);
	}
});

test("no declaration lost its value", () => {
	for (const name of CSS) assert.doesNotMatch(text(name), /[\w-]+:\s*[;}]/, name);
});

test("no rule outside the layers, and the layers in the right order", () => {
	for (const name of CSS) {
		const order = [];
		transform({
			filename: name,
			code: files.get(name),
			visitor: {
				StyleSheet(sheet) {
					for (const rule of sheet.rules) {
						if (rule.type === "layer-statement") order.push(...rule.value.names.map((n) => n.join(".")));
						else if (rule.type === "layer-block") order.push(rule.value.name.join("."));
						else assert.ok(["font-face", "ignored"].includes(rule.type), `${name}: ${rule.type} outside the layers`);
					}
				},
			},
		});
		assert.deepEqual([...new Set(order)], LAYERS.map((l) => `jpkcss.${l}`), name);
	}
});

test("!important only against pandoc's own style", async () => {
	for (const part of (await readdir(new URL("../src/", import.meta.url))).filter((name) => name.endsWith(".css") && name !== "pandoc.css")) {
		const css = (await readFile(new URL(`../src/${part}`, import.meta.url), "utf8")).replace(/\/\*[\s\S]*?\*\//g, "");
		assert.doesNotMatch(css, /!important/, part);
		assert.doesNotMatch(css, /@property/, part);
	}
});

test("every font file in the CSS exists, only the brand variant loads fonts", () => {
	assert.doesNotMatch(text("jpkcss.css"), /@font-face|url\(/);
	const urls = [...text("jpkcss-brand.css").matchAll(/url\("?([^")]+)"?\)/g)].map((m) => m[1]);
	assert.equal(urls.length, 7);
	for (const url of urls) assert.ok(files.has(url), url);
});

test("size limit", () => {
	assert.ok(gzipSync(files.get("jpkcss.min.css"), { level: 9 }).length <= 8192);
});

test("dependencies are pinned and only used in development", async () => {
	const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
	assert.equal(pkg.private, true);
	assert.equal(pkg.dependencies, undefined);
	for (const [name, version] of Object.entries(pkg.devDependencies)) assert.match(version, /^\d+\.\d+\.\d+$/, name);
	const npmrc = await readFile(new URL("../.npmrc", import.meta.url), "utf8");
	for (const line of ["ignore-scripts=true", "save-exact=true", "engine-strict=true", "min-release-age=7"]) assert.ok(npmrc.split("\n").includes(line), line);
});
