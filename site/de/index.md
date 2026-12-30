---
key: index
order: 0
nav: Startseite
title: "JPKCSS: schlichtes HTML, fertige Seite"
description: Ein kleines CSS-Framework ohne Klassen. Du schreibst semantisches HTML, fügst eine Zeile ein und bekommst eine barrierefreie Seite mit hellem und dunklem Modus.
---

Du schreibst semantisches HTML. JPKCSS gestaltet es: Schrift, Tabellen, Formulare, Code und Seitenaufbau, in einem hellen und einem dunklen Modus. Du musst keine Klassen lernen und nichts bauen.

```html
<link rel="stylesheet" href="{{ release.base }}/{{ release.major }}/jpkcss-brand.min.css">
```

Mehr als diese Zeile brauchst du nicht. Der [Einstieg]({{ "/de/start/" | url }}) zeigt eine vollständige Seite.

## Was du bekommst

{% live "features" %}

## Ein erster Blick

Der Kasten zeigt das Ergebnis, der Block darunter das HTML dazu. So ist jedes Beispiel in dieser Doku aufgebaut.

{% example "teaser" %}

## Zwei Varianten

| Datei | Schriften | Gut für |
|---|---|---|
| `jpkcss-brand.min.css` | Martian Mono und Instrument Sans, neben dem CSS gehostet | das Aussehen dieser Seite |
| `jpkcss.min.css` | die Schriften des Systems | die kleinste Seite, ohne Schriftdateien |

Beide haben dieselben Regeln und dieselben [Design-Tokens]({{ "/de/theming/" | url }}).

## Woher die Idee kommt

[simple.css](https://simplecss.org/) hat gezeigt, wie weit schlichtes HTML mit einem einzigen Stylesheet kommt. JPKCSS folgt derselben Idee mit eigenem Code. Dazu kommen Cascade Layers, damit dein CSS gewinnt, und Design-Tokens für jede Farbe. Auch breite Tabellen, langer Code und Modi mit hohem Kontrast sind berücksichtigt.
