/* JPKCSS — small syntax highlighter for the docs — © Jean Pierre Kolb — MIT License
 *
 * Writes the class names pandoc uses, so the docs show what JPKCSS does with them.
 */

export const escapeHtml = (text) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const span = (name, text) => (text ? `<span class="${name}">${escapeHtml(text)}</span>` : "");

/** Splits text along one global pattern: matches go to `paint`, everything else is escaped. */
function split(text, pattern, paint) {
	let result = "";
	let end = 0;
	for (const match of text.matchAll(pattern)) {
		result += escapeHtml(text.slice(end, match.index)) + paint(match);
		end = match.index + match[0].length;
	}
	return result + escapeHtml(text.slice(end));
}

const attributes = (text) =>
	split(text, /([\w:@-]+)(=)?("[^"]*")?/g, ([, name, equals = "", value]) => span("at", name) + equals + span("st", value));

const LANGUAGES = {
	html: (text) =>
		split(text, /(<!--[\s\S]*?-->)|(<!doctype[^>]*>)|(<\/?)([\w-]+)((?:"[^"]*"|[^>"])*)(>)/gi, ([, comment, doctype, open, tag, rest, close]) =>
			comment ? span("co", comment) : doctype ? span("co", doctype) : escapeHtml(open) + span("kw", tag) + attributes(rest) + escapeHtml(close)),
	css: (text) =>
		split(text, /(\/\*[\s\S]*?\*\/)|("[^"]*")|(@[\w-]+)|(--[\w-]+|[\w-]+)(?=\s*:\s)|(#[\da-f]{3,8}\b|(?<![\w-])\d*\.?\d+(?:%|[a-z]+)?\b)/gi, ([, comment, string, rule, property, number]) =>
			span("co", comment) + span("st", string) + span("kw", rule) + span("at", property) + span("dv", number)),
	js: (text) =>
		split(text, /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("[^"]*"|`[^`]*`)|\b(const|let|if|else|for|of|return|function|import|from|new)\b/g, ([, comment, string, word]) =>
			span("co", comment) + span("st", string) + span("kw", word)),
	sh: (text) => split(text, /(^#[^\n]*)|("[^"]*"|'[^']*')/gm, ([, comment, string]) => span("co", comment) + span("st", string)),
};

export const highlight = (text, language) => (LANGUAGES[language] ?? escapeHtml)(text);
