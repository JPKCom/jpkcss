/* JPKCSS — removes a build folder of this project — © Jean Pierre Kolb — MIT License */

import { rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const name = process.argv[2];
if (!["_site"].includes(name)) throw new Error(`not a build folder: ${name}`);
await rm(fileURLToPath(new URL(`../${name}`, import.meta.url)), { recursive: true, force: true });
