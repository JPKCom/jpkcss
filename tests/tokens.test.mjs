/* JPKCSS — contrast of every pair of tokens a page can produce — © Jean Pierre Kolb — MIT License */

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { contrast, mix } from "../scripts/lib/colour.mjs";
import { readPairs, withFallback } from "../scripts/lib/tokens.mjs";

const read = (name) => readFile(new URL(`../src/${name}.css`, import.meta.url), "utf8");
const source = await read("tokens");
const pairs = readPairs(source);
const more = readPairs(await read("modes"));
const TINTS = ["value", "link", "success", "warn", "danger"];
const TEXT = ["fg", "body", "muted", "link", "accent", "value", "success", "warn", "danger"];
const SYNTAX = Object.keys(pairs).filter((name) => name.startsWith("syntax-"));

const atLeast = (minimum, a, b, label) => {
	const ratio = contrast(a, b);
	assert.ok(ratio >= minimum, `${label}: ${ratio.toFixed(2)}:1, needs ${minimum}:1`);
};

for (const [half, mode] of ["light", "dark"].entries()) {
	const colour = (name) => pairs[name][half];
	const grounds = { page: colour("page"), surface: colour("surface"), hover: colour("hover"), "code-chip": colour("code-chip") };
	for (const role of TINTS) {
		for (const base of ["page", "surface"]) grounds[`${role} tint on ${base}`] = mix(colour(role), colour(base), 0.1);
	}

	test(`${mode}: text 4.5:1 and control edges 3:1 on every ground`, () => {
		for (const [ground, value] of Object.entries(grounds)) {
			for (const name of TEXT) atLeast(4.5, colour(name), value, `${name} on ${ground}`);
			atLeast(3, colour("line-strong"), value, `line-strong on ${ground}`);
		}
	});

	test(`${mode}: text on filled colours`, () => {
		for (const role of [...TINTS, "accent"]) {
			atLeast(4.5, colour("ink"), colour(role), `ink on ${role}`);
			atLeast(4.5, colour("ink"), mix(colour(role), colour("fg"), 0.85), `ink on ${role}, hover`);
		}
		atLeast(7, colour("mark-ink"), colour("mark"), "mark-ink on mark");
	});

	test(`${mode}: code surface`, () => {
		for (const name of SYNTAX) atLeast(4.5, colour(name), colour("terminal"), name);
		for (const name of TEXT) atLeast(4.5, colour(name), colour("terminal"), `${name} on terminal`);
		atLeast(3, colour("line-strong"), colour("terminal"), "scrollbar on terminal");
	});

	test(`${mode}: 7:1 when the visitor asks for more contrast`, () => {
		for (const name of TEXT) {
			const value = (more[name] ?? pairs[name])[half];
			for (const base of ["page", "surface"]) atLeast(7, value, colour(base), `${name} on ${base}`);
			atLeast(7, value, (more["code-chip"] ?? pairs["code-chip"])[half], `${name} on code-chip`);
		}
	});
}

test("the fallback carries every colour in both blocks", () => {
	const css = withFallback(source).split("@supports not")[1];
	for (const [name, [light, dark]] of Object.entries(pairs)) {
		assert.equal(css.split(`--jpk-${name}: ${light};`).length + css.split(`--jpk-${name}: ${dark};`).length - 2, light === dark ? 4 : 2, name);
	}
});
