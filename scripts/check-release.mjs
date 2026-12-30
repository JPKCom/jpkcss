/* JPKCSS — checks before a release, and its notes — © Jean Pierre Kolb — MIT License
 *
 * node scripts/check-release.mjs v1.0.0   prints the release notes, or fails when the tag,
 * package.json, the CSS banner, the changelog and releases.json do not agree
 */

import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { hashes } from "./lib/hashes.mjs";

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));

/** The section of one version from the changelog, without its heading. */
export function changelogSection(changelog, version) {
	const start = changelog.indexOf(`\n## [${version}]`);
	if (start < 0) return null;
	const body = changelog.slice(changelog.indexOf("\n", start + 1) + 1);
	const end = body.search(/^## \[/m);
	return (end < 0 ? body : body.slice(0, end)).trim();
}

export async function releaseProblems(tag) {
	const { version } = JSON.parse(await readFile(at("package.json"), "utf8"));
	const releases = JSON.parse(await readFile(at("releases.json"), "utf8"));
	const lock = JSON.parse(await readFile(at("package-lock.json"), "utf8"));
	const problems = [];
	if (lock.version !== version || lock.packages[""].version !== version) problems.push("package-lock.json has another version");
	if (tag !== `v${version}`) problems.push(`the tag is ${tag}, package.json says ${version}`);
	if (!(await readFile(at("dist/jpkcss.min.css"), "utf8")).startsWith(`/*! JPKCSS ${version} |`)) problems.push("the banner in dist/ has another version");
	if (!changelogSection(await readFile(at("CHANGELOG.md"), "utf8"), version)) problems.push(`CHANGELOG.md has no section for ${version}`);
	if (JSON.stringify(releases.versions[version]) !== JSON.stringify(await hashes(at("dist")))) problems.push('releases.json does not match dist/. Raise the version if this one is released already, then run "npm run release:hashes"');
	return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const tag = process.argv[2] ?? "";
	const problems = await releaseProblems(tag);
	if (problems.length) {
		console.error(problems.join("\n"));
		process.exit(1);
	}
	const version = tag.slice(1);
	const { base, versions } = JSON.parse(await readFile(at("releases.json"), "utf8"));
	const rows = ["jpkcss.min.css", "jpkcss-brand.min.css"].map((name) => `| [${name}](${base}/${version}/${name}) | \`${versions[version][name]}\` |`);
	console.log(`${changelogSection(await readFile(at("CHANGELOG.md"), "utf8"), version)}\n\n## Files\n\n| File | Integrity |\n|---|---|\n${rows.join("\n")}`);
}
