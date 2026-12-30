---
key: theming
order: 10
title: Anpassen
description: Farben, Schriften, Größen und Abstände über Design-Tokens ändern, hellen oder dunklen Modus festlegen und einen Umschalter einbauen.
---

Farben, Schriften, Größen und Abstände stehen in Custom Properties, die mit `--jpk-` beginnen, den Design-Tokens. Änderst du eines davon in deinem CSS, ziehen alle Stellen mit, die es verwenden.

## Ein Token ändern

```css
:root {
	--jpk-width: 64rem;
	--jpk-radius-l: 2px;
}
```

Außerhalb von Cascade Layers gewinnt dein Wert immer, egal welche Datei zuerst geladen wird. Hat dein CSS eigene Layer, nenne `jpkcss` vor ihnen:

```css
@layer jpkcss, site;

@layer site {
	:root {
		--jpk-width: 64rem;
	}
}
```

Mehr über Layer steht unter [Einbindung]({{ "/de/integration/" | url }}).

## Eine Farbe ändern

Fast jede Farbe ist ein Paar, `light-dark(hell, dunkel)`. Welche Hälfte gilt, entscheidet der Modus der Seite oder des Bereichs. Gib deshalb immer beide an. Dieses Beispiel färbt die aktuelle Seite in der Navigation, Kontrollkästchen, Absende-Buttons, Code im Text und den Fokusring blau:

```css
@supports (color: light-dark(red, red)) {
	:root {
		--jpk-accent: light-dark(#1e40af, #93c5fd);
		--jpk-value: light-dark(#1e40af, #93c5fd);
	}
}
```

Lass die Zeile mit `@supports` stehen. [Ältere Browser]({{ "/de/browsers/" | url }}) kennen `light-dark()` nicht. Mit der Zeile behalten sie die eingebauten Farben, ohne sie verlieren dort zum Beispiel Absende-Buttons ihren Hintergrund.

### Den Kontrast prüfen

Die eingebauten Farben sind gegeneinander geprüft. Sobald du eine änderst, prüfe ihre beiden Werte:

| Token | Auf | Mindestens |
|---|---|---|
| Text- und Rollenfarben, von `--jpk-fg` bis `--jpk-danger` | `--jpk-page`, `--jpk-surface`, `--jpk-hover`, `--jpk-code-chip` und farbigen Hinweisboxen | 4,5:1 |
| `--jpk-ink` | jeder Rollenfarbe | 4,5:1 |
| `--jpk-mark-ink` | `--jpk-mark` | 4,5:1 |
| `--jpk-syntax-…` | `--jpk-terminal` | 4,5:1 |
| `--jpk-line-strong` und `--jpk-focus-color` | `--jpk-page`, `--jpk-surface` und `--jpk-hover` | 3:1 |

Prüfe die dunklen Werte auch auf `--jpk-terminal`, denn Codeblöcke und der Seitenkopf benutzen sie selbst auf einer hellen Seite.

Für alle, die mehr Kontrast eingestellt haben, bringt JPKCSS kräftigere Werte mit 7:1 auf `--jpk-page` und `--jpk-surface` mit. Dein eigener Wert ersetzt auch diese. Nimm einen, der 7:1 erreicht, wie das Blau oben, oder setze in `@media (prefers-contrast: more)` einen kräftigeren.

### Farben nicht registrieren

Registriere die Farb-Tokens nicht mit `@property` als `<color>`. Der Browser würde sich dann einmal, auf `<html>`, zwischen hell und dunkel entscheiden und diese feste Farbe weitervererben. Ein dunkler Bereich auf einer hellen Seite behielte die hellen Farben.

## Hell und dunkel

Die Seite folgt dem System. Einen festen Modus schreibst du an `<html>`:

```html
<html lang="de" data-theme="light">
```

Das brauchst du, wenn dein eigenes CSS nur den Hintergrund oder nur die Textfarbe festlegt. Sonst wechselt die andere Farbe mit dem System, und der Text kann unlesbar werden.

### Ein einzelner Bereich

`data-theme` wirkt auch auf einen Teil der Seite.

{% example "theming-areas" %}

Der Bereich bekommt eigene Farben für Hintergrund und Text, aber keinen Innenabstand. Die Hinweisboxen hier bringen ihren eigenen mit. Bei einem einfachen `<section>` ergänzt du ihn in deinem CSS.

### Immer dunkel

Codeblöcke (`<pre>`), der Seitenkopf (ein `<header>` direkt im `<body>`) und das [Terminal-Fenster]({{ "/de/classes/" | url }}) `.jpk-terminal` sind in beiden Modi dunkel. In ihnen gilt von jedem Token die dunkle Hälfte. Im Druck ist alles hell.

## Ein Umschalter

Der Umschalter oben auf dieser Seite besteht aus einem `<select>` und wenigen Zeilen JavaScript. Du kannst ihn gern übernehmen:

{% code "theming-switch" %}

```js
const root = document.documentElement;
const saved = localStorage.getItem("my-theme");
if (saved) root.dataset.theme = saved;

document.addEventListener("DOMContentLoaded", () => {
	const select = document.getElementById("theme");
	select.value = saved ?? "";
	select.closest("label").hidden = false;
	select.addEventListener("change", () => {
		if (select.value) {
			root.dataset.theme = select.value;
			localStorage.setItem("my-theme", select.value);
		} else {
			delete root.dataset.theme;
			localStorage.removeItem("my-theme");
		}
	});
});
```

Lade das Skript im `<head>` ohne `defer`, damit der gespeicherte Modus schon gilt, bevor die Seite erscheint. Ohne JavaScript bleibt der Umschalter verborgen, und das System entscheidet. Die [vollständige Datei](https://github.com/JPKCom/jpkcss/blob/main/site/assets/theme.js) kommt auch mit gesperrtem Speicher zurecht.

## Schriften

```css
:root {
	--jpk-font-text: Georgia, serif;
	--jpk-font-mono: "Courier New", monospace;
}
```

`--jpk-font-mono` gilt nicht nur für Code, sondern auch für Überschriften, Buttons und Bildunterschriften. Sollen Überschriften in der Textschrift stehen, genügt eine Regel:

```css
h1, h2, h3, h4, h5, h6 {
	font-family: var(--jpk-font-text);
}
```

Nimm `jpkcss.min.css` als Grundlage, wenn du eigene Schriften mitbringst. Die Brand-Variante setzt Code und Buttons auf 87,5 % Breite. Das passt zu Martian Mono, macht aber auch andere Schriften mit variabler Breite schmaler.

## Alle Tokens

Die Werte stammen aus `jpkcss.min.css`. Die Brand-Variante unterscheidet sich nur in den beiden Schrift-Tokens.

### Flächen und Linien

{% tokens "ground" %}

### Text und Rollen

{% tokens "text" %}

### Text auf gefüllten Flächen

{% tokens "fill" %}

### Syntaxfarben

{% tokens "syntax" %}

### Schrift

{% tokens "type" %}

### Abstände, Ecken und Seite

{% tokens "space" %}
