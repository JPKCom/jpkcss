/* JPKCSS — versions on GitHub Pages, workflows, release data — © Jean Pierre Kolb — MIT License */

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { assemble, readTagFrom, taggedVersions } from "../scripts/assemble-pages.mjs";
import { changelogSection, releaseProblems } from "../scripts/check-release.mjs";
import { hashes } from "../scripts/lib/hashes.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

test("versions: exact ones stay as tagged, v1 and latest follow, a changed one stops the build", async (t) => {
	const work = await mkdtemp(join(tmpdir(), "jpkcss-test-"));
	t.after(() => rm(work, { recursive: true, force: true }));
	const repository = join(work, "repository");
	const siteDir = join(work, "site");
	const outDir = join(work, "out");
	const git = (...args) => execFileSync("git", ["-C", repository, "-c", "user.name=Test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false", "-c", "tag.gpgsign=false", ...args], { stdio: "pipe" });
	await mkdir(join(repository, "dist/fonts"), { recursive: true });
	await mkdir(siteDir);
	await writeFile(join(siteDir, "index.html"), "docs");
	execFileSync("git", ["init", "--quiet", repository]);
	const releases = { versions: {} };
	const release = async (version) => {
		await writeFile(join(repository, "dist/jpkcss.css"), `/* ${version} */`);
		await writeFile(join(repository, "dist/fonts/x.woff2"), Buffer.from([0, 255, 13, 10]));
		git("add", ".");
		git("commit", "--quiet", "-m", version);
		git("tag", `v${version}`);
		releases.versions[version] = await hashes(join(repository, "dist"));
	};
	for (const version of ["1.2.0", "1.10.0", "2.0.0"]) await release(version);
	git("tag", "v3-test");

	const versions = await taggedVersions(repository);
	assert.deepEqual(versions, ["1.2.0", "1.10.0", "2.0.0"]);
	const options = { siteDir, outDir, versions, releases, readTag: readTagFrom(repository) };
	await assemble(options);
	const css = (folder) => readFile(join(outDir, folder, "jpkcss.css"), "utf8");
	assert.equal(await readFile(join(outDir, "index.html"), "utf8"), "docs");
	for (const [folder, version] of [["1.2.0", "1.2.0"], ["1.10.0", "1.10.0"], ["v1", "1.10.0"], ["v2", "2.0.0"], ["latest", "2.0.0"]]) assert.equal(await css(folder), `/* ${version} */`, folder);
	assert.deepEqual(await readFile(join(outDir, "1.2.0/fonts/x.woff2")), Buffer.from([0, 255, 13, 10]));

	await writeFile(join(repository, "dist/jpkcss.css"), "/* changed */");
	git("commit", "--quiet", "-am", "changed");
	git("tag", "--force", "v1.2.0");
	await assert.rejects(assemble(options), /1\.2\.0 is not what was released: jpkcss\.css/);
	delete releases.versions["2.0.0"];
	await assert.rejects(assemble({ ...options, versions: ["2.0.0"] }), /no hashes for 2\.0\.0/);
});

test("version, banner, changelog and hashes agree", async () => {
	const { version } = JSON.parse(await readFile(join(ROOT, "package.json"), "utf8"));
	assert.deepEqual(await releaseProblems(`v${version}`), []);
	assert.equal((await releaseProblems("v0.0.1")).length, 1);
});

test("changelog section", () => {
	const text = "# Changelog\n\n## [Unreleased]\n\n## [1.1.0] — 2027-01-01\n\n### Added\n\n- One\n\n## [1.0.0] — 2026-12-30\n\nFirst\n";
	assert.equal(changelogSection(text, "1.1.0"), "### Added\n\n- One");
	assert.equal(changelogSection(text, "1.0.0"), "First");
	assert.equal(changelogSection(text, "9.0.0"), null);
});

const WRITE = { "pages.yml": ["pages", "id-token"], "release.yml": ["contents", "actions"] };

/** The text of every run: step, with all lines of a block. */
function runBlocks(text) {
	const blocks = [];
	let indent = -1;
	for (const line of text.split("\n")) {
		const start = line.match(/^(\s*(?:- )?)run:/);
		if (start) {
			indent = start[1].length;
			blocks.push(line);
		} else if (indent >= 0 && (!line.trim() || line.search(/\S/) > indent)) blocks[blocks.length - 1] += `\n${line}`;
		else indent = -1;
	}
	return blocks;
}

test("script injection is found in every form of a run step", () => {
	const blocks = runBlocks("steps:\n  - run: echo ${{ a }}\n  - name: x\n    run: |\n      echo 1\n      echo ${{ b }}\n    env:\n      C: ${{ c }}\n");
	assert.equal(blocks.length, 2);
	assert.ok(blocks[0].includes("${{ a }}") && blocks[1].includes("${{ b }}") && !blocks[1].includes("${{ c }}"));
});

test("workflows: actions by commit SHA with their version, no write access by default", async () => {
	const dir = join(ROOT, ".github/workflows");
	for (const name of await readdir(dir)) {
		const text = await readFile(join(dir, name), "utf8");
		for (const [line] of text.matchAll(/^.*uses:.*$/gm)) assert.match(line, /uses: [\w/-]+@[\da-f]{40} # v\d+\.\d+\.\d+$/, `${name}: ${line.trim()}`);
		assert.match(text, /^permissions:\n  contents: read$/m, name);
		assert.doesNotMatch(text, /pull_request_target|npx |npm install/, name);
		// Text of the event must reach the shell through a variable, never by substitution.
		for (const run of runBlocks(text)) assert.doesNotMatch(run, /\$\{\{/, `${name}: ${run.trim()}`);
		assert.deepEqual([...text.matchAll(/^\s+([\w-]+): write\b/gm)].map((m) => m[1]), WRITE[name] ?? [], `${name}: write permissions`);
		assert.doesNotMatch(text, /write-all/, name);
	}
});
