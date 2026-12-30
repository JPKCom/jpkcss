/* JPKCSS — read the design tokens and write the fallback palettes — © Jean Pierre Kolb — MIT License */

const DECLARATION = /--jpk-([\w-]+):\s*([^;]+);/g;
const PAIR = /^light-dark\(\s*([^,]+?)\s*,\s*([^)]+?)\s*\)$/;

/** All light-dark() pairs in a piece of CSS as { name: [light, dark] }, name without "--jpk-". */
export function readPairs(css) {
	const pairs = {};
	for (const [, name, value] of css.matchAll(DECLARATION)) {
		const pair = value.trim().match(PAIR);
		if (pair) pairs[name] = [pair[1], pair[2]];
	}
	return pairs;
}

/** All public tokens in a piece of CSS as { name: value }; the first declaration counts. */
export function readTokens(css) {
	const tokens = {};
	for (const [, name, value] of css.matchAll(DECLARATION)) tokens[name] ??= value.trim();
	return tokens;
}

const declarations = (pairs, half) =>
	Object.entries(pairs)
		.map(([name, pair]) => `--jpk-${name}: ${pair[half]};`)
		.join("\n");

/** Fill the two fallback blocks of tokens.css, so that no colour is maintained twice. */
export function withFallback(css) {
	const pairs = readPairs(css);
	const blocks = { light: declarations(pairs, 0), dark: `color-scheme: dark;\n${declarations(pairs, 1)}` };
	let result = css;
	for (const [name, block] of Object.entries(blocks)) {
		const mark = `/* @fallback ${name} */`;
		if (result.split(mark).length !== 2) throw new Error(`tokens.css needs exactly one "${mark}"`);
		result = result.replace(mark, () => block);
	}
	return result;
}
