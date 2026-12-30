# JPKCSS

[English](README.md) | **Deutsch**

**Ein kleines CSS-Framework ohne Klassen: semantisches HTML hinein, eine fertige, barrierefreie Seite heraus.**

**[Doku und Demo](https://jpkcom.github.io/jpkcss/de/)** ·
**[Einstieg](https://jpkcom.github.io/jpkcss/de/start/)** ·
**[Alle Elemente](https://jpkcom.github.io/jpkcss/de/elements/)**

Du schreibst schlichtes HTML mit Tags und Landmarken. JPKCSS gestaltet Schrift, Tabellen, Formulare, Code und
Seitenaufbau, in einem hellen und einem dunklen Modus. Du musst keine Klassen lernen und nichts bauen, und
JavaScript braucht es auch nicht.

![Die JPKCSS-Doku im hellen Modus: dunkle Kopfzeile, Code im Terminal-Look, Karten und eine Seitenliste](docs/screenshots/de/home-light.png)

## Schnellstart

```html
<!DOCTYPE html>
<html lang="de">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>Mein Projekt</title>
	<link rel="stylesheet" href="https://jpkcom.github.io/jpkcss/v1/jpkcss-brand.min.css">
</head>
<body>
	<header><h1>Mein Projekt</h1></header>
	<main><p>Hallo.</p></main>
	<footer><p>Von mir gemacht.</p></footer>
</body>
</html>
```

| Datei | Schriften |
|---|---|
| `jpkcss.min.css` | die Schriften des Systems |
| `jpkcss-brand.min.css` | Martian Mono und Instrument Sans, neben dem CSS gehostet |

| Adresse | Bedeutung |
|---|---|
| `https://jpkcom.github.io/jpkcss/v1/` | die neueste 1.x, empfohlen |
| `https://jpkcom.github.io/jpkcss/1.0.0/` | genau diese Version, ändert sich nie, mit Integritäts-Hash |
| `https://jpkcom.github.io/jpkcss/latest/` | die neueste Version, nur für Demos |

Zum Selbsthosten kopierst du die Dateien aus [`dist/`](dist/). Die Brand-Variante braucht den Ordner `fonts/` neben sich.

## Funktionen

- **Ohne Klassen.** Tags, Landmarken und ARIA-Attribute genügen. Wenige optionale Klassen gibt es für Hinweise,
  Buttons, Karten, ein Terminal-Fenster und eine Seitenspalte.
- **Hell und dunkel.** Folgt dem System. `data-theme="light"` oder `data-theme="dark"` legt den Modus für die Seite
  oder für einen Bereich fest.
- **Dein CSS gewinnt.** Jede Regel liegt in einem Cascade Layer. Eine Regel, die du ohne Layer schreibst, ist stärker.
  Einzige Ausnahme sind Codeblöcke, die änderst du über Tokens.
- **Design-Tokens.** Farben, Schrift, Abstände und Formen sind Custom Properties mit öffentlichen Namen, `--jpk-…`.
- **Barrierefrei.** Geprüfte Kontraste, sichtbarer Fokusring, große Zielflächen, echte Listenzeichen, erzwungene
  Farben, mehr Kontrast, reduzierte Bewegung, kein seitliches Scrollen bei 320 Pixeln.
- **Gemacht für Dokus.** Breite Tabellen und langer Code scrollen in ihrem eigenen Kasten. Seiten aus `pandoc -s`
  bekommen ohne Änderung lesbare Syntaxfarben.
- **Klein.** Das Stylesheet ist komprimiert rund 6 KB groß.

## Für KI-Werkzeuge

[`llms.txt`](https://jpkcom.github.io/jpkcss/llms.txt) enthält Regeln, Muster, Klassen und Tokens in einer Datei, auf
Englisch. Einen Absatz für deine `CLAUDE.md` oder `AGENTS.md` findest du in der
[Doku](https://jpkcom.github.io/jpkcss/de/integration/#mit-einer-ki-arbeiten).

## Screenshots

| Dunkler Modus | Formulare |
|---|---|
| ![Dieselbe Seite im dunklen Modus](docs/screenshots/de/home-dark.png) | ![Formular mit Textfeldern, einer Fehlermeldung, einem Kontrollkästchen, Optionsfeldern und einem Regler](docs/screenshots/de/forms.png) |

| Terminal-Fenster | Schmaler Bildschirm |
|---|---|
| ![Ein Terminal-Fenster im dunklen Modus und das HTML dazu](docs/screenshots/de/code.png) | ![Die Startseite auf dem Smartphone, alles in einer Spalte](docs/screenshots/de/mobile.png) |

## Browser

Die volle Gestaltung braucht Chrome oder Edge 123, Firefox 120 oder Safari 17.5. Browser, die Cascade Layers kennen,
aber `light-dark()` nicht, bekommen die helle Palette mit dunklen Codeblöcken. Ältere zeigen das schlichte HTML.

Die automatischen Tests laufen in Chromium. Firefox, Safari, Screenreader und echte Windows-Kontrastdesigns sind noch
nicht getestet. [Rückmeldungen sind willkommen](https://github.com/JPKCom/jpkcss/issues).

## Entwicklung

Node.js 24 oder neuer. Setze [Socket Firewall Free](https://github.com/SocketDev/sfw-free) (`sfw`) vor jeden
npm-Befehl.

```sh
sfw npm ci                 # Entwicklungswerkzeuge, genau nach der Lockdatei
sfw npm run build          # src/ → dist/
sfw npm run docs           # site/ → _site/
sfw npm test               # Kontraste, Layer, Doku, Releases
sfw npm run test:browser   # Layout, Zustände, axe-core in Chromium ohne Fenster
```

Mehr dazu in [CONTRIBUTING.md](CONTRIBUTING.md) (Englisch).

## Danksagung und Lizenz

- **Lizenz:** [MIT](LICENSE) © 2026 Jean Pierre Kolb. Sie gilt nicht für die Ordner `fonts/`: Die Schriften stehen
  unter der [SIL Open Font License 1.1](CREDITS.md#fonts-not-mit).
- **Inspiration:** [simple.css](https://simplecss.org/) von Kev Quirk. JPKCSS enthält keinen Code daraus.
- **Autor:** Jean Pierre Kolb, JPKCom · <https://www.jpkc.com/> · GitHub [@JPKCom](https://github.com/JPKCom)
