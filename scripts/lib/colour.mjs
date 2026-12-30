/* JPKCSS — colour maths for the tests and the docs — © Jean Pierre Kolb — MIT License */

export const parseHex = (hex) => {
	const digits = hex.replace("#", "");
	const full = digits.length === 3 ? [...digits].map((c) => c + c).join("") : digits;
	if (!/^[\da-f]{6}$/i.test(full)) throw new Error(`not a hex colour: ${hex}`);
	return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
};

const toHex = (rgb) => `#${rgb.map((v) => v.toString(16).padStart(2, "0")).join("")}`;

const luminance = (hex) => {
	const [r, g, b] = parseHex(hex).map((v) => {
		const c = v / 255;
		return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** WCAG contrast ratio of two hex colours. */
export function contrast(a, b) {
	const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
	return (high + 0.05) / (low + 0.05);
}

/** `share` of `colour` over `ground`, mixed like color-mix(in srgb, …). */
export function mix(colour, ground, share) {
	const over = parseHex(ground);
	return toHex(parseHex(colour).map((v, i) => Math.round(v * share + over[i] * (1 - share))));
}
