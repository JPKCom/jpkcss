---
key: browsers
order: 13
title: Browser und Versionen
description: Welche Browser das volle Design zeigen, was ältere stattdessen zeigen und was eine neue Version von JPKCSS ändern darf.
---

Aktuelle Versionen der großen Browser kennen alles, was das volle Design braucht. Ältere bekommen eine einfachere Seite, die lesbar bleibt.

## Welcher Browser zeigt was

| Browser | Volles Design | Heller Rückfall | Schlichtes HTML |
|---|---|---|---|
| Chrome, Edge | ab 123 | 99 bis 122 | bis 98 |
| Firefox | ab 120 | 97 bis 119 | bis 96 |
| Safari auf macOS und iOS | ab 17.5 | 15.4 bis 17.4 | bis 15.3 |

Die Zahlen ergeben sich aus zwei CSS-Funktionen, Cascade Layers und `light-dark()`, und stammen aus den [Kompatibilitätsdaten von MDN](https://github.com/mdn/browser-compat-data). Getestet ist bisher nur Chromium, siehe [Barrierefreiheit]({{ "/de/accessibility/" | url }}).

### Der helle Rückfall

Browser ohne `light-dark()` bekommen immer die helle Palette, auch wenn das System dunkel eingestellt ist. Codeblöcke, Seitenkopf und Terminal-Fenster bleiben dunkel, und `data-theme="dark"` wirkt weiterhin. Die kräftigeren Farben für `prefers-contrast: more` fehlen. Wenn du Farben änderst, [setze sie in `@supports`]({{ "/de/theming/" | url }}).

### Schlichtes HTML

Browser ohne Cascade Layers überspringen jede Regel. Die Seite sieht dann aus wie ohne Stylesheet, mit allen Inhalten.

## Kleinere Unterschiede

Einige Feinheiten brauchen einen neueren Browser. Die Seite funktioniert auch ohne sie.

| Feinheit | Chrome, Edge | Firefox | Safari | Ohne sie |
|---|---|---|---|---|
| Tabellen füllen die Spalte (Container-Einheiten) | 105 | 110 | 16 | Sie sind nur so breit wie ihr Inhalt. |
| Getönte Hinweisboxen und Hover auf gefüllten Buttons (`color-mix()`) | 111 | 113 | 16.2 | Die Box hat einen schlichten Grund, der Button behält seine Farbe. |
| Verborgener Sprunglink, fette Labels über ihrem Feld (`:has()`) | 105 | 121 | 15.4 | Der Sprunglink ist immer sichtbar, ein Label kann neben seinem Feld stehen. |
| Roter Rand nach einer falschen Eingabe (`:user-invalid`) | 119 | 88 | 16.5 | Den roten Rand gibt es nur mit `aria-invalid="true"`. |
| `popover` | 114 | 125 | 17 | Der Inhalt ist immer sichtbar. |
| Nur ein offenes `<details>` je `name` | 120 | 130 | 17.2 | Mehrere können gleichzeitig offen sein. |
| Stummes Listenzeichen (`content` an `::marker`) | 99 | 128 | 27.3 | Screenreader lesen das `❯` womöglich vor. |
| Schmale Scrollbalken (`scrollbar-width`) | 121 | 64 | 18.2 | Scrollbalken sehen aus wie gewohnt. |
| Ausgewogene Zeilen in Überschriften (`text-wrap: balance`) | 114 | 121 | 17.5 | Zeilen brechen um wie gewohnt. |
| Keine kurzen letzten Zeilen (`text-wrap: pretty`) | 117 | noch nicht | 26 | Zeilen brechen um wie gewohnt. |

## Versionen

JPKCSS folgt dem [Semantic Versioning](https://semver.org/lang/de/). Diese Namen sind öffentlich:

- Tokens, `--jpk-…`
- Klassen, `jpk-…`
- Layer, `jpkcss.…`

Wird einer davon umbenannt oder entfernt, braucht das eine neue Hauptversion. Namen, die mit `--_` beginnen, sind intern und können sich jederzeit ändern. Die Werte hinter den Namen, etwa ein Farbton oder ein Abstand, gehören nicht zu dieser Zusage.

### Welche Adresse du nimmst

| Adresse | Was du bekommst |
|---|---|
| `{{ release.base }}/{{ release.major }}/` | die neueste Version mit dieser Hauptnummer, die übliche Wahl |
| `{{ release.base }}/{{ release.version }}/` | genau diese Version, sie ändert sich nie |
| `{{ release.base }}/latest/` | die neueste Version, auch über Hauptversionen hinweg, nur für Demos |

Weil sich eine genaue Version nie ändert, kannst du sie mit einem Hash absichern. Der Browser lehnt eine abweichende Datei dann ab:

```html
<link rel="stylesheet"
	href="{{ release.base }}/{{ release.version }}/jpkcss.min.css"
	integrity="{{ release.hashes["jpkcss.min.css"] }}"
	crossorigin="anonymous">
```

Verwende `integrity` nicht mit `/{{ release.major }}/` oder `/latest/`. Die nächste Version würde nicht mehr passen, und die Seite verlöre ihre Gestaltung.

Die Hashes aller Dateien stehen in der [releases.json](https://github.com/JPKCom/jpkcss/blob/main/releases.json), die Änderungen jeder Version im [Changelog](https://github.com/JPKCom/jpkcss/blob/main/CHANGELOG.md).
