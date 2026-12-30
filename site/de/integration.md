---
key: integration
order: 12
title: Einbindung
description: Adressen und Versionen, Content Security Policy, JPKCSS neben eigenem CSS, mit Pandoc und der Umstieg von simple.css.
---

JPKCSS ist eine einzige CSS-Datei. Hier steht, woher du sie lädst und wie sie sich mit dem CSS verträgt, das du schon hast. Für eine erste Seite genügt der [Einstieg]({{ "/de/start/" | url }}).

## Adressen

| Adresse | Was dort liegt | Gedacht für |
|---|---|---|
| `/{{ release.major }}/` | die neueste Version mit dieser Hauptnummer | die meisten Seiten |
| `/{{ release.version }}/` | genau diese Version, sie ändert sich nie | Seiten mit Integritäts-Hash |
| `/latest/` | die allerneueste Version, auch wenn sie etwas bricht | nur Demos |

Davor steht jeweils `{{ release.base }}`. Empfohlen ist diese Zeile:

```html
<link rel="stylesheet" href="{{ release.base }}/{{ release.major }}/jpkcss.min.css">
```

Korrekturen bekommst du damit von selbst. Öffentliche Tokens, Klassen und Layer werden nur in einer neuen Hauptversion umbenannt oder entfernt, und die hat eine eigene Adresse.

### Eine feste Version

Mit einem Integritäts-Hash weist der Browser die Datei ab, sobald auch nur ein Zeichen abweicht. Für diese Prüfung braucht er `crossorigin="anonymous"`.

```html
<link rel="stylesheet" href="{{ release.base }}/{{ release.version }}/jpkcss.min.css"
	integrity="{{ release.hashes["jpkcss.min.css"] }}"
	crossorigin="anonymous">
```

