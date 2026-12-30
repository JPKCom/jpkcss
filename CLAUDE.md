# JPKCSS: Hinweise für Claude Code

Kleines CSS-Framework ohne Klassen. Aufbau, Regeln für das CSS, Doku und Release-Ablauf stehen in
[CONTRIBUTING.md](CONTRIBUTING.md) und gelten auch hier.

## Verbindlich

- **npm nur über `sfw`**, auch `sfw npm run …`. Kein `npx`, kein `npm -g`, kein `sudo`. Standard ist `sfw npm ci`.
- **Keine Browser herunterladen** (`npm run browsers` ist für CI). Browsertests nutzen den vorhandenen Headless-Chromium.
- **Niemals** `Co-Authored-By`-Trailer oder Claude/Anthropic-Attribution in Commits oder Pull Requests.
- Commit, Push, Tag und Release nur nach ausdrücklicher Freigabe. Veröffentlichte Tags nie verschieben.
- `dist/` nie von Hand ändern, sondern `src/` ändern und bauen.
- Öffentliche Namen (`--jpk-…`, `.jpk-…`, `jpkcss.…`) nur mit neuer Hauptversion umbenennen oder entfernen.

## Vor „fertig“

`sfw npm run build`, `sfw npm run docs`, `sfw npm test`, `sfw npm run test:browser`. Bei Änderungen am Aussehen
Screenshots in Hell und Dunkel ansehen und `sfw npm run screenshots` ausführen.

## Stolperfallen

- Bei `!important` gewinnt der **frühere** Layer. Druckregeln für Code stehen deshalb in `pandoc.css`, nicht in `modes.css`.
- Kein `container-type` auf `html` oder `body`, kein `@property` für Farben, kein `overflow: hidden` um fokussierbare Kinder.
- lightningcss darf `light-dark()` nicht umschreiben (`exclude: Features.LightDark`), sonst werden Codeblöcke auf hellen Seiten hell.
- `forced-colors` in Playwright nur mit Element-Screenshots oder berechneten Stilen prüfen, Ganzseitenbilder verlieren die Emulation.
- Doku-Seiten immer in beiden Sprachen ändern, Deutsch mit „du“.
