# Contributing to JPKCSS

© Jean Pierre Kolb — MIT License

Issues and pull requests are welcome on <https://github.com/JPKCom/jpkcss>. Security problems are reported
privately, see [SECURITY.md](SECURITY.md).

## Setup

Node.js 24 or newer. Put [Socket Firewall Free](https://github.com/SocketDev/sfw-free) (`sfw`) in front of every npm
command.

```sh
sfw npm ci                 # development tools, exactly as in the lockfile
sfw npm run build          # src/ → dist/, prints the sizes
sfw npm run docs           # site/ → _site/
sfw npm run docs:serve     # the docs with live reload, http://localhost:8080/jpkcss/
sfw npm test               # needs the built docs
sfw npm run test:browser   # needs the built docs and Playwright's headless Chromium
node tests/browser/run.mjs layout   # only the checks from files whose name contains "layout"
```

`sfw npm run browsers` downloads the headless Chromium that belongs to the installed `playwright-core`, if it is not
there yet.

## Layout of the repository

| Folder | Content |
|---|---|
| `src/` | the CSS, one file per topic. `jpkcss.css` puts them into layers, `jpkcss-brand.css` adds the fonts |
| `dist/` | the built files. They are committed, CI compares them with `src/` |
| `site/` | the docs: `en/`, `de/`, and shared examples in `_examples/` |
| `scripts/` | build, release and page assembly |
| `tests/` | tests without a browser, `browser/` for the rest, `fixtures/` with test pages |

## Rules for the CSS

- Every rule sits in its layer. `!important` is allowed only in `pandoc.css`, against the style that pandoc writes
  into its pages.
- Style elements, landmarks and ARIA attributes. A new class needs a case that HTML cannot express.
- Colours come only from tokens, and each is one `light-dark()` pair. Do not register them with `@property`, and do
  not write the fallback by hand, the build makes it.
- Never show a state by colour alone. Every ground needs a visible edge, because forced colours remove grounds.
- Names of tokens, classes and layers are public. Renaming or removing one needs a new major version. Names that
  start with `--_` are private.
- The core stays below 8 KB compressed.

A change to a colour needs `sfw npm test`, which checks the contrast of every pair. A change to anything else needs the
browser checks as well.

## Docs

Every page exists in English and German with the same headings and examples. A test compares them. Examples live once
in `site/_examples/`, with visible text as `[[English||Deutsch]]`. The pages work under a strict Content Security
Policy: no inline styles, no inline scripts, nothing from other servers.

## Supply chain

- Four development tools with exact versions, no runtime dependencies.
- `.npmrc` switches install scripts off and refuses versions that are younger than seven days.
- Add or update a package only with `sfw npm install --save-dev <package>@<version>`, then run `sfw npm audit` and
  `sfw npm audit signatures`. No `npx`, no global packages.
- GitHub Actions are pinned to a commit SHA with the version in a comment.

## Releasing

The first change to `dist/` after a release raises the version in `package.json` and `package-lock.json`: the hashes
of a released version stay as they are, and `release:hashes` refuses to replace them.

1. Raise `version` in `package.json` and `package-lock.json`, and move the changelog entries below a heading with
   version and date.
2. `sfw npm run build`, then `sfw npm run release:hashes`.
3. `sfw npm run docs`, `sfw npm test`, `sfw npm run test:browser`.
4. Commit, push to `main`, wait for CI.
5. Set the tag `v1.2.3` on that commit and push it. The workflow creates the release and publishes the version.

A published tag is never moved. A mistake is corrected with a new patch version.
