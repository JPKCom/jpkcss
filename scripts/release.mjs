/* JPKCSS — writes the hashes of the current version into releases.json — © Jean Pierre Kolb — MIT License
 *
 * Run it after the version in package.json was raised and dist/ was built, before the tag is set.
 */

import { execFileSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { hashes } from "./lib/hashes.mjs";

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const { version } = JSON.parse(await readFile(at("package.json"), "utf8"));
const releases = JSON.parse(await readFile(at("releases.json"), "utf8"));
if (execFileSync("git", ["tag", "--list", `v${version}`], { cwd: at("."), encoding: "utf8" }).trim()) {
	throw new Error(`${version} is already released, raise the version in package.json first`);
}
releases.versions[version] = await hashes(at("dist"));
await writeFile(at("releases.json"), `${JSON.stringify(releases, null, "\t")}\n`);
console.log(`releases.json now holds the hashes of ${version}`);
