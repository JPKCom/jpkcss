/* JPKCSS — puts the docs and every released version into one folder for GitHub Pages — © Jean Pierre Kolb — MIT License
 *
 * node scripts/assemble-pages.mjs <folder> [<file with the released tags, one per line>]
 *
 * /1.0.0/    dist/ exactly as tagged, compared with the hashes in releases.json
 * /v1/       the newest 1.x
 * /latest/   the newest version
 *
 * A version that differs from its published hashes stops everything before the deployment.
 */

import { execFile } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { hashes } from "./lib/hashes.mjs";

const run = promisify(execFile);
const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const byVersion = (a, b) => a.split(".").map(Number).reduce((order, part, i) => order || part - b.split(".")[i], 0);

/** Writes dist/ of a git tag into a folder. */
export const readTagFrom = (repository) => async (version, target) => {
	const work = await mkdtemp(join(tmpdir(), "jpkcss-"));
	try {
		const archive = join(work, "dist.tar");
		await run("git", ["-C", repository, "archive", "--format=tar", `--output=${archive}`, `refs/tags/v${version}`, "dist"]);
		await run("tar", ["-xf", archive, "-C", work]);
		await cp(join(work, "dist"), target, { recursive: true });
	} finally {
		await rm(work, { recursive: true, force: true });
	}
};

/** All version numbers with a tag v1.2.3, oldest first. */
export async function taggedVersions(repository) {
	const { stdout } = await run("git", ["-C", repository, "tag", "--list", "v*"]);
	return stdout.split("\n").map((tag) => tag.match(/^v(\d+\.\d+\.\d+)$/)?.[1]).filter(Boolean).sort(byVersion);
}

export async function assemble({ siteDir, outDir, versions, releases, readTag }) {
	await rm(outDir, { recursive: true, force: true });
	await cp(siteDir, outDir, { recursive: true });
	for (const version of [...versions].sort(byVersion)) {
		const expected = releases.versions[version];
		if (!expected) throw new Error(`releases.json has no hashes for ${version}`);
		const target = join(outDir, version);
		await mkdir(target, { recursive: true });
		await readTag(version, target);
		const found = await hashes(target);
		const changed = [...new Set([...Object.keys(expected), ...Object.keys(found)])].filter((path) => expected[path] !== found[path]);
		if (changed.length) throw new Error(`${version} is not what was released: ${changed.join(", ")}`);
		for (const alias of [`v${version.split(".")[0]}`, "latest"]) {
			await rm(join(outDir, alias), { recursive: true, force: true });
			await cp(target, join(outDir, alias), { recursive: true });
		}
	}
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const [, , outDir, releasedFile] = process.argv;
	if (!outDir) throw new Error("usage: node scripts/assemble-pages.mjs <folder>");
	const released = releasedFile ? (await readFile(releasedFile, "utf8")).split("\n") : null;
	const versions = (await taggedVersions(ROOT)).filter((version) => !released || released.includes(`v${version}`));
	await assemble({
		siteDir: join(ROOT, "_site"),
		outDir: resolve(outDir),
		versions,
		releases: JSON.parse(await readFile(join(ROOT, "releases.json"), "utf8")),
		readTag: readTagFrom(ROOT),
	});
	console.log(versions.length ? `docs and ${versions.join(", ")}` : "docs only, no released version yet");
}
