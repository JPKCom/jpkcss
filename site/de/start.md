---
key: start
order: 1
title: Einstieg
description: Eine vollständige kleine Seite zum Kopieren, die Aufgabe ihrer Teile, die Wahl der Variante und was du zum Selbsthosten brauchst.
---

Kopiere die Seite unten in eine Datei namens `index.html`, öffne sie im Browser und setze deine eigenen Texte ein. Installieren musst du nichts.

## Eine vollständige Seite

```html
<!DOCTYPE html>
<html lang="de">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Gartentagebuch</title>
	<link rel="stylesheet" href="{{ release.base }}/{{ release.major }}/jpkcss-brand.min.css">
</head>
<body>
	<a href="#content">Zum Inhalt springen</a>
	<header>
		<nav aria-label="Hauptnavigation">
			<ul>
				<li><a href="/" aria-current="page">Tagebuch</a></li>
				<li><a href="/pflanzen/">Pflanzen</a></li>
				<li><a href="/kontakt/">Kontakt</a></li>
			</ul>
		</nav>
	</header>
	<main id="content" tabindex="-1">
		<h1>Gartentagebuch</h1>
		<p>Was wächst, was nicht wächst und was die Schnecken davon halten.</p>
		<h2>Erste Maiwoche</h2>
		<p>Die Bohnen sind in der Erde. Die Tomaten bleiben drinnen, bis die Nächte wärmer sind.</p>
	</main>
	<footer>
		<p>Geschrieben von Ada Beispiel</p>
	</footer>
</body>
</html>
```

## Was die Teile tun

- `<!DOCTYPE html>` sorgt dafür, dass der Browser sich an die aktuellen Standards hält.
- `lang` nennt die Sprache der Seite. Danach richten sich die Aussprache von Screenreadern und die Silbentrennung im Browser.
- Mit der `viewport`-Zeile nutzen Smartphones ihre echte Breite, statt die Seite zu verkleinern.
- `<title>` steht im Tab und in den Lesezeichen. Gib jeder Seite einen eigenen.
- `<link rel="stylesheet">` lädt JPKCSS.
- Mit dem ersten Link im `<body>` überspringt man per Tastatur die Navigation. Er bleibt unsichtbar, bis er den Fokus hat. Sein `href` ist die `id` von `<main>`, und mit `tabindex="-1"` kann `<main>` den Fokus annehmen.
- `<header>` wird zur dunklen Leiste am oberen Rand. In `<nav>` stehen die Links als Liste, und `aria-current="page"` markiert die Seite, auf der man gerade ist.
- `<main>` enthält den Inhalt. Es kommt pro Seite einmal vor.
- `<footer>` schließt die Seite ab.

Mehr davon, zum Beispiel eine zweite Spalte, zeigt der [Seitenaufbau]({{ "/de/layout/" | url }}).

## Die Variante wählen

`jpkcss-brand.min.css` bringt zwei eigene Schriften mit, Martian Mono und Instrument Sans. Eine deutsche Seite lädt dafür meist rund 96 KB an Schriften. `jpkcss.min.css` nimmt die Schriften des jeweiligen Systems und lädt sonst nichts.

Bis auf die Schriften ist alles gleich. Binde nur eine der beiden Dateien ein, nie beide. Willst du später wechseln, ändere den Dateinamen.

## Selbst hosten

Du brauchst die Dateien aus dem [Ordner `dist/` des Repositorys](https://github.com/JPKCom/jpkcss/tree/v{{ release.version }}/dist):

- Für die Systemschriften genügt `jpkcss.min.css`.
- Für die Brand-Variante nimmst du `jpkcss-brand.min.css` und den Ordner `fonts/`. Er muss neben der CSS-Datei liegen, denn dort sucht das CSS die Schriften. Lass die Lizenztexte darin.

Dann bindest du deine eigene Kopie ein:

```html
<link rel="stylesheet" href="/css/jpkcss-brand.min.css">
```

Die Dateien ohne `.min` enthalten dieselben Regeln in gut lesbarer Form. Feste Versionen, Integritäts-Hashes und weitere Adressen findest du unter [Einbindung]({{ "/de/integration/" | url }}).

## Wie es weitergeht

- [Typografie]({{ "/de/typography/" | url }}), [Listen und Tabellen]({{ "/de/lists-tables/" | url }}) und [Formulare]({{ "/de/forms/" | url }}) zeigen die Elemente, die du zuerst brauchst.
- [Alle Elemente]({{ "/de/elements/" | url }}) stehen auch zusammen auf einer Seite.
- Unter [Anpassen]({{ "/de/theming/" | url }}) änderst du Farben, Schriften und Breiten.
- Die Seite zur [Barrierefreiheit]({{ "/de/accessibility/" | url }}) sagt, was das CSS übernimmt und was bei dir bleibt.
