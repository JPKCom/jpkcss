/* JPKCSS — the built docs site: both languages complete, links valid, nothing inline — © Jean Pierre Kolb — MIT License
 *
 * Reads _site/, so run "npm run docs" first.
 */

import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { gzipSync } from "node:zlib";
import { transform } from "lightningcss";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SITE = join(ROOT, "_site");
const KEYS = ["index", "start", "typography", "lists-tables", "code", "forms", "media", "interactive", "layout", "classes", "theming", "accessibility", "integration", "browsers", "elements"];
const source = (lang, key) => readFile(join(ROOT, "site", lang, `${key}.md`), "utf8");
const pathOf = (lang, key) => `${lang === "de" ? "de/" : ""}${key === "index" ? "" : `${key}/`}index.html`;
const pages = new Map();
for (const lang of ["en", "de"]) {
	for (const key of KEYS) {
		const file = join(SITE, pathOf(lang, key));
		if (existsSync(file)) pages.set(`${lang}/${key}`, { lang, key, html: await readFile(file, "utf8") });
	}
}
const withoutCode = (html) => html.replace(/<pre[\s\S]*?<\/pre>/g, "");

test("every page exists in both languages, and no other", async () => {
	for (const lang of ["en", "de"]) {
		for (const key of KEYS) assert.ok(pages.has(`${lang}/${key}`), `${lang}/${key} is not built`);
		const files = (await readdir(join(ROOT, "site", lang))).filter((name) => name.endsWith(".md")).map((name) => name.slice(0, -3));
		assert.deepEqual(files.sort(), [...KEYS].sort(), lang);
	}
});

test("both languages have the same order, headings, examples and code blocks", async () => {
	const outline = (text) => ({
		order: text.match(/^order: (\d+)$/m)?.[1],
		headings: [...text.matchAll(/^(#{1,6}) /gm)].map((m) => m[1].length),
		shortcodes: [...text.matchAll(/{% (.*?) %}/g)].map((m) => m[1]),
		fences: text.match(/^```/gm)?.length,
	});
	for (const key of KEYS) assert.deepEqual(outline(await source("de", key)), outline(await source("en", key)), key);
});

test("every example is used, and every text in it is translated", async () => {
	const used = new Set();
	for (const key of KEYS) for (const [, id] of (await source("en", key)).matchAll(/{% (?:example|live|code) "([\w-]+)" %}/g)) used.add(id);
	const files = (await readdir(join(ROOT, "site/_examples"))).map((name) => name.replace(".html", ""));
	assert.deepEqual(files.sort(), [...used].sort());
	for (const [name, { html }] of pages) assert.doesNotMatch(html, /\[\[|\]\]|\|\|/, name);
});

test("page frame", () => {
	for (const [name, { lang, html }] of pages) {
		const live = withoutCode(html);
		assert.match(live, new RegExp(`<html lang="${lang}">`), name);
		assert.equal(live.match(/<h1[ >]/g)?.length, 1, `${name}: h1`);
		assert.equal(live.match(/<main[ >]/g)?.length, 1, `${name}: main`);
		for (const hreflang of ["en", "de", "x-default"]) assert.ok(live.includes(`hreflang="${hreflang}"`), `${name}: ${hreflang}`);
		assert.match(live, /<meta name="description" content="[^"]{40,200}">/, `${name}: description`);
	}
});

test("nothing inline and nothing from other servers, as the Content-Security-Policy demands", () => {
	for (const [name, { html }] of pages) {
		const live = withoutCode(html);
		assert.match(live, /http-equiv="Content-Security-Policy"/, name);
		assert.doesNotMatch(live, /<style|\sstyle="|\son[a-z]+="|javascript:/i, name);
		assert.doesNotMatch(live, /<script(?![^>]*\ssrc=)/, name);
		assert.doesNotMatch(live, /<(?:script|img|iframe|source|video|audio)[^>]*\ssrc="(?:https?:)?\/\//, name);
		assert.doesNotMatch(live, /<link rel="stylesheet" href="(?:https?:)?\/\//, name);
	}
});

test("ids are unique, internal links and anchors exist", () => {
	const idsOf = (html) => [...withoutCode(html).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
	for (const [name, { html }] of pages) {
		const ids = idsOf(html);
		assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], `${name}: double ids`);
		for (const [, href] of withoutCode(html).matchAll(/\s(?:href|src)="([^"]*)"/g)) {
			if (/^(https?:|mailto:|data:)/.test(href)) continue;
			const [path, anchor] = href.split("#");
			let target = html;
			if (path) {
				assert.ok(path.startsWith("/jpkcss/"), `${name}: ${href}`);
				const file = join(SITE, path.slice("/jpkcss/".length), path.endsWith("/") ? "index.html" : "");
				assert.ok(existsSync(file), `${name}: ${href} does not exist`);
				target = [...pages.values()].find((p) => join(SITE, pathOf(p.lang, p.key)) === file)?.html ?? "";
			}
			if (anchor) assert.ok(idsOf(target).includes(anchor), `${name}: ${href} has no target`);
		}
	}
});

test("the docs need at most 1 KB of CSS of their own", async () => {
	const { code } = transform({ filename: "docs.css", code: await readFile(join(ROOT, "site/assets/docs.css")), minify: true });
	assert.ok(gzipSync(code, { level: 9 }).length <= 1024);
});

test("llms.txt names every class and token of the stylesheet, and no other", async () => {
	const text = await readFile(join(SITE, "llms.txt"), "utf8");
	const css = (await readFile(join(ROOT, "dist/jpkcss.css"), "utf8")).replace(/\/\*[\s\S]*?\*\//g, "");
	const names = (source, pattern) => [...new Set([...source.matchAll(pattern)].map((m) => m[1]))].sort();
	assert.deepEqual(names(text, /(?<![\w-])(jpk-[a-z]+)(?![\w-])/g), names(css, /\.(jpk-[\w-]+)/g), "classes");
	assert.deepEqual(names(text, /^- `(--jpk-[\w-]+)`:/gm), names(css, /(--jpk-[\w-]+):/g), "list of tokens");
	for (const name of names(text, /(--jpk-[\w-]*\w)(?!…|-…|[\w-])/g)) assert.ok(css.includes(`${name}:`), `${name} is not a token`);
	assert.doesNotMatch(text, /&(?:lt|gt|amp|quot|#\d+);|\[\[|\{\{|undefined/, "left over from the template");
	assert.ok(text.length < 24000, "short enough to read at once");
	for (const [, path] of text.matchAll(/https:\/\/jpkcom\.github\.io\/jpkcss\/((?!v\d)[^\s)"#]*)/g)) assert.ok(existsSync(join(SITE, path, "index.html")), path);
});
