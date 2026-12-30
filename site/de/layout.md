---
key: layout
order: 8
title: Seitenaufbau
description: Wie aus Kopf, Navigation, Hauptbereich und Fuß eine Seite wird, wie breit die Spalte ist und was beim Drucken passiert.
---

Schreib die Landmarken von HTML, und die Seite steht: eine Kopfleiste, eine zentrierte Spalte und ein Fuß. Dieselben Elemente sagen Screenreadern, wo welcher Teil der Seite liegt.

## Ein Seitengerüst

{% code "layout-skeleton" %}

Jede Seite hat genau ein `<main>`. Sobald es mehr als ein `<nav>` gibt, bekommt jedes ein eigenes `aria-label`.

## Die Seitenspalte

Die Spalte ist zentriert und höchstens `--jpk-width` breit. Auf schmalen Bildschirmen bleibt an beiden Seiten `--jpk-gutter` frei. Beides änderst du am Wurzelelement:

```css
:root {
	--jpk-width: 72rem;
	--jpk-gutter: 1.5rem;
}
```

Der Platz an den Seiten ist ein Innenabstand des `<body>`. Setzt dein eigenes CSS dort `padding`, ist die Spalte weg.

Textzeilen enden in einer breiten Spalte früher, nämlich bei `--jpk-measure`. Tabellen, Code und [Karten]({{ "/de/classes/" | url }}) füllen sie aus. Alle Tokens findest du unter [Anpassen]({{ "/de/theming/" | url }}).

## Kopf und Fuß

Ein `<header>` oder `<footer>` direkt im `<body>` reicht über das ganze Fenster, sein Inhalt fluchtet mit der Spalte. Der Kopf ist in beiden Modi dunkel. Überall sonst, etwa in einem `<article>` oder in einem Wrapper-`<div>`, bleiben beide Elemente schlicht.

## Navigation

Listen in einem `<nav>` haben keine Listenzeichen, ihre Links sind nicht unterstrichen. Die aktuelle Seite kennzeichnest du mit `aria-current="page"`: Screenreader sagen das an, und JPKCSS füllt den Link farbig. Jeder andere Wert außer `false` sieht genauso aus.

{% example "layout-nav" %}

In einem `<header>` oder `<footer>` wird die Liste zu einer Zeile, die umbricht, wenn der Platz nicht reicht. Im Gerüst oben kommt beides vor.

## Sprunglink

Ein Sprunglink führt an der Navigation vorbei, wenn jemand mit der Tastatur unterwegs ist. Er braucht keine Klasse. JPKCSS versteckt ihn, bis er den Fokus hat, wenn all das zutrifft:

- Er ist das erste Element im `<body>`.
- Er führt zu einer Stelle auf derselben Seite, etwa `#content`. Ein bloßes `#` zählt nicht.
- Danach folgt ein `<header>`, ein `<nav>`, ein `<main>` oder ein `<div>`, in dem das `<main>` steckt.

Fehlt etwas davon, bleibt der Link sichtbar wie jeder andere. Gib dem `<main>` die passende `id` und `tabindex="-1"`, damit es den Fokus annehmen kann.

## Artikel und Randbemerkungen

Ein `<aside>` ist ein Kasten für eine Bemerkung neben dem Text. `<article>` und `<section>` haben kein eigenes Aussehen, sie gliedern nur und halten `--jpk-space-5` Abstand zu dem, was vor ihnen steht. Stellst du sie in einem eigenen Raster oder einer Flex-Zeile nebeneinander, setze ihr `margin` auf `0`.

{% example "layout-article" %}

Soll die Randbemerkung in einer eigenen Spalte stehen, nimm die [Seitenspalte]({{ "/de/classes/" | url }}).

## Ein Kopf, der stehen bleibt

Der Kopf scrollt mit der Seite weg. Soll er stehen bleiben, ergänze das in deinem CSS:

```css
@media screen and (min-width: 48em) and (min-height: 40em) {
	:root {
		--jpk-sticky-offset: 7rem;
	}

	body > header {
		position: sticky;
		inset-block-start: 0;
	}
}
```

Trage bei `--jpk-sticky-offset` die Höhe deines Kopfs ein, für das Gerüst oben passt `7rem`. Sprungziele halten dann darunter an. Durch die Media Query scrollt der Kopf in kleinen Fenstern weiter mit, dort würde er zu viel verdecken.

Lass `z-index` weg, wenn es geht. Ab `1` verdeckt der Kopf den Sprunglink.

## Eine Seite ohne Landmarken

{% code "layout-bare" %}

Inhalt direkt im `<body>` bekommt dieselbe Spalte, eine Seite in einem einzigen Wrapper-`<div>` ebenso. Das hilft bei erzeugten Seiten, die du nicht ändern kannst. In deinen eigenen Seiten sollte wenigstens ein `<main>` stehen.

## Druck

Gedruckt wird in den hellen Farben, auch Codeblöcke und der Kopf. Der Sprunglink entfällt, langer Code bricht um, und breite Tabellen scrollen nicht mehr. Alles andere wird mitgedruckt. Willst du die Navigation weglassen, ergänze:

```css
@media print {
	nav {
		display: none;
	}
}
```
