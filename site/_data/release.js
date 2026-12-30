/* Newest released version, for the links with an integrity hash. A version that has hashes but no tag
   yet is only used when there is no other. */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const { base, versions } = JSON.parse(readFileSync(new URL("../../releases.json", import.meta.url), "utf8"));
const tags = execFileSync("git", ["tag", "--list", "v*"], { cwd: new URL("../..", import.meta.url), encoding: "utf8" }).split("\n");
const names = Object.keys(versions);
const version = names.filter((name) => tags.includes(`v${name}`)).at(-1) ?? names.at(-1);

export default { base, version, major: `v${version.split(".")[0]}`, hashes: versions[version] };
