---
key: code
order: 4
title: Code
description: Code im Satz, Tasten, Programmausgaben, Codeblöcke, Verzeichnisbäume und Syntaxfarben.
---

Code steht in der Festbreitenschrift. Im Satz bekommt er ein kleines Kästchen, als Block einen eigenen dunklen Grund.

## Im Satz

{% example "code-inline" %}

Nimm `<code>` für Code, `<kbd>` für eine Taste und `<samp>` für das, was ein Programm ausgibt. Jede Taste bekommt ihr eigenes `<kbd>`.

## Codeblöcke

{% example "code-block" %}

Codeblöcke sind auch im hellen Modus dunkel. Lange Zeilen brechen nicht um, der Block scrollt seitlich. Sollen sie lieber umbrechen, setze `--jpk-code-wrap: pre-wrap`. Eine eigene Regel mit `white-space` wirkt dort nicht.

Schreibe immer `tabindex="0"` an das `<pre>`. Damit lässt sich der Block mit <kbd>Tab</kbd> erreichen und mit den Pfeiltasten scrollen. Safari macht das nicht von selbst.

Möchtest du eine Titelzeile über dem Block, nimm das [Terminal-Fenster]({{ "/de/classes/" | url }}).

## Verzeichnisbäume

{% example "code-tree" %}

Rahmenzeichen sind so breit wie Buchstaben, die Spalten bleiben also in einer Linie. Die Brand-Variante bringt dafür eine kleine Zusatzschrift mit. Die Variante mit Systemschriften verlässt sich auf die Festbreitenschrift des Geräts.

## Syntaxfarben

JPKCSS färbt Code ein, untersucht ihn aber nicht. Die `<span>`-Elemente um die Wörter muss ein Werkzeug setzen, beim Bauen der Seite oder auf dem Server. Die Klassennamen sind die von [pandoc](https://pandoc.org/), dessen Codeblöcke bekommen diese Farben also ohne weiteres Zutun.

{% example "code-syntax" %}

| Klassen | Bedeutung | Token |
|---|---|---|
| `co` `an` `cv` `do` `in` `wa` | Kommentare und Anmerkungen darin | `--jpk-syntax-comment` |
| `kw` `cf` `im` `pp` `sc` | Schlüsselwörter, Ablaufsteuerung, Importe, Präprozessor, Sonderzeichen | `--jpk-syntax-keyword` |
| `st` `ch` `ss` `vs` | Zeichenketten und Zeichen | `--jpk-syntax-string` |
| `dv` `bn` `fl` `cn` | Zahlen und Konstanten | `--jpk-syntax-number` |
| `fu` `ex` `at` | Funktionen, Erweiterungen, Attribute | `--jpk-syntax-function` |
| `dt` `bu` `ot` | Typen, Eingebautes, Sonstiges | `--jpk-syntax-type` |
| `va` | Variablen | `--jpk-syntax-variable` |
| `op` | Operatoren | `--jpk-syntax-operator` |
| `er` `al` | Fehler und Warnungen | `--jpk-syntax-error` |

Die Klassen wirken nur an einem `<span>` innerhalb von `<code>`.

### Farben ändern

Ändere das Token, nicht die Klasse. Diese Regeln tragen `!important`, weil pandoc eigene Farben in die Seite schreibt, die sonst gewinnen würden. Eine Regel wie `code span.kw { color: … }` in deinem CSS bleibt deshalb wirkungslos.

```css
@supports (color: light-dark(red, red)) {
	:root {
		--jpk-syntax-keyword: light-dark(#8a1c5f, #ffb3da);
	}
}
```

Der erste Wert gilt im Druck, der zweite am Bildschirm. Alle Werte stehen auf der Seite [Anpassen]({{ "/de/theming/" | url }}).

### Ein anderes Werkzeug verwenden

Lass das Theme des Werkzeugs weg und verbinde seine Klassen mit den Tokens. Für [Prism](https://prismjs.com/) kannst du so anfangen:

```css
.token.comment { color: var(--jpk-syntax-comment); }
.token:is(.keyword, .tag, .atrule) { color: var(--jpk-syntax-keyword); }
.token:is(.string, .attr-value) { color: var(--jpk-syntax-string); }
.token:is(.number, .boolean, .constant) { color: var(--jpk-syntax-number); }
.token:is(.function, .attr-name) { color: var(--jpk-syntax-function); }
.token:is(.class-name, .builtin) { color: var(--jpk-syntax-type); }
.token.variable { color: var(--jpk-syntax-variable); }
.token.operator { color: var(--jpk-syntax-operator); }
```

Das geht mit jedem Werkzeug, das Klassen schreibt. Schreibt eines die Farben in `style`-Attribute, wirken die Tokens nicht. Wähle dort ein dunkles Theme.

## Im Druck

Auf Papier werden Codeblöcke hell, und die Syntaxfarben wechseln zu dunkleren Tönen. Lange Zeilen brechen um, es wird also nichts abgeschnitten.
