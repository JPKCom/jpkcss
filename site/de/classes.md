---
key: classes
order: 9
title: Optionale Klassen
description: Die wenigen Klassen von JPKCSS für Hinweise, Buttons, Karten, Terminal-Fenster und eine Seitenspalte.
---

Eine Seite sieht auch ganz ohne Klassen fertig aus. Diese wenigen sind für das da, wofür HTML kein Element hat. Alle Namen beginnen mit `jpk-`, damit sie deinen eigenen nicht in die Quere kommen.

## Alle Klassen

| Klasse | Gehört an | Wirkung |
|---|---|---|
| `jpk-notice` | einen Block wie `<div>` oder `<aside>` | ein Kasten für eine Mitteilung |
| `jpk-button` | `<a>` | lässt einen Link wie einen Button aussehen |
| `jpk-info`, `jpk-success`, `jpk-warn`, `jpk-danger`, `jpk-primary` | einen Hinweis oder Button | gibt ihm die Farbe einer Rolle |
| `jpk-cards` | das Element um die Karten, etwa `<ul>` | stellt seine Kinder als Kästen nebeneinander |
| `jpk-terminal` | `<figure>` um ein `<pre>` | zeichnet ein Terminal-Fenster |
| `jpk-sidebar` | das Element um `<main>` und ein `<nav>` oder `<aside>` | stellt beide nebeneinander |

## Hinweise

{% example "classes-notices" %}

Nicht alle sehen die Farbe, und ein Screenreader sagt sie nicht an. Beginne deshalb jeden Hinweis mit einem Wort, das sagt, worum es sich handelt.

## Buttons

{% example "classes-buttons" %}

Ein Link führt irgendwohin, ein Button tut etwas. Entscheide zuerst über das Element, denn `jpk-button` ändert nur das Aussehen. Ein echter `<button>` braucht keine Klasse.

Die Rollenklassen wirken bei beiden. Ein Button mit `type="submit"` sieht von sich aus wie `jpk-primary` aus, eine Rollenklasse ändert seine Farbe. Mehr zu Buttons steht unter [Formulare]({{ "/de/forms/" | url }}).

## Karten

{% example "classes-cards" %}

Jedes direkte Kind wird zur Karte. Eine Karte ist mindestens `16rem` breit, und in eine Reihe kommen so viele, wie hineinpassen. Auf einem schmalen Bildschirm stehen sie untereinander.

Bei einer Liste erfahren Screenreader, wie viele Karten es sind. Ein `<div>` mit `<article>`-Elementen geht auch.

## Terminal-Fenster

{% example "classes-terminal" %}

Aus der `<figcaption>` wird die Titelleiste. Die drei Punkte kommen aus dem Stylesheet. Wie jeder [Codeblock]({{ "/de/code/" | url }}) ist das Fenster in beiden Modi dunkel und im Druck hell.

## Seitenspalte

{% code "classes-sidebar" %}

So ist auch diese Website gebaut. `<main>` und ein `<nav>` oder `<aside>` sind direkte Kinder des Elements mit der Klasse.

Was du siehst, richtet sich nach der Reihenfolge im HTML. Kommt die Seitenspalte nach `<main>`, steht sie rechts und auf schmalen Bildschirmen unter dem Inhalt. Kommt sie zuerst, steht sie links und auf schmalen Bildschirmen über dem Inhalt. Tastatur und Screenreader folgen derselben Reihenfolge.

Beide stehen nebeneinander, solange `<main>` mindestens 55 % der Breite bekommt. Mit den Standardgrößen braucht das etwa `36rem`.

Die Klasse geht auch am `<body>`. Kopf und Fuß behalten dann eine eigene Zeile. Den Rest der Seite erklärt der [Seitenaufbau]({{ "/de/layout/" | url }}).
