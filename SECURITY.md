# Security policy

© Jean Pierre Kolb — MIT License

## Reporting a vulnerability

Please **do not open a public issue** for a security problem. Report it through GitHub's private vulnerability
reporting: <https://github.com/JPKCom/jpkcss/security/advisories/new>. If that is not possible for you, use the
contact details on <https://www.jpkc.com/> and ask for a private channel first.

The aim is a first answer within a week. Fixes are released as a new version and noted in
[CHANGELOG.md](CHANGELOG.md).

Only the newest release receives fixes.

## What is protected, and how

JPKCSS is a stylesheet. It contains no JavaScript and loads nothing from other servers. What matters is that you get
the file that was released:

- Exact versions such as `/1.0.0/` never change. Their SHA-384 hashes are in [releases.json](releases.json) and in the
  release notes, for use in the `integrity` attribute. Every deployment compares the published versions with them and
  stops when one differs.
- `/v1/` and `/latest/` move with new releases and can therefore not have an integrity hash. If you need certainty,
  use an exact version or host the file yourself.
- The build uses packages with exact versions from the lockfile, without install scripts, and GitHub Actions pinned to
  a commit SHA.
