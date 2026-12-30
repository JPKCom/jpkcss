---
key: typography
order: 2
title: Typografie
description: Überschriften, Absätze, Links, Zitate und die kleinen Elemente im Fließtext.
---

Textzeilen bleiben angenehm kurz, auch wenn die Seitenspalte breiter ist. Sie enden bei `--jpk-measure`, das sind je nach Schrift etwa 75 bis 90 Zeichen. Alle Größen sind in `rem` angegeben und folgen damit der Schriftgröße, die jemand im Browser eingestellt hat.

## Überschriften

Alle sechs Ebenen stehen in der Festbreitenschrift. Die beiden größten werden auf kleinen Bildschirmen kleiner. Lange Wörter brechen um, statt die Seite zu verbreitern, und zwar mit Trennstrich, wenn die Seite ein `lang`-Attribut hat.

{% example "headings" %}

Wähle die Ebene nach dem Aufbau der Seite, nicht nach der Größe. Ist dir eine Überschrift zu groß, [ändere das Token]({{ "/de/theming/" | url }}).

## Text

{% example "text" %}

Links im Fließtext bleiben immer unterstrichen, denn Farbe allein ist kein Zeichen, das alle sehen. Nur Links in einem `<nav>` kommen ohne Strich aus.

## Markiert, eingefügt und entfernt

{% example "edits" %}

Links und Code in diesen Elementen übernehmen deren Textfarbe, damit sie auf dem farbigen Grund lesbar bleiben.

## Zitate

{% example "quote" %}

## Trennlinien und Adressen

{% example "address" %}
