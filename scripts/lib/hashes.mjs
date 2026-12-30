/* JPKCSS — SHA-384 hashes of a built version — © Jean Pierre Kolb — MIT License */

import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

/** { "path/in/dir": "sha384-…" } for every file below a directory, sorted by path. */
export async function hashes(dir) {
	const entries = (await readdir(dir, { recursive: true, withFileTypes: true })).filter((entry) => entry.isFile());
	const paths = entries.map((entry) => relative(dir, join(entry.parentPath, entry.name)).split(sep).join("/")).sort();
	const result = {};
	for (const path of paths) result[path] = `sha384-${createHash("sha384").update(await readFile(join(dir, path))).digest("base64")}`;
	return result;
}
