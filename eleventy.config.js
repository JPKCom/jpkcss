/* JPKCSS — configuration of the docs site — © Jean Pierre Kolb — MIT License */

import { readFileSync } from "node:fs";
import { contrast } from "./scripts/lib/colour.mjs";
import { escapeHtml, highlight } from "./scripts/lib/highlight.mjs";
import { readPairs, readTokens } from "./scripts/lib/tokens.mjs";
import tokenTexts from "./site/_data/tokens.js";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const LABELS = {
	en: { token: "Token", purpose: "Purpose", value: "Value", light: "Light", dark: "Dark", scroll: "Table" },
	de: { token: "Token", purpose: "Zweck", value: "Wert", light: "Hell", dark: "Dunkel", scroll: "Tabelle" },
};

/** Texts in the examples are written [[English||Deutsch]]. */
const translate = (html, lang) => html.replace(/\[\[([\s\S]*?)\|\|([\s\S]*?)\]\]/g, (_, en, de) => (lang === "de" ? de : en));
const snippet = (id, lang) => translate(read(`./site/_examples/${id}.html`).trim(), lang);
const languageOf = (page) => (page.inputPath.includes("/de/") ? "de" : "en");
/* tabindex, because Safari does not let the keyboard reach a scrolling block by itself. */
const codeBlock = (text, language) =>
	`<pre tabindex="0"><code class="sourceCode">${highlight(text, language)}</code></pre>`;
/** Markdown ends an HTML block at a blank line, so generated HTML must not contain one. */
const block = (html) => `${html.replace(/\n(?=\s*\n)/g, "&#10;")}\n`;

const slug = (text) =>
	text.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function markdown(md) {
	md.set({ html: true, typographer: false });
	md.renderer.rules.fence = (tokens, index) => {
		const { content, info } = tokens[index];
		return `${codeBlock(content.trimEnd(), info.trim())}\n`;
	};
	md.core.ruler.push("heading_ids", (state) => {
		const used = new Set();
		state.tokens.forEach((token, i) => {
			if (token.type !== "heading_open" || token.attrGet("id")) return;
			const base = slug(state.tokens[i + 1].children.filter((t) => ["text", "code_inline"].includes(t.type)).map((t) => t.content).join(""));
			let id = base;
			for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
			used.add(id);
			token.attrSet("id", id);
		});
	});
	// Wide tables scroll in a named region that the keyboard reaches.
	const plain = (tokens, i, options, env, self) => self.renderToken(tokens, i, options);
	const open = md.renderer.rules.table_open ?? plain;
	const close = md.renderer.rules.table_close ?? plain;
	/* The name is the heading above the table, with a number when it is not the first one below it. */
	const nameOf = (tokens, index, lang) => {
		let nth = 1;
		for (let i = index - 1; i >= 0; i--) {
			if (tokens[i].type === "table_open") nth++;
			if (tokens[i].type !== "heading_open") continue;
			const heading = tokens[i + 1].children.map((t) => t.content).join("");
			return nth > 1 ? `${heading} ${nth}` : heading;
		}
		return `${LABELS[lang]?.scroll ?? "Table"} ${nth}`;
	};
	md.renderer.rules.table_open = (...args) => `<div role="region" tabindex="0" aria-label="${escapeHtml(nameOf(args[0], args[1], args[3].lang))}">${open(...args)}`;
	md.renderer.rules.table_close = (...args) => `${close(...args)}</div>\n`;
}

export default function (config) {
	config.ignores.add("site/_examples/**");
	config.addPassthroughCopy({ "site/assets": "assets", dist: "assets/jpkcss" });
	config.addWatchTarget("dist/");
	config.addWatchTarget("site/_examples/");
	config.amendLibrary("md", markdown);
	config.addFilter("translate", translate);

	/* {% example "id" %}: live and as code. {% code "id" %}: only as code. */
	config.addShortcode("example", function (id) {
		const lang = languageOf(this.page);
		const html = snippet(id, lang);
		return block(`<div class="docs-example">${html}</div>${codeBlock(html, "html")}`);
	});
	config.addShortcode("live", function (id) {
		return block(snippet(id, languageOf(this.page)));
	});
	config.addShortcode("code", function (id) {
		return block(codeBlock(snippet(id, languageOf(this.page)), "html"));
	});

	/* {% snippet "id" %}: the bare HTML in English, for llms.txt. */
	config.addShortcode("snippet", (id) => snippet(id, "en"));

	/* {% tokens "group" %}: a table made from src/tokens.css, groups in site/_data/tokens.js. */
	config.addShortcode("tokens", function (group) {
		const lang = languageOf(this.page);
		const t = LABELS[lang];
		const css = read("./src/tokens.css");
		const pairs = readPairs(css);
		const values = readTokens(css);
		const names = Object.entries(tokenTexts[group].tokens);
		const coloured = names.every(([name]) => pairs[name]);
		const ground = group === "syntax" ? "terminal" : "page";
		const swatch = (colour) =>
			`<svg width="16" height="16" aria-hidden="true"><rect x=".5" y=".5" width="15" height="15" rx="3" fill="${colour}" stroke="#7b7f95"/></svg>&nbsp;<code>${colour}</code>`;
		const ratio = (name, half) => `${(Math.floor(contrast(pairs[name][half], pairs[ground][half]) * 10) / 10).toFixed(1)}`;
		const head = coloured ? [t.token, t.purpose, t.light, t.dark, ...(tokenTexts[group].contrast ? [tokenTexts[group].contrast[lang]] : [])] : [t.token, t.purpose, t.value];
		const rows = names.map(([name, purpose]) => {
			const cells = coloured
				? [swatch(pairs[name][0]), swatch(pairs[name][1]), ...(tokenTexts[group].contrast ? [`${ratio(name, 0)} / ${ratio(name, 1)}`] : [])]
				: [`<code>${escapeHtml(values[name].replace(/^light-dark\((.*)\)$/, "$1"))}</code>`];
			return `<tr><th scope="row"><code>--jpk-${name}</code></th><td>${purpose[lang]}</td>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
		});
		return block(`<div role="region" tabindex="0" aria-label="${tokenTexts[group].title[lang]}"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`);
	});

	for (const lang of ["en", "de"]) {
		config.addCollection(lang, (api) => api.getFilteredByGlob(`site/${lang}/*.md`).sort((a, b) => a.data.order - b.data.order));
	}

	return {
		dir: { input: "site", output: "_site" },
		pathPrefix: "/jpkcss/",
		markdownTemplateEngine: "njk",
		htmlTemplateEngine: "njk",
	};
}