Setze keinen Hash bei `/{{ release.major }}/` oder `/latest/`: Er würde zur nächsten Version nicht mehr passen, und die Seite stünde ohne Gestaltung da. Die Hashes aller Dateien stehen in [`releases.json`](https://github.com/JPKCom/jpkcss/blob/main/releases.json). Ein Hash schützt die CSS-Datei, nicht die Schriften, die sie nachlädt.

### Ein anderer Server

jsDelivr liefert dieselben Dateien aus dem Repository:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/JPKCom/jpkcss@{{ release.version }}/dist/jpkcss.min.css">
```

### Datenschutz

Lädst du JPKCSS von GitHub Pages, nimmt der Browser bei jedem Besuch Kontakt zu GitHub auf und übermittelt dabei die IP-Adresse. Wenn du die Dateien [selbst hostest]({{ "/de/start/" | url }}), passiert das nicht.

## Content Security Policy

JPKCSS braucht eine Erlaubnis für sein Stylesheet und in der Brand-Variante auch für die Schriften. Skripte und Bilder lädt es nicht.

```html
<!DOCTYPE html>
<html lang="de">
<head>
	<meta charset="utf-8">
	<meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' {{ release.base }}/; font-src 'self' {{ release.base }}/">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Eine Seite mit Richtlinie</title>
	<link rel="stylesheet" href="{{ release.base }}/{{ release.major }}/jpkcss-brand.min.css">
</head>
<body>
	<main>
		<h1>Eine Seite mit Richtlinie</h1>
	</main>
</body>
</html>
```

Kannst du HTTP-Header setzen, dann schicke denselben Text als Header `Content-Security-Policy`. Hostest du JPKCSS selbst, reicht `default-src 'self'`.

## Neben deinem eigenen CSS

Alle Regeln von JPKCSS liegen in einem Cascade Layer namens `jpkcss`. Nur die `@font-face`-Regeln der Brand-Variante stehen außerhalb.

### Regeln ohne Layer gewinnen

Was du ohne Layer schreibst, ist stärker als die normalen Regeln von JPKCSS. In welcher Reihenfolge die Dateien laden und wie spezifisch die Selektoren sind, spielt dabei keine Rolle.

```css
h2 {
	border-block-end: 0;
}
```

Das gilt auch für CSS, an das du vielleicht gerade nicht denkst:

- Ein Reset wie `* { margin: 0; padding: 0 }` entfernt alle Abstände von JPKCSS und damit auch die Seitenspalte. Nimm ihn heraus oder lege ihn in einen Layer vor `jpkcss`.
- Legt dein CSS nur den Hintergrund oder nur die Textfarbe fest, kann der Text im dunklen Modus unlesbar werden. Nimm für beides die [Tokens]({{ "/de/theming/" | url }}) oder lege die Seite mit `<html data-theme="light">` auf einen Modus fest.
- Gibt dein CSS einem Bereich dunklen Grund und helle Schrift, behalten Überschriften und fetter Text darin ihre eigene Farbe. Setze an diesen Bereich `data-theme="dark"`, an einen hellen `data-theme="light"`. Dein Hintergrund bleibt.

Zwei Dinge folgen dieser Regel nicht. Codeblöcke änderst du über Tokens, siehe [Code]({{ "/de/code/" | url }}). Und `list-style` wirkt nur an Listen, die selbst eine Klasse haben, siehe [Listen und Tabellen]({{ "/de/lists-tables/" | url }}).

### Eigene Layer

Unter den Layern gewinnt der zuletzt genannte. Lege die Reihenfolge fest, bevor ein Stylesheet lädt:

```html
<style>
	@layer jpkcss, site;
</style>
<link rel="stylesheet" href="{{ release.base }}/{{ release.major }}/jpkcss.min.css">
<link rel="stylesheet" href="/css/site.css">
```

```css
@layer site {
	h2 {
		border-block-end: 0;
	}
}
```

Die Zeile mit `@layer` kannst du weglassen, wenn JPKCSS vor deinen eigenen Layern geladen wird. Eine Content Security Policy wie die oben blockiert das `<style>`-Element. Dann gehört die Zeile an den Anfang einer CSS-Datei, die als erste lädt.

### Nur in einem Bereich

Tokens werden vererbt. Setzt du sie an einem Element, gelten die meisten für alles, was darin steht:

```css
.release-notes {
	--jpk-space-3: .75rem;
}

@supports (color: light-dark(red, red)) {
	.release-notes {
		--jpk-link: light-dark(#0b5d3b, #7ee2b0);
	}
}

.release-notes h2 {
	border-block-end: 0;
}
```

Gib Farben immer als Paar für Hell und Dunkel an, sonst passt die Farbe in einem der beiden Modi nicht. Die Zeile mit `@supports` erklärt die Seite [Anpassen]({{ "/de/theming/" | url }}).

Fünf Tokens werden nur einmal ganz oben gelesen: `--jpk-body`, `--jpk-font-text`, `--jpk-text-base`, `--jpk-leading` und `--jpk-focus-color`. Für den Fließtext eines Bereichs setzt du `color`, `font-family`, `font-size` oder `line-height` direkt am Element. Für den Fokusring setzt du dort zusätzlich `--jpk-focus-color`.

Eine Fassung, die nur einen Teil der Seite gestaltet, gibt es nicht: JPKCSS gilt immer für das ganze Dokument.

## Mit einer KI arbeiten

Ein Sprachmodell kennt JPKCSS nicht und muss sich erst einlesen. Mit der Doku geht das, sie verteilt sich aber auf viele Seiten. Für Werkzeuge wie Claude Code gibt es deshalb [eine Textdatei mit allem, was sie brauchen]({{ "/llms.txt" | url }}), auf Englisch: Regeln, Grundgerüst, Muster, alle Klassen und alle Tokens. Die Namen darin werden bei jedem Bau mit dem Stylesheet verglichen.

Kopiere das in die `CLAUDE.md` oder `AGENTS.md` deines Projekts:

```text
## Styles: JPKCSS

This project uses JPKCSS, a classless CSS framework. Before you write or change HTML or CSS, read the
whole file, not a summary: curl -s {{ release.base }}/llms.txt
Use only the jpk- classes and --jpk- tokens listed there, and write CSS only for what JPKCSS does not cover.
```

Der Hinweis auf die Zusammenfassung ist wichtig: Manche Werkzeuge kürzen eine Webseite, bevor das Modell sie sieht, und dabei gehen Namen verloren.

## Pandoc

Ein Befehl macht aus einer Markdown-Datei eine fertige Seite:

```sh
pandoc -s -M lang=de -o notizen.html \
	--css {{ release.base }}/{{ release.major }}/jpkcss-brand.min.css \
	notizen.md
```

Mit `-s` schreibt Pandoc ein eigenes `<style>`-Element in die Seite. Dessen Syntaxfarben sind für weißen Grund gemacht und liegen in keinem Layer. Sie würden also gewinnen und wären auf den dunklen Codeblöcken schlecht zu lesen. Deshalb hat JPKCSS einen Layer für Pandoc, der diese Farben sowie Scrollen und Zeilenumbruch von Code mit `!important` setzt. Andere Farben bekommst du über die Tokens `--jpk-syntax-…`. Sie stehen unter [Anpassen]({{ "/de/theming/" | url }}).

### Eine eigene Vorlage

Das HTML kann CSS nicht reparieren. Pandocs eigene Vorlage hat kein `<main>`, und `lang` bleibt leer, wenn du es nicht angibst. Diese kurze Vorlage löst beides und kommt ohne `<style>`-Element aus:

```html
<!DOCTYPE html>
<html lang="$lang$">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>$pagetitle$</title>
$for(css)$
	<link rel="stylesheet" href="$css$">
$endfor$
</head>
<body>
<main>
<h1>$title$</h1>
$body$
</main>
</body>
</html>
```

Speichere sie als `seite.html`. Der Titel kommt aus den Metadaten deiner Datei, beginne deine eigenen Überschriften deshalb auf der zweiten Ebene. Nicht jeder Browser lässt die Tastatur ohne `tabindex="0"` an einen scrollenden Codeblock heran. Ergänze es nach dem Pandoc-Lauf in jedem `<pre>`:

```sh
pandoc --template seite.html -M lang=de --css /css/jpkcss.min.css notizen.md \
	| sed 's/<pre/<pre tabindex="0"/g' > notizen.html
```

Eine breite Tabelle braucht einen benannten Bereich um sich herum, damit die Tastatur auch sie erreicht. Den Bereich kannst du direkt in Markdown schreiben:

```html
::: {role="region" tabindex="0" aria-label="Preise"}

| Größe | Preis |
|-------|-------|
| Klein | 4,50  |
| Groß  | 6,00  |

:::
```

## Umstieg von simple.css

Tausche die Adresse im `<link>` aus. Bei den meisten Seiten war es das schon, denn beide gestalten schlichtes HTML. Übrig bleiben die wenigen Klassen und dein eigenes CSS.

| simple.css | JPKCSS |
|---|---|
| `class="notice"` | `class="jpk-notice"` |
| `class="button"` | `class="jpk-button"`, gefüllt mit `class="jpk-button jpk-primary"` |
| `class="current"` in der Navigation | `aria-current="page"` |

Die Variablen haben diese Gegenstücke:

| simple.css | JPKCSS |
|---|---|
| `--bg` | `--jpk-page` |
| `--accent-bg` | `--jpk-surface`, für Tabellenköpfe `--jpk-hover`, für Codeblöcke `--jpk-terminal` |
| `--text` | `--jpk-body`, für Überschriften `--jpk-fg` |
| `--text-light` | `--jpk-muted` |
| `--border` | `--jpk-line`, für Felder und Buttons `--jpk-line-strong` |
| `--accent` | `--jpk-link` für Links, `--jpk-value` für Absende-Buttons, `--jpk-accent` für aktuelle Seite, Kontrollkästchen und Zitate |
| `--accent-text` | `--jpk-ink` |
| `--code` | `--jpk-value` |
| `--marked` | `--jpk-mark` |
| `--sans-font` | `--jpk-font-text` |
| `--mono-font` | `--jpk-font-mono`, auch für Überschriften und Buttons |
| `--standard-border-radius` | `--jpk-radius-s` bis `--jpk-radius-xl` |

Für `--serif-font`, `--border-width`, `--accent-hover`, `--preformatted` und `--disabled` gibt es keines. Liest dein eigenes CSS noch die alten Namen, lege sie einmal fest:

```css
:root {
	--bg: var(--jpk-page);
	--text: var(--jpk-body);
	--border: var(--jpk-line);
	--accent: var(--jpk-link);
}
```

Manches sieht mit Absicht anders aus:

- Der Text ist etwas kleiner und die Spalte breiter. Beides änderst du mit `--jpk-text-base` und `--jpk-width`.
- Gefüllt sind nur Buttons mit `type="submit"`, alle anderen haben einen Rahmen.
- `<aside>` steht nicht neben dem Text. Für eine Seitenspalte gibt es eine [optionale Klasse]({{ "/de/classes/" | url }}).
- `<article>` hat keinen Rahmen, `<section>` keine Linien.
- Die Kopfzeile ist in beiden Modi dunkel und nicht zentriert.
- Bilder werden im dunklen Modus nicht abgedunkelt.
- Im Druck bleiben Navigation und Fußzeile stehen, und Linkadressen werden nicht ergänzt.
