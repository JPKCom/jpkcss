---
key: lists-tables
order: 3
title: Listen und Tabellen
description: Aufzählungen, nummerierte Listen, Aufgaben- und Beschreibungslisten und Tabellen, die auch auf kleinen Bildschirmen lesbar bleiben.
---

Listen und Tabellen brauchen nur ihre eigenen Elemente. Ist eine Tabelle zu breit, scrollt sie in sich selbst und nie die ganze Seite.

## Aufzählungen

{% example "lists-unordered" %}

Das Prompt-Zeichen ist ein echtes Listenzeichen mit leerem Alternativtext. Für Screenreader bleibt die Liste eine Liste. Möchtest du ein anderes Zeichen, gib der Liste eine Klasse und setze in deinem CSS `list-style`. Ab dann bestimmst du über das Zeichen dieser Liste.

## Nummerierte Listen

{% example "lists-ordered" %}

Die Attribute `start`, `reversed` und `type` wirken wie gewohnt. Ab zehn Einträgen oder mit einem `start`-Wert rückt die Liste etwas weiter ein, damit zwei Ziffern Platz haben.

## Aufgabenlisten

{% example "lists-tasks" %}

Das Kontrollkästchen ersetzt das Listenzeichen. Dafür muss das Kästchen oder das `<label>` darum das erste Element im `<li>` sein. Nimm am besten die Form mit Label: Das Kästchen bekommt so einen Namen, und auch ein Klick auf den Text wirkt.

## Beschreibungslisten

{% example "lists-description" %}

## Tabellen

{% example "tables-basic" %}

`<caption>` gibt der Tabelle einen Namen. `scope` sagt Screenreadern, ob eine Kopfzelle zu ihrer Spalte oder zu ihrer Zeile gehört. Alle Ziffern sind gleich breit, Zahlen stehen also sauber untereinander.

## Ausrichtung

Viele Markdown-Werkzeuge schreiben das Attribut `align` in die Zellen. Es wirkt weiterhin, auch in Kopfzellen.

{% example "tables-align" %}

In HTML, das du selbst schreibst, gilt `align` als veraltet. Nimm dort `text-align` in deinem eigenen CSS.

## Breite Tabellen

Eine einfache `<table>` wird nie breiter als ihre Spalte. Braucht der Inhalt mehr Platz, scrollt die Tabelle seitlich in sich selbst. Dafür musst du nichts tun. Nur in einer eigenen Flex-Zeile braucht die Tabelle `flex: 1`, denn sie kann der Zeile nicht mitteilen, wie breit sie gern wäre.

Für Tabellen, die breit werden können, gibt es eine bessere Form. Setze sie in einen Bereich mit Namen:

{% example "tables-wide" %}

Jetzt scrollt der Bereich statt der Tabelle. Das ist aus zwei Gründen besser:

- **Tastatur:** Wer mit den Pfeiltasten scrollen will, muss den Kasten zuerst mit <kbd>Tab</kbd> erreichen. Safari macht scrollende Kästen nicht von selbst fokussierbar, `tabindex="0"` schon.
- **Screenreader:** Der Name sagt, worum es geht, bevor jemand den Kasten betritt.

Du brauchst alle drei Attribute: `role="region"`, `tabindex="0"` und einen Namen. Fehlt der Name, scrollt wieder die Tabelle in sich selbst. Hat die Tabelle eine Beschriftung, gib der `<caption>` eine `id` und nimm `aria-labelledby` statt `aria-label`. Jeder Bereich einer Seite braucht einen eigenen Namen.

Eine Tabelle, die immer passt, braucht keinen Bereich. Er wäre nur ein zusätzlicher Halt für die <kbd>Tab</kbd>-Taste.
