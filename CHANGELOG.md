# Changelog

© Jean Pierre Kolb — MIT License

All notable changes to JPKCSS are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). The names of tokens (`--jpk-…`),
classes (`.jpk-…`) and layers (`jpkcss.…`) are the public interface: renaming or removing one needs a new
major version.

## [Unreleased]

## [1.0.2] — 2026-12-30

### Fixed

- In a search form with the label around the field, the button hung lower than the field.
- `<section>` and `<article>` have the same space above them after every element. After a form there was none, after
  a paragraph or a table only half of it.

### Added

- Docs: `llms.txt`, one file with the rules, classes and tokens for AI coding agents.

## [1.0.1] — 2026-12-30

### Changed

- In tables without set column widths, code that is the only element in its cell no longer breaks in the middle of a
  word.

## [1.0.0] — 2026-12-30

First version.

### Added

- Classless styles for text, lists, tables, code, media, forms, details, dialogs, popovers and page layout.
- Light and dark mode with `light-dark()`, `data-theme` for the page or one area, and a light fallback for
  browsers without `light-dark()`.
- Two variants: `jpkcss.css` with system fonts and `jpkcss-brand.css` with Martian Mono and Instrument Sans.
- Optional classes: `.jpk-notice`, `.jpk-button`, `.jpk-cards`, `.jpk-terminal`, `.jpk-sidebar` and the roles
  `.jpk-primary`, `.jpk-info`, `.jpk-success`, `.jpk-warn`, `.jpk-danger`.
- Readable syntax colours on pages written by `pandoc -s`.
- Rules for forced colours, more contrast, reduced motion and print.
- Docs in English and German.
