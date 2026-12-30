/* JPKCSS — build dist/ from src/ — © Jean Pierre Kolb — MIT License
 *
 * node scripts/build.mjs           write dist/ and print the sizes
 * node scripts/build.mjs --check   exit with code 1 when dist/ is not what src/ gives
 */

import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { bundleAsync, Features } from "lightningcss";
import { withFallback } from "./lib/tokens.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "src");
const DIST = join(ROOT, "dist");
const VARIANTS = ["jpkcss", "jpkcss-brand"];

/*
 * The targets are the oldest browsers with cascade layers. They flatten nesting and keep
 * min-width/max-width, which these browsers need. light-dark() must stay as it is: rewritten to
 * helper variables, code blocks would lose their dark ground on a light page.
 */
const version = (major, minor = 0) => (major << 16) | (minor << 8);
const TARGETS = {
	chrome: version(99),
	edge: version(99),
	firefox: version(97),
	safari: version(15, 4),
	ios_saf: version(15, 4),
};

async function bundle(name, minify, banner) {
	const { code } = await bundleAsync({
		filename: join(SRC, `${name}.css`),
		minify,
		targets: TARGETS,
		exclude: Features.LightDark,
		resolver: {
			async read(path) {
				const css = await readFile(path, "utf8");
				return resolve(path) === join(SRC, "tokens.css") ? withFallback(css) : css;
			},
		},
	});
	return Buffer.from(`${banner}\n${Buffer.from(code).toString("utf8").trim()}\n`);
}

/** Everything that belongs in dist/, as a map of relative path to content. */
export async function buildCss() {
	const pkg = JSON.parse(await readFile(join(ROOT, "package.json"), "utf8"));
	const banner = `/*! JPKCSS ${pkg.version} | MIT License | https://github.com/JPKCom/jpkcss */`;
	const files = new Map();
	await Promise.all(
		VARIANTS.flatMap((name) => [
			bundle(name, false, banner).then((css) => files.set(`${name}.css`, css)),
			bundle(name, true, banner).then((css) => files.set(`${name}.min.css`, css)),
		]),
	);
	for (const name of await readdir(join(SRC, "fonts"))) {
		files.set(`fonts/${name}`, await readFile(join(SRC, "fonts", name)));
	}
	return new Map([...files].sort(([a], [b]) => (a < b ? -1 : 1)));
}

/** Differences between dist/ and a fresh build, as readable lines. */
export async function compareDist(files) {
	const problems = [];
	for (const [name, content] of files) {
		const old = await readFile(join(DIST, name)).catch(() => null);
		if (!old) problems.push(`missing: ${name}`);
		else if (!old.equals(content)) problems.push(`differs: ${name}`);
	}
	const entries = await readdir(DIST, { recursive: true, withFileTypes: true }).catch(() => []);
	for (const entry of entries) {
		const name = relative(DIST, join(entry.parentPath, entry.name));
		if (entry.isFile() && !files.has(name)) problems.push(`not part of the build: ${name}`);
	}
	return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const files = await buildCss();
	if (process.argv.includes("--check")) {
		const problems = await compareDist(files);
		if (problems.length) {
			console.error(`dist/ is out of date, run "npm run build":\n  ${problems.join("\n  ")}`);
			process.exit(1);
		}
		console.log("dist/ is up to date");
	} else {
		await rm(DIST, { recursive: true, force: true });
		for (const [name, content] of files) {
			await mkdir(dirname(join(DIST, name)), { recursive: true });
			await writeFile(join(DIST, name), content);
			if (name.endsWith(".css")) {
				const gzip = gzipSync(content, { level: 9 }).length;
				console.log(`${name.padEnd(22)} ${String(content.length).padStart(6)} B  ${String(gzip).padStart(5)} B gzip`);
			}
		}
	}
}
