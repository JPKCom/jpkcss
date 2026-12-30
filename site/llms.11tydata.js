/* Data for llms.txt, taken from the stylesheet so that it cannot go out of date. */
import { readFileSync } from "node:fs";
import { readPairs, readTokens } from "../scripts/lib/tokens.mjs";
import classTexts from "./_data/classes.js";
import groups from "./_data/tokens.js";

const css = readFileSync(new URL("../src/tokens.css", import.meta.url), "utf8");
const pairs = readPairs(css);
const values = readTokens(css);
const plain = (html) => html.replace(/<\/?code>/g, "`");

export default {
	site: "https://jpkcom.github.io/jpkcss",
	pair: { link: pairs.link.join(", ") },
	classTexts,
	classNames: Object.keys(classTexts),
	tokenGroups: Object.values(groups).map((group) => ({
		title: group.title.en,
		tokens: Object.entries(group.tokens).map(([name, purpose]) => ({
			name,
			purpose: plain(purpose.en),
			value: `\`${pairs[name] ? pairs[name].join(" / ") : values[name].replace(/\s+/g, " ")}\``,
		})),
	})),
};
